import mongoose from "mongoose";

import { ACTIVITY_TYPES } from "./enums.js";

const activitySchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    type: { type: String, enum: ACTIVITY_TYPES, required: true },
    message: { type: String, required: true, trim: true },
    highlight: { type: String, default: "", trim: true },
  },
  { timestamps: true },
);

activitySchema.index({ userId: 1, createdAt: -1 });

export const Activity =
  mongoose.models.Activity ?? mongoose.model("Activity", activitySchema);

export default Activity;
