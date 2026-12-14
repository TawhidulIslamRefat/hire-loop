import "dotenv/config";

import bcrypt from "bcryptjs";

import { connectDB, disconnectDB } from "../config/db.js";
import {
  Activity,
  Application,
  Company,
  Job,
  Payment,
  Plan,
  SavedJob,
  User,
} from "../models/index.js";

/**
 * Verifies the seed result and the bcrypt hash used for demo logins.
 * Run with: npm run seed:check
 */

async function main() {
  await connectDB();

  const counts = {
    plans: await Plan.countDocuments(),
    companies: await Company.countDocuments(),
    users: await User.countDocuments(),
    jobs: await Job.countDocuments(),
    savedJobs: await SavedJob.countDocuments(),
    applications: await Application.countDocuments(),
    payments: await Payment.countDocuments(),
    activities: await Activity.countDocuments(),
  };

  console.log("Row counts:", counts);

  const recruiter = await User.findOne({
    email: "alex.sterling@hirepulse.network",
  })
    .populate("companyId", "name")
    .lean();

  const recruiterJobs = recruiter
    ? await Job.find({ postedById: recruiter._id }).select("title status").lean()
    : [];

  console.log("Recruiter:", {
    name: recruiter?.name,
    role: recruiter?.role,
    company: recruiter?.companyId?.name,
    jobs: recruiterJobs.map((job) => `${job.title} (${job.status})`),
  });

  const candidate = await User.findOne({ email: "jane.doe@example.com" })
    .select("+passwordHash")
    .lean();

  const passwordOk = candidate?.passwordHash
    ? await bcrypt.compare(process.env.SEED_PASSWORD || "Password123!", candidate.passwordHash)
    : false;

  console.log("Candidate login check:", {
    email: candidate?.email,
    role: candidate?.role,
    passwordOk,
  });

  const statusCounts = await Job.aggregate([
    { $group: { _id: "$status", count: { $sum: 1 } } },
    { $sort: { _id: 1 } },
  ]);

  console.log("Jobs by status:", statusCounts);

  const indexes = await Job.collection.indexes();
  console.log("Job indexes:", indexes.map((index) => index.name));

  if (counts.plans !== 5 || counts.jobs !== 15 || counts.users !== 15) {
    throw new Error("Seed verification failed: expected 5 plans, 15 jobs and 15 users");
  }

  if (!passwordOk) {
    throw new Error("Candidate demo password does not match the seeded hash");
  }

  console.log("\nSeed verification passed.");
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await disconnectDB();
  });
