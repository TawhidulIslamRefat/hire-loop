import mongoose from "mongoose";

import { BILLING_PERIODS, PAYMENT_STATUSES } from "./enums.js";

const paymentSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    email: { type: String, default: "", lowercase: true, trim: true },
    planId: { type: mongoose.Schema.Types.ObjectId, ref: "Plan" },
    planSlug: { type: String, default: "", lowercase: true, trim: true },
    billing: { type: String, enum: BILLING_PERIODS, default: "monthly" },
    amount: {
      type: Number,
      required: true,
      min: 0,
      validate: {
        validator: Number.isInteger,
        message: "Payment amount must be an integer number of cents",
      },
    },
    currency: { type: String, default: "usd", lowercase: true, trim: true },
    status: { type: String, enum: PAYMENT_STATUSES, default: "pending" },
    stripeSessionId: { type: String, required: true, unique: true, trim: true },
    stripePaymentIntentId: { type: String, default: "" },
  },
  { timestamps: true },
);

paymentSchema.index({ userId: 1, createdAt: -1 });
paymentSchema.index({ status: 1, createdAt: -1 });
paymentSchema.index({ email: 1 });

export const Payment = mongoose.models.Payment ?? mongoose.model("Payment", paymentSchema);

export default Payment;
