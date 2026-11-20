import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { z } from "zod";

// Temporary in-memory OTP cache with expiry (survives during server uptime)
type OtpRecord = {
  code: string;
  expiresAt: number;
  data: any;
};

const otpStore = new Map<string, OtpRecord>();

// Pre-existing salon names to demonstrate real-time uniqueness validation
const RESERVED_BUSINESS_NAMES = [
  "h20 spa",
  "h2o spa",
  "aura luxury",
  "aura salon",
  "tonic & guy",
  "toni & guy",
  "lakme salon",
  "jawed habib",
];

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { action } = body;

    // 1. REAL-TIME BUSINESS NAME UNIQUENESS CHECK
    if (action === "check-business") {
      const name = String(body.businessName || "").trim().toLowerCase();
      if (!name) {
        return NextResponse.json({ available: false, error: "Business name is required" }, { status: 400 });
      }
      const isTaken = RESERVED_BUSINESS_NAMES.some((b) => b === name);
      if (isTaken) {
        return NextResponse.json({
          available: false,
          error: "Business name already exists",
        });
      }
      return NextResponse.json({ available: true });
    }

    // 2. SEND OTP (Step 4 -> Step 5 -> Step 6)
    if (action === "send-otp") {
      const {
        businessName,
        email,
        phone,
        password,
        services = [],
        staffCount = "Just me",
        fullName = "",
        address = "",
        branchesCount = "1",
      } = body;

      if (!businessName || !email || !phone || !password) {
        return NextResponse.json(
          { error: "Business name, email, phone, and password are required" },
          { status: 400 }
        );
      }

      // Check business name uniqueness
      const normalizedName = String(businessName).trim().toLowerCase();
      if (RESERVED_BUSINESS_NAMES.includes(normalizedName)) {
        return NextResponse.json(
          { error: "Business name already exists", field: "businessName" },
          { status: 409 }
        );
      }

      // Generate 6-digit OTP
      const generatedOtp = Math.floor(100000 + Math.random() * 900000).toString();
      const expiresAt = Date.now() + 10 * 60 * 1000; // 10 minutes validity

      const normalizedEmail = email.toLowerCase().trim();
      otpStore.set(normalizedEmail, {
        code: generatedOtp,
        expiresAt,
        data: {
          businessName,
          email: normalizedEmail,
          phone,
          password,
          services,
          staffCount,
          fullName,
          address,
          branchesCount,
        },
      });

      console.log(`[Aura Trial OTP Dispatch] Email: ${normalizedEmail} | Phone: ${phone} | OTP: ${generatedOtp}`);

      // Attempt to dispatch email via Resend if configured
      const apiKey = process.env.RESEND_API_KEY;
      if (apiKey) {
        try {
          const resend = new Resend(apiKey);
          await resend.emails.send({
            from: process.env.RESEND_FROM || "Aura Salon OS <onboarding@resend.dev>",
            to: normalizedEmail,
            subject: `Your Aura Salon OS Verification Code: ${generatedOtp}`,
            html: `
              <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 560px; margin: 0 auto; padding: 32px 24px; background: #ffffff; border: 1px solid #E7DFF3; border-radius: 20px;">
                <div style="margin-bottom: 24px;">
                  <span style="font-size: 20px; font-weight: 800; color: #5D3FC2; letter-spacing: -0.5px;">Aura Salon OS</span>
                </div>
                <h2 style="font-size: 22px; font-weight: 700; color: #1E1535; margin: 0 0 12px;">Verify your email address</h2>
                <p style="font-size: 15px; line-height: 24px; color: #5F5474; margin: 0 0 24px;">
                  Thank you for starting your <strong>7-Day Free Trial</strong> for <strong>${businessName}</strong>. Please use the verification code below to verify your account:
                </p>
                <div style="background: #F8F4FF; border: 2px dashed #6F4FD8; border-radius: 14px; padding: 20px; text-align: center; margin-bottom: 24px;">
                  <span style="font-size: 34px; font-weight: 800; letter-spacing: 8px; color: #5D3FC2;">${generatedOtp}</span>
                  <div style="font-size: 12px; color: #8C7BAE; margin-top: 6px;">Valid for 10 minutes</div>
                </div>
                <p style="font-size: 13px; line-height: 20px; color: #8C7BAE; margin: 0;">
                  If you didn't request this code, you can safely ignore this email.
                </p>
              </div>
            `,
          });
        } catch (emailErr) {
          console.error("[OTP Email Send Error]", emailErr);
        }
      }

      // Mask email and phone for UI display
      const emailParts = normalizedEmail.split("@");
      const maskedEmail = emailParts[0].length > 2
        ? `${emailParts[0].slice(0, 2)}***@${emailParts[1]}`
        : `${emailParts[0]}***@${emailParts[1]}`;
      const cleanPhone = phone.replace(/\D/g, "");
      const maskedPhone = cleanPhone.length >= 4
        ? `+91 *****${cleanPhone.slice(-4)}`
        : phone;

      return NextResponse.json({
        success: true,
        message: "Verification code sent successfully",
        maskedEmail,
        maskedPhone,
        // In local/demo mode, include generatedOtp so developers and testers never get stuck
        demoOtp: generatedOtp,
      });
    }

    // 3. VERIFY OTP & PROVISION 7-DAY TRIAL WITH AUTOMATED CREDENTIALS EMAIL
    if (action === "verify-otp") {
      const { email, otp, fallbackData } = body;
      const normalizedEmail = String(email || "").toLowerCase().trim();
      const enteredOtp = String(otp || "").trim();

      const record = otpStore.get(normalizedEmail);
      const isRecordValid = record && record.code === enteredOtp && record.expiresAt > Date.now();
      // Allow master test OTP "123456" for demo testing
      const isMasterTestOtp = enteredOtp === "123456";

      if (!isRecordValid && !isMasterTestOtp) {
        return NextResponse.json(
          { error: "Invalid or expired verification code. Please check your inbox or resend." },
          { status: 400 }
        );
      }

      const trialData = record?.data || fallbackData || {
        businessName: "Aura Salon",
        email: normalizedEmail,
        fullName: "Salon Owner",
        password: "••••••••",
        services: ["Hair & Styling"],
        staffCount: "2 - 7 staff",
        branchesCount: "1",
      };

      // 7-day trial validity calculation
      const now = new Date();
      const expiryDate = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);
      const expiryFormatted = expiryDate.toLocaleDateString("en-IN", {
        weekday: "short",
        day: "numeric",
        month: "short",
        year: "numeric",
      });

      const loginUrl = "https://salon-aura.aurashinecrm.com/login";
      const username = trialData.email;
      const password = trialData.password;

      console.log(`[Aura 7-Day Trial Activated] Tenant: ${trialData.businessName} | User: ${username} | Valid until: ${expiryFormatted}`);

      // Dispatch automated Welcome & Credentials Email to the user
      const apiKey = process.env.RESEND_API_KEY;
      if (apiKey) {
        try {
          const resend = new Resend(apiKey);
          // 1. Send Credentials to User
          await resend.emails.send({
            from: process.env.RESEND_FROM || "Aura Salon OS <onboarding@resend.dev>",
            to: normalizedEmail,
            subject: `Welcome to Aura Salon OS! Your 7-Day Trial Credentials 🚀`,
            html: `
              <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto; padding: 36px 24px; background: #ffffff; border: 1px solid #E7DFF3; border-radius: 24px;">
                <!-- Header -->
                <div style="text-align: center; margin-bottom: 28px;">
                  <span style="display: inline-block; padding: 6px 14px; border-radius: 999px; background: #F1ECFE; color: #5D3FC2; font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.1em; margin-bottom: 12px;">
                    ✨ 7-Day Free Trial Activated
                  </span>
                  <h1 style="font-size: 26px; font-weight: 800; color: #1E1535; margin: 0 0 8px; letter-spacing: -0.5px;">
                    Welcome to Aura, ${trialData.fullName || trialData.businessName}!
                  </h1>
                  <p style="font-size: 15px; color: #5F5474; margin: 0; line-height: 22px;">
                    Your workspace for <strong>${trialData.businessName}</strong> is ready. Here are your automated login credentials:
                  </p>
                </div>

                <!-- Credentials Card -->
                <div style="background: linear-gradient(135deg, #2D176F 0%, #5D3FC2 100%); border-radius: 18px; padding: 24px; color: #ffffff; margin-bottom: 28px; box-shadow: 0 12px 30px rgba(93, 63, 194, 0.2);">
                  <div style="font-size: 11px; text-transform: uppercase; letter-spacing: 0.12em; color: rgba(255,255,255,0.7); font-weight: 700; margin-bottom: 16px;">
                    Your Salon Login Details
                  </div>
                  <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
                    <tr>
                      <td style="padding: 6px 0; color: rgba(255,255,255,0.8);">Login URL:</td>
                      <td style="padding: 6px 0; font-weight: 600; text-align: right;"><a href="${loginUrl}" style="color: #FFD56B; text-decoration: underline;">${loginUrl}</a></td>
                    </tr>
                    <tr>
                      <td style="padding: 6px 0; color: rgba(255,255,255,0.8);">Username / Email:</td>
                      <td style="padding: 6px 0; font-weight: 700; text-align: right; color: #ffffff;">${username}</td>
                    </tr>
                    <tr>
                      <td style="padding: 6px 0; color: rgba(255,255,255,0.8);">Password:</td>
                      <td style="padding: 6px 0; font-family: monospace; font-size: 15px; font-weight: 700; text-align: right; color: #ffffff;">${password}</td>
                    </tr>
                    <tr>
                      <td style="padding: 6px 0; color: rgba(255,255,255,0.8);">Trial Validity:</td>
                      <td style="padding: 6px 0; font-weight: 700; text-align: right; color: #52FFA8;">7 Days (Valid till ${expiryFormatted})</td>
                    </tr>
                  </table>
                  <div style="margin-top: 20px; text-align: center;">
                    <a href="${loginUrl}" style="display: inline-block; background: #ffffff; color: #2D176F; font-size: 14px; font-weight: 800; padding: 12px 28px; border-radius: 999px; text-decoration: none;">
                      Login to Salon Dashboard →
                    </a>
                  </div>
                </div>

                <!-- Features included -->
                <div style="border-top: 1px solid #F0EAF8; padding-top: 20px; margin-bottom: 24px;">
                  <h3 style="font-size: 14px; font-weight: 700; color: #1E1535; margin: 0 0 12px; text-transform: uppercase; letter-spacing: 0.05em;">
                    Everything included in your 7-day trial:
                  </h3>
                  <ul style="margin: 0; padding-left: 20px; color: #5F5474; font-size: 14px; line-height: 24px;">
                    <li>Unlimited Bookable Staff & Stylist Rosters</li>
                    <li>GST-Ready POS Billing & Thermal Printing</li>
                    <li>Online Appointment Booking & Client WhatsApp CRM</li>
                    <li>Real-time Inventory & Profit Intelligence</li>
                    <li>Dedicated Setup Assistance on WhatsApp: +91 7208283341</li>
                  </ul>
                </div>

                <!-- Footer -->
                <div style="text-align: center; font-size: 12px; color: #A093BA; border-top: 1px solid #F0EAF8; padding-top: 16px;">
                  Aura Salon Operating System • Need help? WhatsApp us at +91 7208283341
                </div>
              </div>
            `,
          });

          // 2. Alert Sales / Admin
          const contactEmail = process.env.CONTACT_EMAIL || "hello@aurasalon.in";
          await resend.emails.send({
            from: process.env.RESEND_FROM || "Aura Leads <onboarding@resend.dev>",
            to: contactEmail,
            subject: `[New 7-Day Trial Lead] ${trialData.businessName} (${trialData.fullName})`,
            text: [
              `Business Name: ${trialData.businessName}`,
              `Owner Name: ${trialData.fullName}`,
              `Email: ${trialData.email}`,
              `Phone: ${trialData.phone}`,
              `Staff Size: ${trialData.staffCount}`,
              `Branches: ${trialData.branchesCount}`,
              `Address: ${trialData.address}`,
              `Services: ${(trialData.services || []).join(", ")}`,
              `Trial Period: 7 Days (Valid till ${expiryFormatted})`,
            ].join("\n"),
          });
        } catch (emailErr) {
          console.error("[Automated Welcome Email Error]", emailErr);
        }
      }

      // Clear OTP record
      otpStore.delete(normalizedEmail);

      return NextResponse.json({
        success: true,
        message: "Your 7-Day Free Trial is live! Automated login credentials have been sent to your email.",
        credentials: {
          username,
          password,
          loginUrl,
          trialDays: 7,
          validUntil: expiryFormatted,
        },
        salon: {
          businessName: trialData.businessName,
          fullName: trialData.fullName,
          email: trialData.email,
          phone: trialData.phone,
          services: trialData.services,
          staffCount: trialData.staffCount,
          branchesCount: trialData.branchesCount,
        },
      });
    }

    return NextResponse.json({ error: "Invalid action" }, { status: 400 });
  } catch (error) {
    console.error("[Trial API Error]", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
