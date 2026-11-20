import { Router } from "express";
import { scryptSync, randomBytes } from "node:crypto";
import { DEFAULT_TENANT_ID, db } from "../db.js";
import { asyncHandler } from "../middleware/async-handler.js";

export const trialRouter = Router();

function passwordHashFor(password, salt) {
  return scryptSync(String(password || ""), salt, 64).toString("hex");
}

trialRouter.post(
  "/api/trial-provision",
  asyncHandler((req, res) => {
    const {
      businessName = "Aura Salon",
      email,
      phone = "",
      password,
      fullName = "",
      address = "",
      services = [],
      staffCount = "2 - 7 staff",
      branchesCount = "1 branch",
    } = req.body || {};

    if (!email || !password) {
      return res.status(400).json({ error: "Email and password are required" });
    }

    const normalizedEmail = String(email).trim().toLowerCase();
    const cleanName = String(fullName || businessName).trim();
    const cleanSalon = String(businessName).trim();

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

    const nowIso = new Date().toISOString();
    const trialDays = 7;
    const trialEndsAt = new Date(Date.now() + trialDays * 24 * 60 * 60 * 1000).toISOString();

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

    // 4. Create Owner in Tenant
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

    // 5. Also insert or update mirror user in DEFAULT_TENANT_ID ("tenant_aura")
    // This allows the user to log in seamlessly even if the CRM login form defaults to tenant_aura!
    try {
      const existingInAura = db.prepare("SELECT id FROM tenant_users WHERE tenantId = @tenantId AND lower(email) = @email").get({
        tenantId: DEFAULT_TENANT_ID,
        email: normalizedEmail,
      });

      if (existingInAura) {
        db.prepare(`
          UPDATE tenant_users
             SET passwordSalt = @passwordSalt,
                 passwordHash = @passwordHash,
                 status = 'active',
                 updatedAt = @updatedAt
           WHERE id = @id AND tenantId = @tenantId
        `).run({
          id: existingInAura.id,
          tenantId: DEFAULT_TENANT_ID,
          passwordSalt: salt,
          passwordHash: hash,
          updatedAt: nowIso,
        });
      } else {
        const auraMirrorId = `tu_aura_${randomSuffix}`;
        db.prepare(`
          INSERT INTO tenant_users (
            id, tenantId, name, loginId, email, role, branchIds, branchId, passwordSalt, passwordHash,
            failedLoginCount, lockedUntil, lastLoginAt, status, createdAt, updatedAt
          ) VALUES (
            @id, @tenantId, @name, @loginId, @email, 'owner', '["branch_aura_flagship"]', 'branch_aura_flagship', @passwordSalt, @passwordHash,
            0, '', '', 'active', @createdAt, @updatedAt
          )
        `).run({
          id: auraMirrorId,
          tenantId: DEFAULT_TENANT_ID,
          name: cleanName,
          loginId: normalizedEmail,
          email: normalizedEmail,
          passwordSalt: salt,
          passwordHash: hash,
          createdAt: nowIso,
          updatedAt: nowIso,
        });
      }
    } catch (e) {
      console.warn("[Trial Provisioning Mirror User Warning]", e.message);
    }

    console.log(`[CRM Provisioned] Tenant: ${tenantId} | User: ${normalizedEmail} | 7-day trial until: ${trialEndsAt}`);

    res.status(201).json({
      success: true,
      message: "Salon workspace and 7-day trial provisioned successfully",
      tenantId,
      branchId,
      userId,
      email: normalizedEmail,
      trialEndsAt,
      loginUrl: "https://salon-aura.aurashinecrm.com/login",
    });
  })
);
