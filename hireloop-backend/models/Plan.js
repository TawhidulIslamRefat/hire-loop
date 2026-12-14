import mongoose from "mongoose";

const planSchema = new mongoose.Schema(
  {
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^[a-z0-9-]+$/, "Plan slug may only contain lowercase letters, numbers and dashes"],
    },
    name: { type: String, required: true, trim: true },
    tagline: { type: String, default: "", trim: true },
    monthlyPrice: {
      type: Number,
      default: 0,
      min: 0,
      validate: {
        validator: Number.isInteger,
        message: "monthlyPrice must be an integer number of cents",
      },
    },
    yearlyPrice: {
      type: Number,
      default: 0,
      min: 0,
      validate: {
        validator: Number.isInteger,
        message: "yearlyPrice must be an integer number of cents",
      },
    },
    features: { type: [String], default: [] },
    highlighted: { type: Boolean, default: false },
    sortOrder: { type: Number, default: 0 },
    active: { type: Boolean, default: true },
  },
  { timestamps: true },
);

planSchema.index({ sortOrder: 1 });

export const Plan = mongoose.models.Plan ?? mongoose.model("Plan", planSchema);

export default Plan;
