import Database from "better-sqlite3";
import { scryptSync, randomBytes } from "node:crypto";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const dbPath = resolve(__dirname, "..", "..", "data", "salon-crm.sqlite");

function passwordHashFor(password, salt) {
  return scryptSync(String(password || ""), salt, 64).toString("hex");
}

try {
  const rawInput = process.env.TRIAL_PAYLOAD || process.argv[2];
  if (!rawInput) {
    console.error(JSON.stringify({ error: "Missing payload" }));
    process.exit(1);
  }

  let payload;
  const trimmed = rawInput.trim();
  if (trimmed.startsWith("{")) {
    payload = JSON.parse(trimmed);
  } else {
    payload = JSON.parse(Buffer.from(trimmed, "base64").toString("utf8"));
  }

  const db = new Database(dbPath);

  const cleanSalon = String(payload.businessName || "Aura Salon").trim();
  const cleanName = String(payload.fullName || cleanSalon).trim();
  const normalizedEmail = String(payload.email || "").trim().toLowerCase();
  const password = String(payload.password || "").trim();
  const phone = String(payload.phone || "").trim();
  const address = String(payload.address || "").trim();

  if (!normalizedEmail || !password) {
    console.error(JSON.stringify({ error: "Email and password are required" }));
    process.exit(1);
  }

  const slug = cleanSalon
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
    .slice(0, 30) || "salon";

  const randomSuffix = randomBytes(4).toString("hex");
  const tenantId = `tenant_${slug}_${randomSuffix}`;
  const branchId = `branch_${randomSuffix}`;
  const subId = `sub_${randomSuffix}`;
  const userId = `tu_${randomSuffix}`;

  const now = new Date();
  const nowIso = now.toISOString();
  const trialDays = Number(payload.trialDays) > 0 ? Number(payload.trialDays) : 7;
  const trialEndsAt = new Date(now.getTime() + trialDays * 24 * 60 * 60 * 1000).toISOString();

  const salt = randomBytes(16).toString("base64url");
  const hash = passwordHashFor(password, salt);

  // 1. Create Tenant
  db.prepare(`
    INSERT OR REPLACE INTO tenants (
      id, name, slug, status, planId, subscriptionStatus, trialEndsAt, ownerEmail, primaryDomain, createdAt, updatedAt
    ) VALUES (
      @id, @name, @slug, 'trialing', 'plan_starter', 'trialing', @trialEndsAt, @ownerEmail, @primaryDomain, @createdAt, @updatedAt
    )
  `).run({
    id: tenantId,
    name: cleanSalon,
    slug,
    trialEndsAt,
    ownerEmail: normalizedEmail,
    primaryDomain: `${slug}.aurasalon.in`,
    createdAt: nowIso,
    updatedAt: nowIso,
  });

  // 2. Create Branch
  db.prepare(`
    INSERT OR REPLACE INTO branches (
      id, name, city, address, phone, timezone, status, createdAt, updatedAt, tenantId, branchId
    ) VALUES (
      @id, @name, @city, @address, @phone, 'Asia/Kolkata', 'active', @createdAt, @updatedAt, @tenantId, @id
    )
  `).run({
    id: branchId,
    name: `${cleanSalon} Main`,
    city: address ? address.split(",").pop().trim() : "Main",
    address,
    phone,
    createdAt: nowIso,
    updatedAt: nowIso,
    tenantId,
  });

  // 3. Create Subscription
  db.prepare(`
    INSERT OR REPLACE INTO subscriptions (
      id, tenantId, planId, status, trialStart, trialEndsAt, currentPeriodStart, currentPeriodEnd, createdAt, updatedAt
    ) VALUES (
      @id, @tenantId, 'plan_starter', 'trialing', @createdAt, @trialEndsAt, @createdAt, @trialEndsAt, @createdAt, @updatedAt
    )
  `).run({
    id: subId,
    tenantId,
    createdAt: nowIso,
    trialEndsAt,
    updatedAt: nowIso,
  });

  // 4. Create Owner User in new Tenant
  db.prepare(`
    INSERT OR REPLACE INTO tenant_users (
      id, tenantId, name, loginId, email, role, branchIds, branchId, passwordSalt, passwordHash,
      failedLoginCount, lockedUntil, lastLoginAt, status, createdAt, updatedAt
    ) VALUES (
      @id, @tenantId, @name, @loginId, @email, 'owner', @branchIds, @branchId, @passwordSalt, @passwordHash,
      0, '', '', 'active', @createdAt, @updatedAt
    )
  `).run({
    id: userId,
    tenantId,
    name: cleanName,
    loginId: normalizedEmail,
    email: normalizedEmail,
    branchIds: JSON.stringify([branchId]),
    branchId,
    passwordSalt: salt,
    passwordHash: hash,
    createdAt: nowIso,
    updatedAt: nowIso,
  });

  // 5. Also upsert mirror user into DEFAULT_TENANT_ID ("tenant_aura") for instant portal login
  try {
    const existingAuraUser = db.prepare("SELECT id FROM tenant_users WHERE tenantId = 'tenant_aura' AND lower(email) = ?").get(normalizedEmail);
    if (existingAuraUser) {
      db.prepare(`
        UPDATE tenant_users
           SET passwordSalt = @passwordSalt,
               passwordHash = @passwordHash,
               status = 'active',
               updatedAt = @updatedAt
         WHERE id = @id AND tenantId = 'tenant_aura'
      `).run({
        id: existingAuraUser.id,
        passwordSalt: salt,
        passwordHash: hash,
        updatedAt: nowIso,
      });
    } else {
      db.prepare(`
        INSERT INTO tenant_users (
          id, tenantId, name, loginId, email, role, branchIds, branchId, passwordSalt, passwordHash,
          failedLoginCount, lockedUntil, lastLoginAt, status, createdAt, updatedAt
        ) VALUES (
          @id, 'tenant_aura', @name, @loginId, @email, 'owner', '["branch_aura_flagship"]', 'branch_aura_flagship', @passwordSalt, @passwordHash,
          0, '', '', 'active', @createdAt, @updatedAt
        )
      `).run({
        id: `tu_aura_${randomSuffix}`,
        name: cleanName,
        loginId: normalizedEmail,
        email: normalizedEmail,
        passwordSalt: salt,
        passwordHash: hash,
        createdAt: nowIso,
        updatedAt: nowIso,
      });
    }
  } catch (mirrorErr) {
    // Non-fatal
  }

  const result = {
    success: true,
    tenantId,
    branchId,
    userId,
    username: normalizedEmail,
    trialEndsAt,
  };

  console.log(JSON.stringify(result));
} catch (err) {
  console.error(JSON.stringify({ error: err.message }));
  process.exit(1);
}
