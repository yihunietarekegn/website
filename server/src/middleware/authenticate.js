import jwt from "jsonwebtoken";

export const adminCookieName = "kasha_admin_session";

export function authenticateAdmin(req, res, next) {
  const token = req.cookies?.[adminCookieName];
  const secret = process.env.JWT_SECRET;

  if (!token || !secret) {
    return res.status(401).json({
      success: false,
      message: "Administrator sign-in is required."
    });
  }

  try {
    const payload = jwt.verify(token, secret);
    if (typeof payload !== "object" || payload.role !== "admin" || !payload.sub) {
      return res.status(401).json({
        success: false,
        message: "Administrator sign-in is required."
      });
    }

    req.admin = { email: payload.sub };
    return next();
  } catch {
    return res.status(401).json({
      success: false,
      message: "Your admin session has expired. Please sign in again."
    });
  }
}