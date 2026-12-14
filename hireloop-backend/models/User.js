import mongoose from "mongoose";

import { BILLING_PERIODS, ROLES, USER_STATUSES } from "./enums.js";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const userSchema = new mongoose.Schema(
  {
    // Fields shared with the Auth.js MongoDB adapter (`users` collection).
    name: { type: String, required: true, trim: true },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      match: [EMAIL_PATTERN, "A valid email address is required"],
    },
    emailVerified: { type: Date, default: null },
    image: { type: String, default: "" },

    // Credentials login. Google-only accounts have no password hash.
    passwordHash: { type: String, default: null, select: false },

    role: { type: String, enum: ROLES, default: "candidate" },
    status: { type: String, enum: USER_STATUSES, default: "active" },

    headline: { type: String, default: "", trim: true },
    bio: { type: String, default: "", trim: true },
    phone: { type: String, default: "", trim: true },
    location: { type: String, default: "", trim: true },
    avatarUrl: { type: String, default: "" },
    skills: { type: [String], default: [] },
    resumeName: { type: String, default: "" },
    resumeUrl: { type: String, default: "" },

    // Recruiters belong to a company.
    companyId: { type: mongoose.Schema.Types.ObjectId, ref: "Company" },

    // Subscription/plan state for candidates and recruiters.
    planId: { type: mongoose.Schema.Types.ObjectId, ref: "Plan" },
    planBilling: { type: String, enum: BILLING_PERIODS, default: "monthly" },
    planRenewsAt: { type: Date, default: null },
  },
  { timestamps: true },
);

userSchema.index({ role: 1, status: 1 });
userSchema.index({ companyId: 1 });

export const User = mongoose.models.User ?? mongoose.model("User", userSchema);

export default User;
