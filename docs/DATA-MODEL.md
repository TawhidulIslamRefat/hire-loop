# HireLoop — Dynamic Data Audit & Data Model

Status: Step 1 of the "make it dynamic" migration.

## 1. Audit — where data is hardcoded today

### 1.1 Central mock dataset — `src/app/_components/dashboard/data.js` (915 lines)

| Export | Used by | Real model |
| --- | --- | --- |
| `JOBS` (15 records, descriptions, skills, benefits, company info) | `/jobs`, `/jobs/[id]`, saved jobs, applications | `Job` + `Company` |
| `getJobById` | job details, saved jobs | `Job` lookup |
| `FILTER_GROUPS` (counts, defaults) | `/jobs` sidebar | `Job` aggregate counts |
| `SAVED_JOBS` | `/dashboard/saved-jobs` | `SavedJob` |
| `APPLICATIONS` | `/dashboard/applications` | `Application` + `Job` |
| `ACTIVITIES` | `/dashboard` | `Activity` |
| `BILLING_HISTORY` | `/dashboard/billing` | `Payment` |
| `RECENT_APPLICATIONS` | `/recruiter`, `/recruiter/applications` | `Application` + `User` |
| `RECRUITER_JOBS` | `/recruiter/jobs` | `Job` (owned by recruiter) |
| `ADMIN_USERS` | `/admin/users` | `User` |
| `ADMIN_TRANSACTIONS` | `/admin` | `Payment` + `User` + `Company` |
| `ADMIN_PAYMENTS` | `/admin/payments` | `Payment` |
| `COMPANIES` | `/companies`, `/admin/companies` | `Company` |

### 1.2 Page-local hardcoded values

| File | Hardcoded data |
| --- | --- |
| `src/app/dashboard/page.js` | 4 seeker KPI numbers; activities from data.js |
| `src/app/dashboard/billing/page.js` | plan name/price/features, card holder, billing rows |
| `src/app/recruiter/page.js` | 4 recruiter KPIs; candidate table |
| `src/app/recruiter/jobs/page.js` | jobs table |
| `src/app/recruiter/jobs/new/page.js` | prefilled “Frontend Developer” form (no submit) |
| `src/app/recruiter/applications/page.js` | 4 KPIs, candidate table |
| `src/app/admin/page.js` | 5 platform KPIs, transaction table |
| `src/app/admin/users/page.js` | 4 metrics, user table |
| `src/app/admin/jobs/page.js` | 5 job rows, 3 insights, status counters |
| `src/app/admin/payments/page.js` | 4 revenue KPIs, transactions |
| `src/app/admin/companies/page.js` | company table |
| `src/app/pricing/page.js` + `_components/pricing.js` | 3 plans, prices, features |
| `src/app/checkout/page.js` | duplicate plan catalogue/prices |
| `src/app/_components/jobs.js` | 6 generated identical landing job cards |
| `src/app/_components/hero.js` | trending positions (marketing copy, stays static) |
| `src/app/_components/features.js` | feature list (marketing copy, stays static) |
| `src/app/_components/stats-showcase.js` | marketing counters (50K jobs, 12K companies…) |
| `src/app/companies/page.js` | company blurbs (moves into `Company.description`) |
| `src/app/dashboard|recruiter|admin/settings/page.js` | 3 hardcoded profiles |
| `src/app/_components/pages/sign-in.js` | demo credentials, role toggle only |
| `hireloop-backend/controllers/payment.controller.js` | `PLAN_CATALOG` prices; webhook only logs |
| `hireloop-backend/server.js` | health only, no persistence, no auth |

Marketing copy (hero headline, feature blurbs, footer links, testimonialless CTA) is content, not data; it stays in components. Everything that represents entities, users, counts or money moves to the database.

## 2. Database choice

**PostgreSQL** is the right fit. The domain is relational (users ↔ applications ↔ jobs ↔ companies, payments ↔ plans), needs aggregate counts and pagination, and Stripe data is strongly typed. MongoDB would only help if job documents had wildly varying shapes, which they do not. Prisma + PostgreSQL also gives migrations and type safety.

## 3. Data model (Prisma)

```
Plan        id, name, tagline, monthlyPrice, yearlyPrice, features[], highlighted, sortOrder
User        id, name, email(unique), passwordHash, role, status, headline, bio, skills[],
            phone, location, avatarUrl, resumeName, resumeUrl,
            planId→Plan, planBilling, planRenewsAt, companyId→Company(recruiter)
Company     id, name(unique), slug(unique), industry, size, location, website,
            description, logoUrl, verified
Job         id, slug(unique), title, description, category, type, workMode, seniority,
            location, isRemote, salaryMin/Max/Currency/Period, salaryLabel,
            easyApply, hot, status, responsibilities[], requirements[], skills[], benefits[],
            views, companyId→Company, postedById→User, publishedAt, deadline
SavedJob    id, userId→User, jobId→Job, createdAt            @@unique(userId, jobId)
Application id, jobId→Job, applicantId→User, status, coverLetter, resumeUrl,
            experienceYears, createdAt, updatedAt              @@unique(jobId, applicantId)
Payment     id, userId→User?, email, planId→Plan, billing, amount(cents), currency,
            status, stripeSessionId(unique), stripePaymentIntentId, createdAt
Activity    id, userId→User, type, message, highlight, createdAt
```

Enums: `Role(CANDIDATE|RECRUITER|ADMIN)`, `UserStatus(ACTIVE|SUSPENDED)`,
`JobStatus(DRAFT|ACTIVE|CLOSED|EXPIRED)`, `JobType(FULL_TIME|PART_TIME|CONTRACT|INTERNSHIP|FREELANCE)`,
`WorkMode(ON_SITE|HYBRID|REMOTE)`, `ApplicationStatus(APPLIED|REVIEW|SHORTLISTED|INTERVIEWING|OFFERED|REJECTED|HIRED)`,
`BillingPeriod(MONTHLY|YEARLY)`, `PaymentStatus(PENDING|SUCCEEDED|FAILED|REFUNDED)`.

Key indexes: `Job(status, publishedAt)`, `Job(companyId)`, `Application(applicantId)`,
`Application(jobId)`, `Payment(userId, createdAt)`.

## 4. API surface (step 3)

- Auth: `POST /api/auth/register`, `POST /api/auth/login`, `POST /api/auth/logout`, `GET /api/auth/me`
- Jobs: `GET /api/jobs?search&type&level&location&status&sort&page&limit`, `GET /api/jobs/:slug`,
  `POST/PATCH/DELETE /api/jobs/:id` (recruiter/admin), `POST/DELETE /api/jobs/:id/save`
- Applications: `POST /api/jobs/:id/apply`, `GET /api/applications/mine`,
  `GET /api/applications` (recruiter/admin), `PATCH /api/applications/:id/status`
- Profile: `GET/PATCH /api/profile`
- Companies: `GET /api/companies`, `GET /api/companies/:slug`, admin CRUD
- Plans: `GET /api/plans`
- Payments: `POST /api/payment/create-checkout-session`, `POST /api/payment/webhook` (persists),
  `GET /api/payments/mine`, `GET /api/admin/payments`
- Admin: `GET /api/admin/stats`, `GET /api/admin/users`, `PATCH /api/admin/users/:id`,
  `GET /api/admin/jobs`, `GET /api/admin/transactions`

All responses use `{ success: true, data }` / `{ success: false, error: { code, message } }`;
JWT lives in an httpOnly cookie; roles are enforced by middleware.

## 5. Local environment note

This machine has no PostgreSQL server and no Docker. To keep PostgreSQL (rather than
substituting SQLite), the backend gets a development-only `embedded-postgres` helper
(`npm run db:local`, port 5433, data in `.pgdata/`). Production/CI uses any normal
`DATABASE_URL`. `.env.example` documents both.

## 6. Seed data

15 jobs across 15 companies (the existing mock content), 5 plans, 14 users
(Jane Doe candidate, Alex Sterling recruiter, Alex Rivera admin + applicants/recruiter
colleagues), saved jobs, 10+ applications in different states, activity feed, and
billing/payment history — so every screen is populated exactly like the Figma build.
