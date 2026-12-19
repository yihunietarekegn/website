import assert from "node:assert/strict";
import { after, before, test } from "node:test";
import app from "../../app.js";

let server;
let endpoint;

before(async () => {
  delete process.env.SMTP_HOST;
  delete process.env.SMTP_PORT;
  delete process.env.SMTP_USER;
  delete process.env.SMTP_PASS;

  server = app.listen(0, "127.0.0.1");
  await new Promise((resolve) => server.once("listening", resolve));
  endpoint = `http://127.0.0.1:${server.address().port}/api/orders`;
});

after(async () => {
  await new Promise((resolve, reject) => {
    server.close((error) => error ? reject(error) : resolve());
  });
});

test("rejects incomplete order requests", async () => {
  const response = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ emailAddress: "buyer@example.com" })
  });

  assert.equal(response.status, 400);
  const result = await response.json();
  assert.equal(result.success, false);
  assert.ok(result.errors.organizationName);
});

