import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { adminCookieName } from "../../middleware/authenticate.js";
import { adminLoginSchema } from "./auth.validation.js";

const sessionDurationMs = 8 * 60 * 60 * 1000;

function cookieOptions() {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/api"
  };
}

function hasAdminConfiguration() {
  const passwordHash = process.env.ADMIN_PASSWORD_HASH || "";
  return Boolean(
    process.env.ADMIN_EMAIL?.trim() &&
    /^\$2[aby]\$\d{2}\$[./A-Za-z0-9]{53}$/.test(passwordHash) &&
    process.env.JWT_SECRET?.length >= 32
  );
}

export async function loginAdmin(req, res) {
  const parsedCredentials = adminLoginSchema.safeParse(req.body);
  if (!parsedCredentials.success) {
    return res.status(400).json({
      success: false,
      message: "Enter a valid email address and password."
    });
  }

  if (!hasAdminConfiguration()) {
    console.error("Admin login is unavailable because its environment configuration is incomplete.");
    return res.status(503).json({
      success: false,
      message: "Admin login is not configured. Contact the site administrator."
    });
  }

  const { email, password } = parsedCredentials.data;
  const matchesEmail =
    email.trim().toLowerCase() === process.env.ADMIN_EMAIL.trim().toLowerCase();
  const matchesPassword = await bcrypt.compare(
    password,
    process.env.ADMIN_PASSWORD_HASH
  );

  if (!matchesEmail || !matchesPassword) {
    return res.status(401).json({
      success: false,
      message: "The email or password is incorrect."
    });
  }

  const token = jwt.sign(
    { role: "admin" },
    process.env.JWT_SECRET,
    { subject: process.env.ADMIN_EMAIL, expiresIn: "8h" }
  );

  res.cookie(adminCookieName, token, {
    ...cookieOptions(),
    maxAge: sessionDurationMs
  });
  return res.status(200).json({
    success: true,
    admin: { email: process.env.ADMIN_EMAIL }
  });
}

export function logoutAdmin(_req, res) {
  res.clearCookie(adminCookieName, cookieOptions());
  return res.status(200).json({ success: true });
}

export function getAdminSession(req, res) {
  return res.status(200).json({
    success: true,
    admin: req.admin
  });
}