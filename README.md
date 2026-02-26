# Digital Learning & Book Sales Platform (MVP Scaffold)

This repository now contains an initial backend implementation scaffold derived from the requirements document.

## Quick start
```bash
npm install
npm test
npm run dev
```

## Implemented API endpoints
- `GET /health`
- `GET /catalog`
- `POST /checkout/validate-pin`
- `POST /checkout/apply-coupon`
- `POST /orders`

## Project structure
- `src/` - Node.js HTTP API and domain services
- `tests/` - Node test cases for service logic
- `database/schema.sql` - Initial PostgreSQL schema
- `api/openapi.yaml` - API contract draft
- `docs/IMPLEMENTATION_PLAN.md` - Near-term implementation roadmap
- `docs/OUTPUT_EXAMPLES.md` - Request/response output samples for key endpoints
