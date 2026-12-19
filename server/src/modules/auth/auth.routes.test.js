import assert from "node:assert/strict";
import { randomBytes } from "node:crypto";
import { after, before, test } from "node:test";
import bcrypt from "bcryptjs";
import app from "../../app.js";

let server;
let origin;

before(async () => {
  delete process.env.ADMIN_EMAIL;
  delete process.env.ADMIN_PASSWORD_HASH;
  delete process.env.JWT_SECRET;
  server = app.listen(0, "127.0.0.1");
  await new Promise((resolve) => server.once("listening", resolve));
  origin = `http://127.0.0.1:${server.address().port}`;
});

after(async () => {
  await new Promise((resolve, reject) => {
    server.close((error) => error ? reject(error) : resolve());
  });
});

test("admin APIs reject requests without an authenticated session", async () => {
  for (const path of ["/api/auth/me", "/api/admin/dashboard", "/api/orders", "/api/inquiries"]) {
    const response = await fetch(`${origin}${path}`);
    assert.equal(response.status, 401, `${path} should require an admin session`);
  }
});

test("admin login reports missing environment configuration", async () => {
  const response = await fetch(`${origin}/api/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email: "admin@example.com", password: "example-password" })
  });

  assert.equal(response.status, 503);
  const result = await response.json();
  assert.equal(result.success, false);
  assert.match(result.message, /not configured/i);
});

test("admin login issues an HTTP-only session that can be cleared", async () => {
  process.env.ADMIN_EMAIL = "admin@example.com";
  process.env.ADMIN_PASSWORD_HASH = await bcrypt.hash("test-admin-password", 4);
  process.env.JWT_SECRET = randomBytes(32).toString("hex");

  try {
    const loginResponse = await fetch(`${origin}/api/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: "ADMIN@example.com",
        password: "test-admin-password"
      })
    });

    assert.equal(loginResponse.status, 200);
    const cookieHeader = loginResponse.headers.get("set-cookie");
    assert.match(cookieHeader, /HttpOnly/i);
    const cookie = cookieHeader.split(";")[0];

    const sessionResponse = await fetch(`${origin}/api/auth/me`, {
      headers: { Cookie: cookie }
    });
    assert.equal(sessionResponse.status, 200);
    assert.equal((await sessionResponse.json()).admin.email, "admin@example.com");

    const logoutResponse = await fetch(`${origin}/api/auth/logout`, {
      method: "POST",
      headers: { Cookie: cookie }
    });
    assert.equal(logoutResponse.status, 200);
    assert.match(logoutResponse.headers.get("set-cookie"), /Expires=/i);
  } finally {
    delete process.env.ADMIN_EMAIL;
    delete process.env.ADMIN_PASSWORD_HASH;
    delete process.env.JWT_SECRET;
  }
});
