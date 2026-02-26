import test from "node:test";
import assert from "node:assert/strict";

import { applyCoupon, validateDtdcServiceability } from "../src/services.js";

test("validateDtdcServiceability rejects invalid pin", () => {
  const result = validateDtdcServiceability("12A");
  assert.equal(result.serviceable, false);
  assert.match(result.reason, /6-digit/);
});

test("validateDtdcServiceability accepts serviceable prefix", () => {
  const result = validateDtdcServiceability("560001");
  assert.equal(result.serviceable, true);
});

test("applyCoupon applies percentage discount", () => {
  const result = applyCoupon({
    couponCode: "WELCOME10",
    module: "course",
    subtotal: 2000
  });

  assert.equal(result.applied, true);
  assert.equal(result.discount, 200);
  assert.equal(result.total, 1800);
});

test("applyCoupon rejects module mismatch", () => {
  const result = applyCoupon({
    couponCode: "FREECOURSE",
    module: "bookstore",
    subtotal: 1000
  });

  assert.equal(result.applied, false);
  assert.match(result.message, /not applicable/);
});
