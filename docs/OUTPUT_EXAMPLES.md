# API Output Examples

These are example request/response outputs from the current MVP server.

## 1) Health Check
### Request
```bash
curl -s http://localhost:3000/health
```

### Output
```json
{"status":"ok","service":"digital-learning-platform-api"}
```

## 2) Validate DTDC PIN
### Request
```bash
curl -s -X POST http://localhost:3000/checkout/validate-pin \
  -H 'Content-Type: application/json' \
  -d '{"pinCode":"560001"}'
```

### Output
```json
{"serviceable":true,"reason":"Delivery available via DTDC."}
```

## 3) Apply Coupon
### Request
```bash
curl -s -X POST http://localhost:3000/checkout/apply-coupon \
  -H 'Content-Type: application/json' \
  -d '{"couponCode":"WELCOME10","module":"course","subtotal":2000}'
```

### Output
```json
{
  "applied": true,
  "couponCode": "WELCOME10",
  "subtotal": 2000,
  "discount": 200,
  "total": 1800,
  "message": "Coupon applied successfully."
}
```

## 4) Create Order
### Request
```bash
curl -s -X POST http://localhost:3000/orders \
  -H 'Content-Type: application/json' \
  -d '{
    "userId":"u_1",
    "module":"course",
    "itemId":"course-js-foundations",
    "paymentReference":"pay_abc123",
    "amount":1999
  }'
```

### Output (shape)
```json
{
  "id": "ord_1",
  "userId": "u_1",
  "module": "course",
  "itemId": "course-js-foundations",
  "paymentReference": "pay_abc123",
  "amount": 1999,
  "shippingAddress": null,
  "status": "paid",
  "createdAt": "<ISO_TIMESTAMP>"
}
```
