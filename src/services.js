import { coupons } from "./data.js";

const SERVICEABLE_PIN_PREFIXES = ["11", "12", "40", "50", "56", "60", "70", "75", "80"];

export function validateDtdcServiceability(pinCode) {
  const cleanPin = String(pinCode ?? "").trim();

  if (!/^\d{6}$/.test(cleanPin)) {
    return {
      serviceable: false,
      reason: "PIN code must be a 6-digit number."
    };
  }

  const serviceable = SERVICEABLE_PIN_PREFIXES.includes(cleanPin.slice(0, 2));

  return {
    serviceable,
    reason: serviceable
      ? "Delivery available via DTDC."
      : "Delivery is currently unavailable for this PIN code."
  };
}

export function applyCoupon({ couponCode, module, subtotal }) {
  if (!couponCode) {
    return {
      applied: false,
      subtotal,
      discount: 0,
      total: subtotal,
      message: "No coupon code provided."
    };
  }

  const normalizedModule = String(module ?? "").toLowerCase();
  const now = new Date();

  const coupon = coupons.find((item) => item.code.toLowerCase() === couponCode.toLowerCase());
  if (!coupon) {
    return {
      applied: false,
      subtotal,
      discount: 0,
      total: subtotal,
      message: "Invalid coupon code."
    };
  }

  if (!coupon.modules.includes(normalizedModule)) {
    return {
      applied: false,
      subtotal,
      discount: 0,
      total: subtotal,
      message: `Coupon is not applicable for module: ${module}.`
    };
  }

  if (coupon.usedCount >= coupon.usageLimit) {
    return {
      applied: false,
      subtotal,
      discount: 0,
      total: subtotal,
      message: "Coupon usage limit reached."
    };
  }

  if (now < new Date(coupon.validFrom) || now > new Date(coupon.validTo)) {
    return {
      applied: false,
      subtotal,
      discount: 0,
      total: subtotal,
      message: "Coupon is outside validity period."
    };
  }

  let discount = 0;
  if (coupon.type === "percentage") {
    discount = Math.round((subtotal * coupon.value) / 100);
  } else if (coupon.type === "flat") {
    discount = Math.min(coupon.value, subtotal);
  } else if (coupon.type === "free_access") {
    discount = subtotal;
  }

  return {
    applied: true,
    couponCode: coupon.code,
    subtotal,
    discount,
    total: Math.max(subtotal - discount, 0),
    message: "Coupon applied successfully."
  };
}
