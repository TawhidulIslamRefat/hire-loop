/**
 * Canonical enum values stored in MongoDB.
 *
 * Lowercase, hyphenated values keep the API predictable; the UI maps them to
 * display labels (e.g. "full-time" -> "Full Time").
 */

export const ROLES = ["candidate", "recruiter", "admin"];

export const USER_STATUSES = ["active", "suspended"];

export const JOB_TYPES = [
  "full-time",
  "part-time",
  "contract",
  "internship",
  "freelance",
];

export const WORK_MODES = ["on-site", "hybrid", "remote"];

export const SENIORITIES = [
  "junior",
  "mid",
  "senior",
  "lead",
  "staff",
  "director",
  "principal",
];

export const JOB_STATUSES = ["draft", "active", "closed", "expired"];

export const APPLICATION_STATUSES = [
  "applied",
  "review",
  "shortlisted",
  "interviewing",
  "offered",
  "rejected",
  "hired",
];

export const BILLING_PERIODS = ["monthly", "yearly"];

export const PAYMENT_STATUSES = ["pending", "succeeded", "failed", "refunded"];

export const SALARY_PERIODS = ["year", "month", "hour"];

export const ACTIVITY_TYPES = [
  "application_update",
  "job_alert",
  "message",
  "admin_note",
];
