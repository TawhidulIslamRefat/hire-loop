import "dotenv/config";

import cors from "cors";
import express from "express";

import paymentRoutes from "./routes/payment.routes.js";

const app = express();
const PORT = Number(process.env.PORT) || 4242;

const allowedOrigins = (process.env.CLIENT_URL || "http://localhost:3000")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

app.use(
  cors({
    origin(origin, callback) {
      // Allow server-to-server / curl requests that do not send an Origin.
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }

      return callback(new Error(`Origin ${origin} is not allowed by CORS`));
    },
    methods: ["GET", "POST", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  }),
);

// Payment routes own their body parsing (raw for the webhook, JSON elsewhere).
app.use("/api/payment", paymentRoutes);

app.use(express.json());

app.get("/health", (req, res) => {
  res.status(200).json({ status: "ok", service: "hireloop-backend" });
});

app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

// Basic error handler.
app.use((error, req, res, next) => {
  if (res.headersSent) {
    return next(error);
  }

  const statusCode = error.statusCode || error.status || 500;
  console.error("[error]", error.message);

  // Surface actionable messages locally; keep production responses generic.
  const exposeMessage = statusCode < 500 || process.env.NODE_ENV !== "production";

  res.status(statusCode).json({
    error: exposeMessage
      ? error.message || "Request failed"
      : "Internal server error",
  });
});

app.listen(PORT, () => {
  console.log(`HireLoop payments API listening on http://localhost:${PORT}`);
});
