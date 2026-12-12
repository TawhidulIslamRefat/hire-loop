import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const counts = {
  plans: await prisma.plan.count(),
  companies: await prisma.company.count(),
  users: await prisma.user.count(),
  jobs: await prisma.job.count(),
  savedJobs: await prisma.savedJob.count(),
  applications: await prisma.application.count(),
  payments: await prisma.payment.count(),
  activities: await prisma.activity.count(),
};

const recruiter = await prisma.user.findUnique({
  where: { email: "alex.sterling@hirepulse.network" },
  include: {
    company: true,
    jobs: { select: { title: true, company: { select: { name: true } } } },
  },
});

console.log("Row counts:", counts);
console.log("Recruiter:", {
  name: recruiter?.name,
  role: recruiter?.role,
  company: recruiter?.company?.name,
  jobs: recruiter?.jobs.length,
});

await prisma.$disconnect();
