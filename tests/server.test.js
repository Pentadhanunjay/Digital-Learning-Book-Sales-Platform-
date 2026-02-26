import test from "node:test";
import assert from "node:assert/strict";

import { createServer } from "../src/server.js";

let baseUrl = "";
let testServer;

test.before(async () => {
  testServer = createServer();
  await new Promise((resolve) => testServer.listen(0, resolve));
  const address = testServer.address();
  baseUrl = `http://127.0.0.1:${address.port}`;
});

test.after(async () => {
  await new Promise((resolve, reject) => {
    testServer.close((error) => {
      if (error) reject(error);
      else resolve();
    });
  });
});

test("GET /health returns status", async () => {
  const response = await fetch(`${baseUrl}/health`);
  const body = await response.json();

  assert.equal(response.status, 200);
  assert.equal(body.status, "ok");
});

test("POST /checkout/validate-pin validates PIN", async () => {
  const response = await fetch(`${baseUrl}/checkout/validate-pin`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ pinCode: "560001" })
  });

  const body = await response.json();

  assert.equal(response.status, 200);
  assert.equal(body.serviceable, true);
});

test("POST /orders rejects non-serviceable bookstore PIN", async () => {
  const response = await fetch(`${baseUrl}/orders`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      userId: "u_1",
      module: "bookstore",
      itemId: "book-system-design",
      paymentReference: "pay_123",
      amount: 799,
      shippingAddress: {
        postalPinCode: "990001"
      }
    })
  });

  const body = await response.json();

  assert.equal(response.status, 400);
  assert.match(body.message, /unavailable/i);
});
