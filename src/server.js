import http from "node:http";
import { catalog, orders } from "./data.js";
import { applyCoupon, validateDtdcServiceability } from "./services.js";

function json(res, status, payload) {
  res.writeHead(status, { "Content-Type": "application/json" });
  res.end(JSON.stringify(payload));
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let data = "";
    req.on("data", (chunk) => {
      data += chunk;
    });
    req.on("end", () => {
      if (!data) return resolve({});
      try {
        resolve(JSON.parse(data));
      } catch (error) {
        reject(error);
      }
    });
    req.on("error", reject);
  });
}

export function requestHandler() {
  return async (req, res) => {
    try {
      if (req.method === "GET" && req.url === "/health") {
        return json(res, 200, { status: "ok", service: "digital-learning-platform-api" });
      }

      if (req.method === "GET" && req.url === "/catalog") {
        return json(res, 200, catalog);
      }

      if (req.method === "POST" && req.url === "/checkout/validate-pin") {
        const body = await readBody(req);
        const result = validateDtdcServiceability(body.pinCode);
        if (!result.serviceable && result.reason.includes("6-digit")) {
          return json(res, 400, result);
        }
        return json(res, 200, result);
      }

      if (req.method === "POST" && req.url === "/checkout/apply-coupon") {
        const body = await readBody(req);
        if (typeof body.subtotal !== "number" || body.subtotal < 0) {
          return json(res, 400, { message: "Subtotal must be a non-negative number." });
        }
        return json(res, 200, applyCoupon(body));
      }

      if (req.method === "POST" && req.url === "/orders") {
        const body = await readBody(req);
        const { userId, module, itemId, paymentReference, amount, shippingAddress } = body;

        if (!userId || !module || !itemId || !paymentReference || typeof amount !== "number") {
          return json(res, 400, { message: "Missing required order fields." });
        }

        if (module === "bookstore") {
          const validation = validateDtdcServiceability(shippingAddress?.postalPinCode);
          if (!validation.serviceable) {
            return json(res, 400, { message: validation.reason });
          }
        }

        const order = {
          id: `ord_${orders.length + 1}`,
          userId,
          module,
          itemId,
          paymentReference,
          amount,
          shippingAddress: shippingAddress ?? null,
          status: "paid",
          createdAt: new Date().toISOString()
        };

        orders.push(order);
        return json(res, 201, order);
      }

      return json(res, 404, { message: "Not found" });
    } catch {
      return json(res, 400, { message: "Invalid JSON body." });
    }
  };
}

export function createServer() {
  return http.createServer(requestHandler());
}

export const server = createServer();

const isRunDirectly = process.argv[1]
  ? new URL(`file://${process.argv[1]}`).href === import.meta.url
  : false;

if (isRunDirectly) {
  const PORT = Number(process.env.PORT ?? 3000);
  server.listen(PORT, () => {
    // eslint-disable-next-line no-console
    console.log(`API running on http://localhost:${PORT}`);
  });
}
