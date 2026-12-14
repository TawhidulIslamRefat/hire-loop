import mongoose from "mongoose";

import {
  JOB_STATUSES,
  JOB_TYPES,
  SALARY_PERIODS,
  SENIORITIES,
  WORK_MODES,
} from "./enums.js";

const jobSchema = new mongoose.Schema(
  {
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^[a-z0-9-]+$/, "Job slug may only contain lowercase letters, numbers and dashes"],
    },
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    category: { type: String, default: "", trim: true },
    type: { type: String, enum: JOB_TYPES, default: "full-time" },
    workMode: { type: String, enum: WORK_MODES, default: "on-site" },
    seniority: { type: String, enum: SENIORITIES, default: "mid" },
    location: { type: String, default: "", trim: true },
    isRemote: { type: Boolean, default: false },

    salaryMin: { type: Number, default: 0, min: 0 },
    salaryMax: { type: Number, default: 0, min: 0 },
    salaryCurrency: { type: String, default: "USD", uppercase: true, trim: true },
    salaryPeriod: { type: String, enum: SALARY_PERIODS, default: "year" },
    salaryLabel: { type: String, default: "", trim: true },

    easyApply: { type: Boolean, default: false },
    hot: { type: Boolean, default: false },
    status: { type: String, enum: JOB_STATUSES, default: "draft" },

    responsibilities: { type: [String], default: [] },
    requirements: { type: [String], default: [] },
    skills: { type: [String], default: [] },
    benefits: { type: [String], default: [] },

    views: { type: Number, default: 0, min: 0 },

    companyId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Company",
      required: true,
    },
    postedById: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    publishedAt: { type: Date, default: Date.now },
    deadline: { type: Date, default: null },
  },
  { timestamps: true },
);

// List/search/filter paths.
jobSchema.index({ status: 1, publishedAt: -1 });
jobSchema.index({ companyId: 1 });
jobSchema.index({ postedById: 1 });
jobSchema.index({ type: 1, workMode: 1, seniority: 1 });
jobSchema.index({ category: 1 });
jobSchema.index({ title: "text", description: "text", skills: "text", location: "text" });

export const Job = mongoose.models.Job ?? mongoose.model("Job", jobSchema);

export default Job;
