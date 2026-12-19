import assert from "node:assert/strict";
import { after, before, test } from "node:test";
import app from "../../app.js";

let server;
let endpoint;

before(async () => {
  server = app.listen(0, "127.0.0.1");
  await new Promise((resolve) => server.once("listening", resolve));
  endpoint = `http://127.0.0.1:${server.address().port}/api/inquiries`;
});

after(async () => {
  await new Promise((resolve, reject) => {
    server.close((error) => error ? reject(error) : resolve());
  });
});

test("rejects incomplete or invalid contact inquiries", async () => {
  const response = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name: "Buyer", emailAddress: "not-an-email", message: "" })
  });

  assert.equal(response.status, 400);
  const result = await response.json();
  assert.equal(result.success, false);
  assert.ok(result.errors.emailAddress);
  assert.ok(result.errors.message);
});
