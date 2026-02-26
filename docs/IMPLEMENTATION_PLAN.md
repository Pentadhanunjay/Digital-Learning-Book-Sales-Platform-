# Implementation Plan (MVP)

## What is now implemented
- A runnable Node.js API scaffold is available under `src/`.
- Core MVP endpoints:
  - `GET /health`
  - `GET /catalog`
  - `POST /checkout/validate-pin`
  - `POST /checkout/apply-coupon`
  - `POST /orders`
- Service functions for DTDC PIN validation and coupon calculations.
- Baseline PostgreSQL schema added at `database/schema.sql`.

## Suggested next sprint items
1. **Authentication & RBAC**
   - Add JWT-based auth and role middleware (guest/user/instructor).
2. **Payments integration**
   - Integrate Razorpay/Stripe with webhook verification.
3. **Persistent storage**
   - Replace in-memory arrays with PostgreSQL models.
4. **Instructor dashboard APIs**
   - Product CRUD, coupon CRUD, analytics endpoints.
5. **Secure delivery**
   - VdoCipher integration for course playback and protected eBook viewer.
6. **Notifications**
   - Email workflow for registration, purchase, and live class reminders.

## Local run
```bash
npm install
npm run dev
```
