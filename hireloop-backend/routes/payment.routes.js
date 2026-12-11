import express from "express";

import {
  createCheckoutSession,
  handleWebhook,
} from "../controllers/payment.controller.js";

const router = express.Router();

/**
 * Stripe requires the *raw* request body to verify webhook signatures, so this
 * route must be registered before the JSON parser is applied.
 */
router.post(
  "/webhook",
  express.raw({ type: "application/json" }),
  handleWebhook,
);

router.use(express.json());

router.post("/create-checkout-session", createCheckoutSession);

export default router;
