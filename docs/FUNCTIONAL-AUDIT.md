# HireLoop Functional Audit

> Step 1 deliverable. No product code was changed in this pass.
> Living checklist: update the **Status** column as each page is wired and tested.

**Legend:** ✅ working · ⚠️ partially working · ❌ not working / dead · 🔒 security issue

**Audited:** every route under `src/app`, every component in `src/app/_components`,
the Express backend (`hireloop-backend/`), and the existing Mongo models/seed.

---

## 1. Route map

| Route | Intended access | Data source today | Status | Notes |
| --- | --- | --- | --- | --- |
| `/` | Public | Static marketing modules | ⚠️ | Search, trending links, plan selection, footer partially dead |
| `/jobs` | Public | `JOBS` (6 records) | ⚠️ | Search/filter/sort work on 6 items; pagination, URL search, counts, bookmarks fake |
| `/jobs/[id]` | Public | `JOBS` static lookup | ⚠️ | Renders real detail layout, but apply/save are dead and company panel is generic |
| `/companies` | Public | `COMPANIES` (15) + 6 blurbs | ⚠️ | Cards link to ignored search params; 9 blurbs missing |
| `/pricing` | Public | `PLANS` (3) | ⚠️ | Toggle works; plan data diverges from checkout/backend/seed |
| `/checkout` | Authenticated | `PLANS` (4) | 🔒 | Real Stripe call, but endpoint is unauthenticated |
| `/checkout/success` | Authenticated | Query string | 🔒 | Shows payment success from URL params; fake session id fallback |
| `/checkout/cancel` | Public | Static | ✅ | Links work; copy is truthful |
| `/get-started` | Public | Redirect | ⚠️ | Sends everyone to checkout; is not a registration flow |
| `/sign-in` | Public | Local state only | ❌ | Any password signs in; role toggle only changes redirect |
| `/help` | Public | `ComingSoon` | ❌ | Placeholder page |
| `/career-library` | Public | `ComingSoon` | ❌ | Placeholder page |
| `/contact` | Public | `ComingSoon` | ❌ | Placeholder page; "Forgot password?" lands here |
| `/newsroom` | Public | `ComingSoon` | ❌ | Placeholder page |
| `/brand-guideline` | Public | `ComingSoon` | ❌ | Placeholder page |
| `/salary-data` | Public | `ComingSoon` | ❌ | Placeholder page |
| `/worker-ai` | Public | `ComingSoon` | ❌ | Placeholder page |
| `/dashboard` | Candidate | `data.js` | 🔒❌ | No auth; stats/activity hardcoded |
| `/dashboard/saved-jobs` | Candidate | `SAVED_JOBS` | 🔒❌ | Local-only state; sort/remove/load-more dead |
| `/dashboard/applications` | Candidate | `APPLICATIONS` | 🔒❌ | Export/pagination dead; archived empty |
| `/dashboard/billing` | Candidate | `BILLING_HISTORY` | 🔒❌ | Fake card, static plan, most actions dead |
| `/dashboard/settings` | Candidate | Local `PROFILE` | 🔒❌ | Every control is dead |
| `/recruiter` | Recruiter | `RECENT_APPLICATIONS` | 🔒❌ | Stats/table hardcoded |
| `/recruiter/jobs` | Recruiter | `RECRUITER_JOBS` | 🔒❌ | Update/delete/menu dead |
| `/recruiter/jobs/new` | Recruiter | Static defaults | 🔒❌ | Form never submits; `?edit=` ignored |
| `/recruiter/applications` | Recruiter | `RECENT_APPLICATIONS` | 🔒❌ | Filter/export/profile/pagination dead |
| `/recruiter/settings` | Recruiter | Local `PROFILE` | 🔒❌ | Every control is dead |
| `/admin` | Admin | `ADMIN_TRANSACTIONS` | 🔒❌ | Date range/export dead; metrics fake |
| `/admin/users` | Admin | `ADMIN_USERS` | 🔒❌ | Filter/export/suspend/delete dead |
| `/admin/companies` | Admin | `COMPANIES` | 🔒❌ | Add/view/delete dead |
| `/admin/jobs` | Admin | Inline `ROWS` | 🔒❌ | Create/filter/tabs/view/delete dead |
| `/admin/payments` | Admin | `ADMIN_PAYMENTS` | 🔒❌ | Filter/export dead |
| `/admin/settings` | Admin | Local `PROFILE` | 🔒❌ | Every control is dead |
| `/*` unknown | Public | — | ❌ | No custom 404 (`not-found.js` absent) |

---

## 2. Controls by page

### Landing `/`

| ID | Control | Expected | Current | Status |
| --- | --- | --- | --- | --- |
| L-01 | Navbar links | Go to Jobs/Companies/Pricing | Works | ✅ |
| L-02 | Logo | Home | Works | ✅ |
| L-03 | Mobile menu toggle | Open/close drawer | Works | ✅ |
| L-04 | Sign In | Session-aware entry | Static link to fake sign-in | ❌ |
| L-05 | Get Started | Register or checkout when signed in | Routes to checkout for anonymous users | ❌ |
| L-06 | Hero search | Filter job list via URL | Form has no action/submit handler | ❌ |
| L-07 | Hero location field | Filter by location | No handler | ❌ |
| L-08 | Trending positions | `/jobs?search=…` filtered | `/jobs` ignores `search` | ❌ |
| L-09 | Job cards "Apply Now" | Job detail | Works | ✅ |
| L-10 | "View all job open" | `/jobs` | Works | ✅ |
| L-11 | Pricing Monthly/Yearly | Re-price cards | Works | ✅ |
| L-12 | "Choose This Plan" | Checkout with chosen plan | Works as route; no session binding | ⚠️ |
| L-13 | Footer link columns | Real destinations | Routes exist; 7 are placeholders | ⚠️ |
| L-14 | Social icons | External profiles | Works | ✅ |
| L-15 | Terms/Privacy text | Policy pages | Plain text, not links | ❌ |
| L-16 | Stats (50K/12K) | DB-derived counts | Hardcoded | ❌ |

### Browse jobs `/jobs`

| ID | Control | Expected | Current | Status |
| --- | --- | --- | --- | --- |
| J-01 | Search field + button | Server search | Filters 6 static rows client-side | ⚠️ |
| J-02 | `?search=`/`?location=` params | Applied on load | Ignored | ❌ |
| J-03 | Job-type checkboxes | Filter results | Works on static data | ⚠️ |
| J-04 | Filter counts | Real facet counts | Static numbers | ❌ |
| J-05 | Sort dropdown | Recent/Salary/Company | Recent is a no-op; salary string-parsed | ⚠️ |
| J-06 | Bookmark button | Persist per user | Local `Set`, lost on refresh | ❌ |
| J-07 | Result count | Real total | Hardcoded "1,248" | ❌ |
| J-08 | Pagination | Page through results | Decorative buttons | ❌ |
| J-09 | Job card | Job detail | Works | ✅ |
| J-10 | Empty state + Clear filters | Reset search/filters | Works | ✅ |
| J-11 | Responsive layout | Mobile/tablet/desktop | Works | ✅ |

### Job details `/jobs/[id]`

| ID | Control | Expected | Current | Status |
| --- | --- | --- | --- | --- |
| JD-01 | Data load | Job by slug from DB | Static `getJobById` | ⚠️ |
| JD-02 | Unknown job | 404 | `notFound()` fires; default 404 UI | ⚠️ |
| JD-03 | Save button | Persist saved job | No handler | ❌ |
| JD-04 | Apply Now | Application flow | Sends to checkout | ❌ |
| JD-05 | Company website | External site | Works | ✅ |
| JD-06 | Company panel | Per-company data | Same office image + static fields | ❌ |

### Companies `/companies`

| ID | Control | Expected | Current | Status |
| --- | --- | --- | --- | --- |
| C-01 | Company card | Filtered jobs for company | Links to ignored `?search=` | ❌ |
| C-02 | Blurbs | Description per company | Only 6 of 15 present; rest render empty | ❌ |
| C-03 | Browse open roles | `/jobs` | Works | ✅ |
| C-04 | Create a profile | Registration | Goes to checkout | ❌ |

### Sign in `/sign-in`

| ID | Control | Expected | Current | Status |
| --- | --- | --- | --- | --- |
| A-01 | Role toggle | Chooses account type at registration | Only changes post-"login" redirect | ⚠️ |
| A-02 | Email/password submit | Verify credentials | Accepts anything | ❌ |
| A-03 | Keep me signed in | Session length | Cosmetic checkbox | ❌ |
| A-04 | Forgot password | Reset flow | Link to placeholder contact page | ❌ |
| A-05 | Google button | OAuth | Dead | ❌ |
| A-06 | LinkedIn button | OAuth | Dead | ❌ |
| A-07 | "Create a free account" | Registration | Goes to checkout | ❌ |
| A-08 | Validation + errors | Field + server errors | None | ❌ |

### Checkout / success / cancel

| ID | Control | Expected | Current | Status |
| --- | --- | --- | --- | --- |
| P-01 | Plan/billing from URL | Validated server-side | Validated against hardcoded client map | ⚠️ |
| P-02 | Email field | Prefilled from session, locked | Free-text, sent to Stripe | 🔒 |
| P-03 | Start checkout | Auth + user-bound session | Public endpoint, client email | 🔒 |
| P-04 | Error message | Shown on failure | Works | ✅ |
| P-05 | Success page | Verify with Stripe + DB | Trusts query params, fake default ID | 🔒 |
| P-06 | Success links | Dashboard/billing | Work | ✅ |
| P-07 | Cancel links | Retry/home/compare | Work | ✅ |

### Dashboard shell (all three roles)

| ID | Control | Expected | Current | Status |
| --- | --- | --- | --- | --- |
| S-01 | Sidebar links | Navigate + active state | Works | ✅ |
| S-02 | Mobile drawer | Open/close | Works | ✅ |
| S-03 | Logout | End session | Dead button | ❌ |
| S-04 | "Post Resume" | Upload/open settings | Dead | ❌ |
| S-05 | Header search | Search dashboard data | Input has no handler | ❌ |
| S-06 | Messages icon | Messages page | Links to applications (mislabeled) | ⚠️ |
| S-07 | Notifications bell | Notification panel | Dead | ❌ |
| S-08 | Help icon | Help center | Dead | ❌ |
| S-09 | "Admin View" dropdown | Role switch/menu | Dead | ❌ |
| S-10 | Identity block | Current user from session | Hardcoded name/subtitle | ❌ |
| S-11 | Floating action | Create/find action | Works | ✅ |

### Candidate dashboard pages

| ID | Control | Expected | Current | Status |
| --- | --- | --- | --- | --- |
| D-01 | Stat cards | Counts from DB | Hardcoded | ❌ |
| D-02 | Recent activity | User activity feed | Hardcoded | ❌ |
| D-03 | "View All Activity" | Applications list | Works | ✅ |
| D-04 | Saved jobs tabs | Category filter | Filters static list | ⚠️ |
| D-05 | Saved jobs sort | Re-order | No handler | ❌ |
| D-06 | Bookmark toggle | Persist | Local only | ❌ |
| D-07 | "Remove from List" | Delete saved job + confirm | Dead | ❌ |
| D-08 | Apply Now (saved) | Job detail/apply | Works (detail) | ⚠️ |
| D-09 | Load More | Paginate | Dead | ❌ |
| D-10 | Applications Active/Archived | Real tabs | Archived always empty | ❌ |
| D-11 | Export PDF | Download application list | Dead | ❌ |
| D-12 | Details link | Job detail | Works | ✅ |
| D-13 | Pagination | Page applications | Decorative | ❌ |
| D-14 | Billing plan card | Real plan/price/renewal | Hardcoded `$29 Professional` | ❌ |
| D-15 | Upgrade Plan | Checkout | Works | ✅ |
| D-16 | Manage Plan | Portal/subscription mgmt | Dead | ❌ |
| D-17 | Payment method | Real card from Stripe | Fake VISA 4242 | ❌ |
| D-18 | Add payment method | Stripe flow | Dead | ❌ |
| D-19 | Billing history | Payments from DB | Hardcoded | ❌ |
| D-20 | Export PDF (billing) | Download invoices | Dead | ❌ |
| D-21 | Contact Support | Support form/chat | Dead | ❌ |
| D-22 | Refund Policy / Terms / Privacy | Real policy pages | Dead or wrong links | ❌ |
| D-23 | Settings name/email | Load + save | Static defaults, no form submit | ❌ |
| D-24 | Change Avatar | Upload | Dead | ❌ |
| D-25 | Update Profile | Validate + save | Dead | ❌ |
| D-26 | Reset Password | Email/current-password flow | Dead | ❌ |
| D-27 | Skills editor | Add/remove with persistence | X icons are not buttons | ❌ |
| D-28 | Save Details (headline/bio) | Validate + save | Dead | ❌ |
| D-29 | Resume Replace/Remove | Upload/delete file | Dead | ❌ |

### Recruiter pages

| ID | Control | Expected | Current | Status |
| --- | --- | --- | --- | --- |
| R-01 | Stat cards | Counts from own jobs | Hardcoded | ❌ |
| R-02 | Recent applications | Own jobs' applicants | Hardcoded | ❌ |
| R-03 | View all | Applications page | Works | ✅ |
| R-04 | Manage jobs table | Own jobs | Hardcoded | ❌ |
| R-05 | New Job Post | Create form | Works | ✅ |
| R-06 | Update link | Edit existing job | `?edit=` ignored by form | ❌ |
| R-07 | Delete job | Confirm + delete | Dead | ❌ |
| R-08 | Row menu | Actions | Dead | ❌ |
| R-09 | Post job form fields | Controlled + validated | Uncontrolled defaults | ❌ |
| R-10 | Publish Job | Validate + create | Dead | ❌ |
| R-11 | Applications job filter | Filter own applicants | Dead select | ❌ |
| R-12 | Export CSV | Export | Dead | ❌ |
| R-13 | View profile | Candidate profile | Dead | ❌ |
| R-14 | Applications pagination | Paginate | Decorative | ❌ |
| R-15 | Settings | Same as candidate | Dead | ❌ |

### Admin pages

| ID | Control | Expected | Current | Status |
| --- | --- | --- | --- | --- |
| X-01 | Dashboard metrics | Live platform counts | Hardcoded | ❌ |
| X-02 | Date range | Re-query metrics | Dead | ❌ |
| X-03 | Export Report | Export | Dead | ❌ |
| X-04 | Transactions table | Real payments | Hardcoded | ❌ |
| X-05 | Users role filter | Filter list | Dead | ❌ |
| X-06 | Export List | Export | Dead | ❌ |
| X-07 | User metrics | Live counts | Hardcoded | ❌ |
| X-08 | Activate/Suspend | Update status + confirm | Dead | ❌ |
| X-09 | Delete user | Confirm + delete | Dead | ❌ |
| X-10 | Add Company | Create form | Dead | ❌ |
| X-11 | Company view/delete | Detail/delete | Dead | ❌ |
| X-12 | Create Job | Create form | Dead | ❌ |
| X-13 | Job status/category filters | Filter list | Dead | ❌ |
| X-14 | Active/Closed tabs | Filter by status | Dead | ❌ |
| X-15 | Job view/delete | Detail/delete | Dead | ❌ |
| X-16 | Job insights | Aggregated metrics | Hardcoded | ❌ |
| X-17 | Payments filter/export | Filter/export | Dead | ❌ |

---

## 3. Hardcoded data inventory

| File | Data | Consumed by | Target |
| --- | --- | --- | --- |
| `_components/dashboard/data.js` | `JOBS`, `getJobById` | browse-jobs, job-details, saved-jobs | `GET /api/jobs`, `GET /api/jobs/:slug` |
| same | `FILTER_GROUPS` (counts) | browse-jobs | Facet counts from API |
| same | `SAVED_JOBS` | saved-jobs | `SavedJob` collection |
| same | `APPLICATIONS` | applications | `Application` collection |
| same | `ACTIVITIES` | dashboard home | `Activity` collection |
| same | `BILLING_HISTORY` | billing | `Payment` collection |
| same | `RECENT_APPLICATIONS` | recruiter home/applications | `Application` + `User` |
| same | `RECRUITER_JOBS` | recruiter jobs | `Job` by `postedById` |
| same | `ADMIN_USERS` | admin users | `User` collection |
| same | `ADMIN_TRANSACTIONS`, `ADMIN_PAYMENTS` | admin home/payments | `Payment` + `User` |
| same | `COMPANIES` | companies, admin companies | `Company` collection |
| `dashboard/page.js` | `STATS`, activity labels | candidate home | Aggregation API |
| `pages/applications.js` | `STATS`, tabs | candidate applications | API |
| `pages/saved-jobs.js` | `TABS`, `CATEGORY`, stats | saved jobs | API |
| `dashboard/billing/page.js` | `PLAN_FEATURES`, plan price, card, renewal | billing | `Plan`, `Payment`, Stripe |
| `recruiter/page.js` | `STATS` | recruiter home | API |
| `recruiter/applications/page.js` | `STATS` | recruiter applications | API |
| `admin/page.js` | `STATS` | admin home | API |
| `admin/users/page.js` | `METRICS`, role options | admin users | API |
| `admin/jobs/page.js` | `ROWS`, `INSIGHTS` | admin jobs | API |
| `admin/payments/page.js` | `STATS` | admin payments | API |
| three `settings/page.js` + `recruiter/settings` | `PROFILE` | account settings | `User` document |
| three layouts | `NAV`, `IDENTITY` | app shell | Session + role |
| `companies/page.js` | `COMPANY_BLURBS` | companies | `Company.description` |
| `_components/jobs.js` | `JOBS` (6 identical cards) | landing | `GET /api/jobs?featured` |
| `_components/pricing.js` | `PLANS` (3) | landing/pricing | `GET /api/plans` |
| `checkout/page.js` | `PLANS` (4) | checkout | `GET /api/plans` |
| `checkout/success/page.js` | `PLAN_NAMES`, defaults | success | Stripe session + DB |
| `_components/checkout-button.js` | API URL fallback | checkout | rewrite `/backend` |
| `payment.controller.js` | `PLAN_CATALOG` (4) | Stripe amounts | `Plan` collection |
| `stats-showcase.js` | 50K jobs / 12K companies | landing | DB counts |
| `hero.js` | trending positions | landing | DB/curated config |
| `sign-in.js` | demo email/password defaults | sign-in | Real auth |
| `get-started/page.js` | `starter → /dashboard` special case | routing | Registration/checkout gate |
| `_components/features.js` | 6 marketing features | landing | Keep (editorial copy) |

### Plan catalogue divergence (must be reconciled)

| Source | Plans | Notes |
| --- | --- | --- |
| `pricing.js` | starter, growth, premium | premium 99 / 74 yearly |
| `checkout/page.js` | starter, growth, pro, premium | premium 99 / 74 |
| `payment.controller.js` | starter, growth, pro, premium | cents; premium 9900 / 89100 (yearly 891, not 74) |
| `seed.js` | starter, growth, pro, premium, enterprise | canonical; cents |

---

## 4. Missing pages and routes

- `/register` (or `/get-started` as real registration) — currently checkout.
- `/forgot-password`, `/reset-password/[token]`.
- `not-found.js` (custom 404), `error.js`, `loading.js` per data-heavy route.
- `/recruiter/jobs/[id]/edit` (real edit route instead of `?edit=`).
- `/recruiter/candidates/[id]` (candidate profile from applications).
- `/admin/users/[id]`, `/admin/companies/new`, `/admin/jobs/[id]`.
- `/dashboard/security` (or settings section) for password change.
- `/help/[slug]`, working `/contact` form.
- `/terms`, `/privacy`, `/refund-policy` (billing links need destinations).

## 5. Missing API surface

Only two endpoints exist: `POST /api/payment/create-checkout-session` and
`POST /api/payment/webhook`.

Planned Express API (all validated with Zod, auth-guarded, ownership-checked):

```
POST   /api/auth/register
GET    /api/me
PATCH  /api/me/profile
PATCH  /api/me/password
POST   /api/me/resume            DELETE /api/me/resume
POST   /api/me/avatar            DELETE /api/me/avatar

GET    /api/plans
GET    /api/companies            GET /api/companies/:slug
GET    /api/jobs                 GET /api/jobs/:slug
POST   /api/jobs                 (recruiter|admin)
PATCH  /api/jobs/:id             DELETE /api/jobs/:id
GET    /api/recruiter/jobs       GET /api/recruiter/applications
GET    /api/recruiter/stats
PATCH  /api/applications/:id     (recruiter status / candidate withdraw)
POST   /api/jobs/:id/apply
GET    /api/me/saved-jobs        POST /api/me/saved-jobs/:jobId
DELETE /api/me/saved-jobs/:jobId
GET    /api/me/applications
GET    /api/me/billing
GET    /api/me/activity
GET    /api/admin/stats
GET    /api/admin/users          PATCH /api/admin/users/:id
DELETE /api/admin/users/:id
POST   /api/admin/companies      DELETE /api/admin/companies/:id
GET    /api/admin/jobs           DELETE /api/admin/jobs/:id
GET    /api/admin/payments
GET    /api/admin/export/:type
POST   /api/contact
GET    /api/faqs                 (help center)
```

---

## 6. Backend and security findings

| Priority | Finding | Impact | Fix |
| --- | --- | --- | --- |
| P0 | All dashboard routes are public | Anyone can read recruiter/admin data | `proxy.js` redirects + server-side `requireUser` in layouts/pages |
| P0 | Checkout endpoint unauthenticated; email comes from client | Anyone can create sessions; payment not tied to user | Decode Auth.js JWT, load user, ignore client email/price |
| P0 | Success page trusts `plan`, `amount`, `session_id` query params | Fabricated "payment successful" UI | Retrieve Stripe session, verify `payment_status` + user, read `Payment` from DB |
| P0 | Webhook only logs; no idempotent persistence | No subscription state, double-processing risk | Upsert `Payment` by unique `stripeSessionId`, update `User.planId` |
| P1 | No custom 404 | Broken links land on framework default | `not-found.js` |
| P1 | No API validation layer | Malformed data reaches Mongo | Zod schemas per endpoint |
| P1 | CORS allows only GET/POST/headers Content-Type,Authorization | PATCH/DELETE blocked if called cross-origin | Extend methods/headers; prefer same-origin `/backend` rewrite |
| P1 | No rate limiting on auth/payment | Brute force / abuse | `express-rate-limit` on auth + checkout |
| P1 | User status (`suspended`) not enforced | Suspended users can still act | Check in `requireAuth` and sign-in |
| P2 | No ownership predicates defined yet | Recruiter/job/application leaks | `postedById`/`userId` scoping in every query |
| P2 | No upload validation | Arbitrary file types into storage | MIME + size limits, unique names |

---

## 7. UX state coverage

| State | Present today | Needed |
| --- | --- | --- |
| Loading | Checkout button only | Route-level `loading.js`, table/card skeletons |
| Empty | Browse jobs, archived applications | Every list/table |
| Error | Checkout error banner | Route `error.js`, inline form/server errors |
| Success | None (checkout redirects) | Toasts/inline confirmations for all mutations |
| Confirm delete | None | Shared confirm dialog for every delete |
| Pagination | Decorative | Real server pagination on every list |
| 404 | Framework default | Custom branded 404 |
| Responsive | Marketing + most dashboards | Audit tables/forms at 375/768/1280; fix overflow |

---

## 8. Existing foundation (already approved and built)

- `hireloop-backend/config/db.js` — cached Mongoose connection.
- Models: `Plan`, `Company`, `User`, `Job`, `SavedJob`, `Application`, `Payment`, `Activity`, enums.
- `hireloop-backend/scripts/seed.js` + `seed-check.js` — 5 plans, 15 companies, 15 jobs, 15 users, 5 saved jobs, 10 applications, 10 payments, 12 activities.
- Root and backend `.env.example`; shared `AUTH_SECRET` generated.
- No seed run yet: Atlas URI not supplied. Local `mongod` is blocked by Windows Application Control.

**Blocker:** add the Atlas `mongodb+srv://…/hireloop` URI to `hireloop-backend/.env` and root `.env.local`, then run `npm run seed && npm run seed:check`.

---

## 9. Build plan (page by page)

| Phase | Scope | Acceptance test |
| --- | --- | --- |
| 0 | Atlas URI, seed/verify, lint baseline, custom 404/error/loading | Seed counts match; unknown URL shows branded 404 |
| 1 | Auth.js: register, sign-in, Google, logout, navbar session state, `proxy.js`, `requireUser`/`requireRole` | Register → sign in → refresh persists → logout; dashboards redirect anonymously; role mismatch blocked |
| 2 | Public data: plans, jobs list/search/filter/sort/pagination, companies, landing modules | Search/filter/sort/pagination against Mongo; links carry params; counts live |
| 3 | Job details, save/unsave, apply flow, duplicate-application guard | Save persists per user; apply creates application; second apply blocked |
| 4 | Candidate dashboard, activity, saved jobs, applications (withdraw/archive) | Stats match DB; remove saved job confirm; withdraw application |
| 5 | Settings: profile, skills, password, avatar/resume upload | Invalid email/size rejected; persisted after refresh; password change forces re-login |
| 6 | Recruiter dashboard/jobs CRUD/applications, candidate profile | Create/edit/delete own jobs only; status updates; confirm before delete |
| 7 | Admin users/companies/jobs/payments, suspend/activate, exports | Non-admin blocked; suspend blocks login; counts live; CSVs download |
| 8 | Stripe end-to-end in test mode | Checkout requires auth; webhook persists; success verifies; repeat webhook idempotent; plan reflected in billing |
| 9 | Content pages (help/contact/salary/career/newsroom/brand) per approved scope | No placeholder pages; contact submission stored; FAQ search works |
| 10 | Hardening: validation, rate limits, ownership tests, responsive fixes, lint + build, deployment docs | `npm run lint` clean; `npm run build` passes; manual role matrix passes |

Each phase ends with: checklist update, changed-file list, and exact test steps.

---

## 10. Decisions needed before Phase 1

1. **Content pages** — build real Help/Contact/Salary/Career/Newsroom/Brand pages, or remove them from navigation? Recommendation: keep and make them real (Contact → DB, Help → seeded FAQs, Salary → aggregates, editorial pages static content).
2. **Uploads** — local Express `uploads/` in dev with production note, or require S3/Cloudinary credentials now? Recommendation: local disk now, storage adapter later.
3. **Google OAuth** — provide Client ID/Secret, or ship email/password fully and add Google when credentials exist? Recommendation: code both; test Google only when keys are present.
4. **LinkedIn button** — remove (Auth.js has no built-in provider) or implement custom OAuth? Recommendation: remove to avoid a dead control.
5. **Password reset email** — SMTP/provider credentials, or dev-mode Ethereal test inbox? Recommendation: nodemailer + Ethereal in dev, real SMTP via env in production.
6. **Atlas URI** — required to test anything end to end.
