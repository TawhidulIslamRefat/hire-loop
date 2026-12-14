import mongoose from "mongoose";

import { APPLICATION_STATUSES } from "./enums.js";

const applicationSchema = new mongoose.Schema(
  {
    jobId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Job",
      required: true,
    },
    applicantId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    status: {
      type: String,
      enum: APPLICATION_STATUSES,
      default: "applied",
    },
    coverLetter: { type: String, default: "", trim: true },
    resumeUrl: { type: String, default: "" },
    experienceYears: { type: Number, default: 0, min: 0 },
  },
  { timestamps: true },
);

applicationSchema.index({ jobId: 1, applicantId: 1 }, { unique: true });
applicationSchema.index({ applicantId: 1, createdAt: -1 });
applicationSchema.index({ jobId: 1, status: 1 });
applicationSchema.index({ status: 1, createdAt: -1 });

export const Application =
  mongoose.models.Application ?? mongoose.model("Application", applicationSchema);

export default Application;
