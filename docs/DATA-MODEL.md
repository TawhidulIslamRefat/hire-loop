# HireLoop — Dynamic Data Audit & Migration Plan

Status: Step 2 (foundation) in progress. The audit and plan were approved; the
Prisma/PostgreSQL experiment has been removed, Mongoose models and the seed script
are written, and the seed run is pending the MongoDB Atlas connection string.

Target stack (per requirements, supersedes the earlier PostgreSQL/Prisma experiment):

- Next.js **16.4.6** (App Router, React 19.3.0, `cacheComponents: true`) — kept as-is.
- **MongoDB + Mongoose** for all application data.
- **NextAuth / Auth.js v5** (`next-auth@5.0.0-beta.32`) for email/password + Google.
- Existing **Express** API (`hireloop-backend`) kept for Stripe and all domain CRUD.
- UI/design and Stripe redirect flow preserved; only the data source changes.

The Prisma/PostgreSQL scaffolding created during the earlier experiment
(`hireloop-backend/prisma/`, `migrations/`, `scripts/db-local.js`, `scripts/db-check.js`,
`.pgdata/`, `embedded-postgres`, `@prisma/client`, `prisma`) is temporary and will be
removed in Step 2. Its seed content is reusable and will be ported to Mongoose.

---

## 1. Audit — where data is hardcoded today

### 1.1 Central mock dataset — `src/app/_components/dashboard/data.js` (915 lines)

| Export | Consumed by | Becomes |
| --- | --- | --- |
| `JOBS` (15 records with descriptions, skills, benefits, company info) | `/jobs`, `/jobs/[id]`, saved jobs, applications | `Job` + `Company` collections |
| `getJobById` | job details, saved jobs | `Job` lookup by slug/id |
| `FILTER_GROUPS` (counts, defaults) | `/jobs` sidebar | `Job` aggregation counts |
| `SAVED_JOBS` | `/dashboard/saved-jobs` | `SavedJob` |
| `APPLICATIONS` | `/dashboard/applications` | `Application` + `Job` |
| `ACTIVITIES` | `/dashboard` | `Activity` |
| `BILLING_HISTORY` | `/dashboard/billing` | `Payment` |
| `RECENT_APPLICATIONS` | `/recruiter`, `/recruiter/applications` | `Application` + `User` + `Job` |
| `RECRUITER_JOBS` | `/recruiter/jobs` | `Job` owned by recruiter |
| `ADMIN_USERS` | `/admin/users` | `User` |
| `ADMIN_TRANSACTIONS` | `/admin` | `Payment` + `User` + `Company` |
| `ADMIN_PAYMENTS` | `/admin/payments` | `Payment` |
| `COMPANIES` | `/companies`, `/admin/companies` | `Company` |

### 1.2 Page-local hardcoded values

| File | Hardcoded data | Becomes |
| --- | --- | --- |
| `src/app/dashboard/page.js` | 4 seeker KPI numbers, activities | `/api/me/dashboard` |
| `src/app/dashboard/billing/page.js` | plan name/price/features, card holder, billing rows | `User.planId` + `Payment` |
| `src/app/recruiter/page.js` | 4 recruiter KPIs, candidate table | `/api/recruiter/stats` + applications |
| `src/app/recruiter/jobs/page.js` | jobs table | `/api/recruiter/jobs` |
| `src/app/recruiter/jobs/new/page.js` | prefilled "Frontend Developer" form, no submit | real create form + API |
| `src/app/recruiter/applications/page.js` | 4 KPIs, candidate table | `/api/recruiter/applications` |
| `src/app/admin/page.js` | 5 platform KPIs, transaction rows | `/api/admin/stats` + transactions |
| `src/app/admin/users/page.js` | 4 metrics, user table | `/api/admin/users` |
| `src/app/admin/jobs/page.js` | 5 job rows, 3 insights, status counters | `/api/admin/jobs` + stats |
| `src/app/admin/payments/page.js` | 4 revenue KPIs, transactions | `/api/admin/payments` |
| `src/app/admin/companies/page.js` | company table | `/api/admin/companies` |
| `src/app/pricing/page.js` + `_components/pricing.js` | 3 plans, prices, features | `Plan` collection via `/api/plans` |
| `src/app/checkout/page.js` | duplicate plan catalogue/prices | `Plan` collection via `/api/plans` |
| `src/app/_components/jobs.js` | 6 generated identical landing job cards | `/api/jobs?limit=6&sort=newest` |
| `src/app/companies/page.js` | company blurbs | `Company.description` |
| `src/app/dashboard|recruiter|admin/settings/page.js` | 3 hardcoded profiles | `User` profile + `PATCH /api/me/profile` |
| `src/app/_components/pages/sign-in.js` | demo credentials, local role toggle | Auth.js `signIn()` + real errors |
| `src/app/get-started/page.js` | registration form (if present) | `POST /api/auth/register` |
| `hireloop-backend/controllers/payment.controller.js` | `PLAN_CATALOG` prices; webhook logs only | `Plan` collection; webhook persists `Payment` and upgrades the user |
| `hireloop-backend/server.js` | health route only, no auth/persistence | Mongo connection + routers + auth middleware |
| `hireloop-backend/prisma/seed.js` | seed data (Prisma) | Mongoose seed script |
| `src/app/_components/{hero,features,stats-showcase,cta,footer}.js` | marketing copy/numbers | **stays static** (content, not entities) |

Marketing copy stays in components; anything representing a user, company, job,
application, payment, plan, count or feed entry moves to MongoDB.

---

## 2. MongoDB data model (Mongoose)

Database name: `hireloop`. All collections use `timestamps: true`.

### `plans`
| Field | Type / rules |
| --- | --- |
| `_id` | ObjectId |
| `slug` | string, required, unique, lowercase (`starter`, `growth`, `pro`, `premium`, `enterprise`) |
| `name` | string, required |
| `tagline` | string |
| `monthlyPrice` | number, integer cents, min 0 |
| `yearlyPrice` | number, integer cents, min 0 |
| `features` | string[] |
| `highlighted` | boolean, default false |
| `sortOrder` | number |
| `active` | boolean, default true |

Index: `{ slug: 1 }` unique. Prices are the only source of truth for Stripe.

### `users`
| Field | Type / rules |
| --- | --- |
| `name` | string, required, trim |
| `email` | string, required, unique, lowercase, trim, email validator |
| `passwordHash` | string, `select: false` (null for Google-only accounts) |
| `role` | enum `candidate | recruiter | admin`, default `candidate` |
| `status` | enum `active | suspended`, default `active` |
| `headline`, `bio`, `phone`, `location`, `avatarUrl` | string |
| `skills` | string[] |
| `resumeName`, `resumeUrl` | string |
| `companyId` | ObjectId ref `Company` (recruiters) |
| `planId` | ObjectId ref `Plan` |
| `planBilling` | enum `monthly | yearly`, default `monthly` |
| `planRenewsAt` | Date |
| `emailVerified` | Date (Auth.js adapter field) |
| `image` | string (Auth.js adapter field) |

Indexes: `{ email: 1 }` unique, `{ role: 1, status: 1 }`.
This collection is shared with `@auth/mongodb-adapter` (`users`), so Google sign-ins
land in the same documents and get a `role` on first login.

### `companies`
`name` (unique), `slug` (unique), `industry`, `size`, `location`, `website`,
`description`, `logoUrl`, `verified` (boolean), `createdBy` → User.
Indexes: `{ slug: 1 }`, `{ name: 1 }`, `{ industry: 1 }`.

### `jobs`
| Field | Type / rules |
| --- | --- |
| `slug` | string, required, unique |
| `title` | string, required |
| `description` | string, required |
| `category` | string |
| `type` | enum `full-time | part-time | contract | internship | freelance` |
| `workMode` | enum `on-site | hybrid | remote` |
| `seniority` | enum `junior | mid | senior | lead` |
| `location` | string |
| `isRemote` | boolean |
| `salaryMin`, `salaryMax` | number, min 0 |
| `salaryCurrency` | string, default `USD` |
| `salaryPeriod` | enum `year | month | hour` |
| `salaryLabel` | string |
| `easyApply`, `hot` | boolean |
| `status` | enum `draft | active | closed | expired`, default `draft` |
| `responsibilities`, `requirements`, `skills`, `benefits` | string[] |
| `views` | number, default 0 |
| `companyId` | ObjectId ref `Company`, required |
| `postedById` | ObjectId ref `User`, required |
| `publishedAt`, `deadline` | Date |

Indexes: `{ slug: 1 }` unique, `{ status: 1, publishedAt: -1 }`,
`{ companyId: 1 }`, `{ postedById: 1 }`, `{ type: 1, workMode: 1, seniority: 1 }`.
Search: case-insensitive regex over `title`, `description`, `skills`, `location`
(works for partial words; no full-text language stemming needed for this dataset).
Pagination: `page`, `limit` (max 50), default sort `-publishedAt`.

### `savedjobs`
`userId` → User, `jobId` → Job, `createdAt`. Compound unique `{ userId, jobId }`,
index `{ userId: 1, createdAt: -1 }`.

### `applications`
`jobId` → Job, `applicantId` → User, `status` enum
`applied | review | shortlisted | interviewing | offered | rejected | hired`,
`coverLetter`, `resumeUrl`, `experienceYears`, timestamps.
Compound unique `{ jobId, applicantId }` (no duplicate applications).
Indexes: `{ applicantId: 1, createdAt: -1 }`, `{ jobId: 1, status: 1 }`.

### `payments`
`userId` → User (optional until webhook matches email), `email`, `planId` → Plan,
`planSlug`, `billing` enum `monthly | yearly`, `amount` integer cents,
`currency`, `status` enum `pending | succeeded | failed | refunded`,
`stripeSessionId` unique, `stripePaymentIntentId`, timestamps.
Index: `{ stripeSessionId: 1 }` unique, `{ userId: 1, createdAt: -1 }`,
`{ status: 1 }`, `{ createdAt: -1 }`.
Webhook processing is idempotent: `findOneAndUpdate({ stripeSessionId }, ..., { upsert: true })`.

### `activities`
`userId` → User, `type` enum, `message`, `highlight` (label string, e.g.
"Shortlisted"), `createdAt`.
Index `{ userId: 1, createdAt: -1 }`.

### Auth.js adapter collections
`accounts`, `sessions`, `verification_tokens` (created by `@auth/mongodb-adapter`).
JWT session strategy is used, so `sessions` is written only if strategy changes;
keeping the adapter tables is required for OAuth account linking.

---

## 3. Authentication & authorization design

- **Auth.js v5** (`next-auth@5.0.0-beta.32`, verified peer range `next ^16`),
  `@auth/mongodb-adapter`, `mongodb@^6` driver, `MongoDBAdapter`.
- **Providers**
  - `Credentials`: `email` + `password`, zod-validated, bcrypt compare against
    `User.passwordHash` (`bcryptjs`), generic "Invalid email or password" response.
  - `Google`: `AUTH_GOOGLE_ID` / `AUTH_GOOGLE_SECRET`, callback
    `http://localhost:3000/api/auth/callback/google`.
- **Session**: JWT strategy, httpOnly Auth.js cookie, `jwt` callback embeds
  `id` + `role`; `session` callback exposes `id`, `role`, `name`, `email`, `image`.
  `AUTH_SECRET` is shared with the Express API.
- **Session freshness**: API/route guards re-read the user from Mongo on each request,
  so suspensions/role changes take effect immediately (the token is never trusted
  for authorization alone).
- **Registration**: `POST /api/auth/register` (Next route handler) with zod validation,
  duplicate-email handling, bcrypt (cost 12), `role` limited to `candidate|recruiter`,
  then immediate `signIn("credentials")`.
- **Route protection (Next 16)**
  - `src/proxy.js` (Next 16 renamed `middleware.ts` → `proxy.ts`; `middleware` is
    deprecated) redirects unauthenticated users away from `/dashboard`,
    `/recruiter`, `/admin` and `/checkout`.
  - Layouts/pages call a server-side `requireUser(role)` / `requireRole()` data-access
    helper (Mongo lookup) — the authoritative check, because proxy is only a fast redirect.
  - Cache Components: pages that read the session are dynamic; mark them
    `export const instant = false` (documented Next 16 opt-out) or stream the
    session-dependent UI behind `<Suspense>`.
- **Express protection**
  - `requireAuth` middleware decodes the Auth.js JWT cookie with
    `decode()` from `@auth/core/jwt` using `AUTH_SECRET` + cookie name salt
    (`authjs.session-token` / `__Secure-authjs.session-token`), then loads the user
    from Mongo and rejects suspended accounts.
  - `requireRole("recruiter"|"admin")` enforces role server-side.
  - Ownership checks in controllers: a recruiter can edit only jobs they posted
    (`postedById === req.user.id`); a candidate can delete only their own saved jobs,
    applications and profile; admins may act on any user/content.
- **Roles**: `candidate`, `recruiter`, `admin`. These match the three existing
  dashboards. No extra role is needed; recruiters also get a `companyId` instead of a
  separate "company" role.
- **Frontend → API**: add Next `rewrites` `/backend/:path*` → `NEXT_PUBLIC_API_URL`
  so browser requests are same-origin, cookies flow automatically and no
  CORS/credentials problems occur. Express keeps CORS with `credentials: true` for
  direct cross-origin use. Server Components forward the cookie when fetching.
- **UI**: `/sign-in` becomes a real credentials form (+ Google button, real errors,
  loading state). `/get-started` becomes registration (role toggle = candidate/recruiter).
  Navbar shows "Sign In / Get Started" when logged out, and dashboard/avatar/logout
  when logged in. Sign-out clears the cookie and redirects home.

---

## 4. API surface

All responses: `{ success: true, data, meta? }` or
`{ success: false, error: { code, message, details? } }`.

### Auth (Next.js route handlers, Auth.js)
- `GET|POST /api/auth/[...nextauth]` — sign-in, callback, session, sign-out
- `POST /api/auth/register`
- `GET /api/auth/session` (provided by Auth.js)

### Public (Express)
- `GET /api/plans`
- `GET /api/jobs?search&type&workMode&seniority&category&location&remote&minSalary&sort&page&limit`
  → `{ data, meta: { page, limit, total, totalPages } }`
- `GET /api/jobs/:slug` (increments views)
- `GET /api/jobs/:slug/related`
- `GET /api/companies?search&industry&page&limit`
- `GET /api/companies/:slug`
- `GET /api/stats` (landing counters: open jobs, companies, candidates)
- `GET /api/health`

### Candidate (auth)
- `GET/PATCH /api/me/profile`
- `GET /api/me/dashboard` (KPIs + activities)
- `GET /api/me/saved-jobs`, `POST /api/jobs/:id/save`, `DELETE /api/jobs/:id/save`
- `POST /api/jobs/:id/apply`, `GET /api/me/applications`,
  `PATCH /api/me/applications/:id` (withdraw)
- `GET /api/me/payments`

### Recruiter (auth + recruiter)
- `GET /api/recruiter/stats`
- `GET /api/recruiter/jobs`, `POST /api/recruiter/jobs`,
  `PATCH/DELETE /api/recruiter/jobs/:id` (own jobs only)
- `GET /api/recruiter/applications?status&search&page`,
  `PATCH /api/recruiter/applications/:id/status`
- `GET /api/recruiter/company`, `POST/PATCH /api/recruiter/company` (own company)

### Admin (auth + admin)
- `GET /api/admin/stats`
- `GET /api/admin/users?search&role&status&page`, `PATCH/DELETE /api/admin/users/:id`
- `GET /api/admin/jobs?search&status&page`, `PATCH/DELETE /api/admin/jobs/:id`
- `GET /api/admin/companies`, `POST/PATCH/DELETE /api/admin/companies/:id`
- `GET /api/admin/payments?status&search&page`
- `GET /api/admin/transactions?page`
- `GET /api/admin/activities?page`

### Payments (Express)
- `POST /api/payment/create-checkout-session` — **auth required**; body only
  `{ planSlug, billing }`; price is read from the `plans` collection server-side;
  `metadata.userId` is set from the verified session, never from the body.
- `POST /api/payment/webhook` — raw body, signature verified; on
  `checkout.session.completed` upserts `Payment` by `stripeSessionId`, then updates
  the user's `planId`, `planBilling`, `planRenewsAt` (idempotent, 200 on duplicate).
- `GET /api/payments/session/:sessionId` — auth + ownership check; success page
  reads the confirmed payment instead of trusting query-string amounts.

Validation: zod schemas per route, `400` for validation, `401` unauthenticated,
`403` wrong role/ownership, `404` missing resource, `409` duplicates, `500` handled
by the central error middleware (no stack traces in production).

---

## 5. Frontend data wiring

| Route | Data source | States |
| --- | --- | --- |
| `/` | `/api/jobs?limit=6`, `/api/stats` | skeleton/error, static marketing |
| `/jobs` | `/api/jobs` (search/filter/sort/pagination in URL) | loading, empty, error, pagination |
| `/jobs/[slug]` | `/api/jobs/:slug` + related | not-found, error |
| `/companies` | `/api/companies` (search/pagination) | loading, empty, error |
| `/pricing`, `/checkout` | `/api/plans` | loading, error; Stripe button |
| `/sign-in`, `/get-started` | Auth.js | field errors, provider errors, pending |
| `/dashboard` | `/api/me/dashboard` | loading, empty, error |
| `/dashboard/applications` | `/api/me/applications` | filter, empty, error |
| `/dashboard/saved-jobs` | `/api/me/saved-jobs` | remove, empty, error |
| `/dashboard/billing` | `/api/me/payments` + profile | loading, empty |
| `/dashboard/settings` | `/api/me/profile` | save states, validation |
| `/recruiter` | `/api/recruiter/stats` + applications | loading, empty |
| `/recruiter/jobs` | recruiter jobs CRUD | create/edit/delete, empty |
| `/recruiter/applications` | recruiter applications | status update, filter, empty |
| `/admin` | `/api/admin/stats` + transactions | loading |
| `/admin/users` | `/api/admin/users` | search/filter/pagination, suspend |
| `/admin/jobs` | `/api/admin/jobs` | status moderation |
| `/admin/companies` | `/api/admin/companies` | CRUD |
| `/admin/payments` | `/api/admin/payments` | filter/pagination |
| `/checkout/success` | `/api/payments/session/:id` | verifying/error states |

Client-side list fetching uses a small `useApi` hook (fetch + abort + error), and
every list page gets `loading.jsx`, empty-state copy and retryable error UI. Search and
filters are URL search params so they are shareable and work with the App Router.

---

## 6. Step-by-step plan (one feature at a time)

Each step ends with changed files + how to test; no step starts before the previous
one is verified.

1. **Plan approval + MongoDB choice** (this document).
2. **Foundation** — remove Prisma/Postgres scaffolding; add Mongoose connection,
   models, validators, seed script, env files, `npm run seed`; verify counts and
   indexes. Files: `hireloop-backend/{package.json,.env.example,.env}`, `models/*`,
   `scripts/seed.js`, `lib/db.js`, `README`/docs. Test: `npm run seed`, then
   `npm run seed:check` prints 5 plans / 15 companies / 15 jobs / 15 users / …
3. **Auth.js** — install Auth.js + adapter + driver; `src/auth.js`, route handler,
   register API, sign-in/register pages, navbar session state, `src/proxy.js`,
   `requireUser` helper. Express `requireAuth`/`requireRole` middleware and
   `/api/me/profile`. Test: sign up, sign in with password, Google, logout, refresh,
   role redirects (candidate → `/dashboard`, recruiter → `/recruiter`,
   admin → `/admin`), 401/403 on API without/with wrong role.
4. **Public content** — plans, jobs list/detail (search, filters, pagination),
   companies, landing jobs/stats. Remove `data.js` imports from public pages.
   Test: `/jobs?search=react&workMode=remote&page=2`; empty search; API errors;
   `/pricing` and `/checkout` show the same DB prices.
5. **Candidate dashboard** — profile, KPIs, applications, saved jobs, billing.
   Test: save/unsave, apply once (409 on second attempt), withdraw, edit profile,
   another user's saved job cannot be deleted (403).
6. **Recruiter dashboard** — company, jobs CRUD, applicants + status pipeline.
   Test: create/edit/delete own job, cannot edit another recruiter's job (403 or
   404), applicant status updates persist.
7. **Admin dashboard** — stats, users (role/status), jobs, companies, payments,
   transactions. Test: suspend user blocks their next API call; pagination/search.
8. **Stripe end-to-end** — checkout requires auth, DB price, webhook persistence and
   plan upgrade, success page verification. Test with `stripe listen` +
   test card `4242 4242 4242 4242`; duplicate webhook stays idempotent; price tampering
   in the request body is ignored.
9. **Hardening & polish** — validation sweep, ownership audit, rate limiting on
   auth/payment routes, security headers, empty/error states everywhere, seed reset.
10. **Setup & deployment docs** — MongoDB Atlas/local, Google OAuth console, Stripe
    webhook, env matrix, Vercel + API host deployment, cookie/domain notes.

---

## 7. Local MongoDB

This project has no MongoDB server installed locally; the chosen development path is a
**MongoDB Atlas free-tier cluster**, so local and deployed environments use the same URI
shape.

1. Create a free M0 cluster (or use an existing one).
2. Add a database user (Atlas → Database Access).
3. Allow your IP (Atlas → Network Access). `0.0.0.0/0` is acceptable for a demo only.
4. Copy the driver connection string and append the database name: `.../hireloop`.
5. Put it in both `hireloop-backend/.env` and the frontend `.env.local` as `MONGODB_URI`.

Alternatives if Atlas is not available: `winget install MongoDB.Server` for a local
`mongod`, or a dev-only `mongodb-memory-server` (not installed in this project).

The chosen URI goes in `hireloop-backend/.env` and the Next.js `.env.local` as
`MONGODB_URI` (and optional `MONGODB_DB=hireloop`).

---

## 8. Environment variables

Frontend (`.env.local`, committed template `.env.example`):

```
NEXT_PUBLIC_API_URL=http://localhost:4242
MONGODB_URI=mongodb://localhost:27017/hireloop
AUTH_SECRET=<openssl rand -base64 32>
AUTH_URL=http://localhost:3000
AUTH_GOOGLE_ID=
AUTH_GOOGLE_SECRET=
```

Backend (`hireloop-backend/.env`, committed template `.env.example`):

```
MONGODB_URI=mongodb://localhost:27017/hireloop
AUTH_SECRET=<same value as the frontend>
STRIPE_SECRET_KEY=
STRIPE_WEBHOOK_SECRET=
CLIENT_URL=http://localhost:3000
PORT=4242
NODE_ENV=development
```

Secrets are never committed; `.env` stays in `.gitignore`.

---

## 9. Seed data

Mongoose seed mirrors the current mock content so every Figma screen stays populated:
5 plans, 15 companies, 15 jobs, 15 users (candidate Jane Doe, recruiter Alex Sterling,
admin, plus applicants/colleagues), 5 saved jobs, 10 applications in different
pipeline states, 10 payments, 12 activity entries. All demo users share the bcrypt
password `Password123!`; the seed is idempotent (upserts by unique keys).

Demo logins:

- Candidate: `jane.doe@example.com`
- Recruiter: `alex.sterling@hirepulse.network`
- Admin: `admin@hireloop.com`

---

## 10. Step 2 — foundation status

Removed (approved plan): `hireloop-backend/prisma/`, the generated migration,
`scripts/db-local.js`, `scripts/db-check.js`, `.pgdata/`, and the
`@prisma/client`/`prisma`/`embedded-postgres` dependencies.

Added:

- `hireloop-backend/config/db.js` — cached Mongoose connection, `MONGODB_URI`
  validation, `MONGODB_DB` override.
- `hireloop-backend/models/` — `enums.js`, `Plan`, `Company`, `User`, `Job`,
  `SavedJob`, `Application`, `Payment`, `Activity`, barrel export. Indexes as
  documented above.
- `hireloop-backend/scripts/seed.js` — idempotent-by-reset seed with all current
  mock content, bcrypt cost 12, demo logins.
- `hireloop-backend/scripts/seed-check.js` — counts, recruiter→company→jobs
  relationships, seeded password verification, job status aggregation, indexes.
- `.env.example` + `hireloop-backend/.env.example` — MongoDB, Auth.js and Stripe
  variables (no secrets). Both local `.env` files share a generated `AUTH_SECRET`.

Verification commands (after pasting the Atlas URI into both `.env` files):

```
cd hireloop-backend
npm run seed
npm run seed:check
```

`seed:check` must print plans 5, companies 15, users 15, jobs 15, savedJobs 5,
applications 10, payments 10, activities 12, `passwordOk: true`, and the expected
job indexes.
