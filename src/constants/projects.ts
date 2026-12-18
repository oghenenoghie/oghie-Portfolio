// Placeholder used for case-study fields where no verified detail exists yet.
// Update these directly once the real information is documented - never replace
// with invented specifics.
export const NOT_DOCUMENTED = 'Not documented yet - see the project source for the current implementation.';

export interface CaseStudy {
  overview: string;
  problem: string;
  solution: string;
  keyFeatures: string[];
  techStack: string[];
  architecture: string;
  database: string;
  api: string;
  authAndAuthorization: string;
  security: string;
  challenges: string;
  whatILearned: string;
  futureImprovements: string;
}

export interface Project {
  id: number;
  slug: string;
  title: string;
  type: string;
  /** Short, engineering-focused one-sentence description used on the card. */
  description: string;
  image: string;
  tags: string[];
  /** Omit when the source lives in a private repo with no public link. */
  source?: string;
  visit?: string;
  featured?: boolean;
  caseStudy: CaseStudy;
}

export const projects: Project[] = [
  {
    id: 0,
    slug: 'hr-payroll',
    title: 'Plutus - Multi-Country Accounting, Payroll & HR Platform',
    type: 'Business Platform / Compliance Engine (Completed)',
    description:
      'A compliance-native accounting, payroll and HR platform sold in Cloud and Desktop editions: a FastAPI backend with a country-neutral, effective-dated rules engine, payroll in six countries, double-entry books and analytics.',
    image: '/images/projects/hr-payroll.webp',
    tags: ['Python', 'FastAPI', 'PostgreSQL', 'SQLAlchemy', 'Next.js', 'Row-Level Security', 'Desktop app'],
    source: 'https://github.com/oghenenoghie/plutus-hr-system',
    visit: 'https://www.plutusbiztech.com',
    featured: true,
    caseStudy: {
      overview:
        'Plutus is the product of Plutus Technologies: accounting, payroll and HR for Nigeria and the wider region, built on the Nigeria Tax Act framework effective 1 January 2026. It ships in two editions - Cloud (a web app) and Desktop (Windows, macOS and Linux installers that run the same code on an embedded Postgres) - and covers double-entry books with VAT, WHT, CIT and the development levy, payroll, HR, inventory and analytics. Payroll runs in six countries: Nigeria, The Gambia, Rwanda, Kenya, Ghana and Côte d’Ivoire.',
      problem:
        'Nigeria rewrote its tax code in 2026, and employers still running payroll and books on spreadsheets or tools built for the old rules faced higher stakes: new PAYE bands, mandatory Tax IDs and tighter cross-checking. Expanding beyond one country multiplies the problem, because every jurisdiction has its own bands, contributions and levies, and a wrong figure quietly produces a wrong payslip.',
      solution:
        'A rules layer over a common payroll and accounting core. Each country is a typed, effective-dated rule set with an approval record and a cited source on every rule, so a law change is a new rule version rather than a code change. The country-neutral engine reproduces Nigeria to the kobo, and where a figure is conflicting or unknown the platform fails closed: the organisation enters it under Tax Settings, and payroll is refused until it has.',
      keyFeatures: [
        'Country-neutral payroll engine with Nigeria parity proven to the kobo, plus approved rule sets for The Gambia, Rwanda, Kenya, Ghana and Côte d’Ivoire',
        'Tax Settings: each organisation enters its own figures, effective-dated, append-only and audited',
        'Double-entry accounting with VAT, WHT, CIT and the development levy, maker-checker manual journals, accounting periods and year-end close',
        'Bank statement import, split matching and payroll payment reconciliation',
        'Analytics & Insights across nine sections, with drill-down to source records and CSV, XLSX and PDF export',
        'Inventory and stock control, expense claims with per-category policy limits, and an employee self-service area',
        'Desktop edition with installers for Windows, macOS and Linux, plus a public marketing and documentation site',
      ],
      techStack: [
        'Python 3.12',
        'FastAPI',
        'Pydantic 2',
        'SQLAlchemy 2 + Alembic',
        'PostgreSQL',
        'pytest, Ruff, mypy',
        'Next.js 16 (App Router)',
        'Tailwind CSS v4',
        'Playwright',
        'Railway',
        'GitHub Actions CI',
      ],
      architecture:
        'Separate repositories for the FastAPI backend, the Next.js Cloud frontend, the Desktop backend and frontend, and the marketing site. The Desktop backend runs the same code and migrations as the Cloud backend, plus a desktop entry point that migrates an embedded Postgres and serves as an ordinary role under row-level security. The country engine lives in its own package of the backend: typed rule sets, the pure payroll calculation, postings and indirect-tax logic, reached only through a registry.',
      database:
        'PostgreSQL through SQLAlchemy 2, with 112 Alembic migrations. Money is held in integer minor units and formatted per currency, including currencies with no minor unit (RWF, XOF). Tenant isolation uses row-level security keyed on per-request session settings.',
      api:
        'A versioned REST API under /api/v1. Analytics endpoints share one validated filter set across sections, and every figure is computed on the server; the frontend only formats and draws it.',
      authAndAuthorization:
        'Self-issued JWT access and refresh token pairs, argon2 password hashing and TOTP MFA. Permissions are role-based with department scope, and analytics alone adds ten permissions with documented role defaults.',
      security:
        'Unapproved country figures fail closed instead of defaulting. Analytics responses are private and uncached, and every export is audited. The suite has 150 test modules, including golden tests that hold the engine to Nigeria payroll results, run in CI with Ruff and mypy.',
      challenges:
        'Generalising a Nigeria-specific payroll calculation into a country-neutral engine without moving a single naira: the old path stayed live while the new one was held to parity with it. The other five countries run on rules approved by Plutus Technologies from drafted sources without a local tax adviser review, so conflicting figures are surfaced to the organisation rather than guessed.',
      whatILearned:
        'How to build a compliance product so that a missing or disputed figure stops the calculation instead of producing a plausible wrong answer, and how to keep one calculation core honest across several jurisdictions.',
      futureImprovements:
        'Opening the Cloud edition beyond testing (it is deployed and completed, with access by request through the Plutus website) and approved VAT, withholding-tax and corporate-tax rates for the five non-Nigerian countries, which still fail closed.',
    },
  },
  {
    id: 14,
    slug: 'ifs-lms',
    title: 'IFS LMS - Enterprise Learning Management System',
    type: 'Client Application - Enterprise LMS (Delivered)',
    description:
      'A delivered learning management system for the Institute for Fiscal Studies Nigeria: a Laravel REST API and a Next.js frontend covering courses, trainers, trainees, schedules, attendance and assessments, with multi-tenancy and five roles.',
    image: '/images/projects/ifs-lms.webp',
    tags: ['Laravel', 'PHP', 'MySQL', 'Next.js', 'Multi-tenancy', 'GitHub Actions'],
    source: 'https://github.com/oghenenoghie/folad_lms',
    featured: true,
    caseStudy: {
      overview:
        'IFS LMS is the learning management system I delivered for the Institute for Fiscal Studies Nigeria. A Laravel REST API serves a Next.js App Router frontend, and together they run courses, trainers, trainees, schedules, attendance, assessments and training records.',
      problem:
        'A training institute needs one system of record for who is teaching what, who attended and how they were assessed, with every school or unit seeing only its own data.',
      solution:
        'A Laravel 13 REST API with role-based permissions and tenant scoping, consumed by a Next.js frontend, with deployment automated from GitHub.',
      keyFeatures: [
        'Course, trainer and trainee management with schedules and attendance',
        'Assessments and training records',
        'Five roles managed through spatie/laravel-permission',
        'Multi-tenancy through an Eloquent global scope and a BelongsToSchool trait',
      ],
      techStack: ['Laravel 13 REST API', 'PHP', 'MySQL', 'Next.js (App Router)', 'spatie/laravel-permission', 'GitHub Actions', 'Vercel', 'cPanel/SSH'],
      architecture:
        'A Laravel REST API on cPanel hosting and a separate Next.js frontend on Vercel. GitHub Actions deploys the API to cPanel over SSH.',
      database: 'MySQL, with tenant isolation applied in the application layer through an Eloquent global scope.',
      api: NOT_DOCUMENTED,
      authAndAuthorization: 'Five roles managed with spatie/laravel-permission, with every query scoped to the current school by the BelongsToSchool trait.',
      security: NOT_DOCUMENTED,
      challenges: NOT_DOCUMENTED,
      whatILearned: NOT_DOCUMENTED,
      futureImprovements: NOT_DOCUMENTED,
    },
  },
  {
    id: 15,
    slug: 'ifsng-training-platform',
    title: 'IFSNG Training Platform - Course Booking & Email Worker',
    type: 'Client Website - Training Booking Platform',
    description:
      'The public training site for the Institute for Fiscal Studies Nigeria: guest course booking against live cohort capacity, staff payment verification, and a separate email worker that drains a Postgres outbox through Brevo.',
    image: '/images/projects/ifsng-training.webp',
    tags: ['Python', 'FastAPI', 'Next.js', 'Neon PostgreSQL', 'Railway', 'Brevo'],
    caseStudy: {
      overview:
        'The IFSNG training platform lets visitors browse published programmes and cohorts and book places as guests, while staff verify payment and run attendance and certificate operations from an admin area. A Next.js frontend on Vercel talks to a FastAPI training API, and a second FastAPI service sends the email.',
      problem:
        'A training institute taking bookings by hand loses track of capacity, payment status and confirmations. The booking flow also had to match how the institute actually collects fees: by bank transfer and manual verification, not an online checkout.',
      solution:
        'A booking lifecycle that validates availability and capacity, stores the booking and delegate records, and queues a confirmation email before any human is involved. Staff then verify payment evidence and mark the booking paid, and attendance and certificates follow.',
      keyFeatures: [
        'Guest booking against published programmes and cohorts, with capacity and availability checks',
        'Confirmation emails carrying the booking reference, fee and payment instructions',
        'Staff payment verification and attendance and certificate operations in an admin area',
        'An email outbox worker that retries failed deliveries',
      ],
      techStack: ['Python', 'FastAPI', 'Neon PostgreSQL', 'Brevo (transactional email)', 'Next.js', 'Railway', 'Vercel', 'Docker'],
      architecture:
        'Two independent Railway services deployed from main - the training API and the email worker, each with its own Dockerfile and health check - plus a separate Next.js frontend on Vercel. The browser never connects to the database directly.',
      database:
        'Neon PostgreSQL with numbered SQL migrations. The email queue is a database outbox table that the worker drains, so a booking is never lost when the mail provider is down. A migration removed an obsolete gateway-backed booking path and constrains payments to manual verification.',
      api: 'A FastAPI training API with a health endpoint, called by the frontend; admin and mailer calls are protected by separate tokens.',
      authAndAuthorization: 'Admin and mailer access use separate secret tokens held in server-side environment variables.',
      security:
        'Secrets live only in Railway and Vercel server-side variables, and populated environment files are never committed. The browser has no direct database access.',
      challenges: NOT_DOCUMENTED,
      whatILearned: NOT_DOCUMENTED,
      futureImprovements: NOT_DOCUMENTED,
    },
  },
  {
    id: 8,
    slug: 'business-systems-platform',
    title: 'Business Systems Platform - Shared Core, Four Products',
    type: 'Platform Architecture / Monorepo',
    description:
      'A multi-tenant monorepo where one shared core - tenancy, RBAC and Row-Level Security, a double-entry ledger and a statutory rules engine - backs four products: payroll, a cooperative society, hotel management and school timetabling.',
    image: '/images/projects/business-systems.webp',
    tags: ['TypeScript', 'PostgreSQL', 'Row-Level Security', 'Next.js', 'Vitest', 'pnpm monorepo'],
    source: 'https://github.com/oghenenoghie/business-repo',
    caseStudy: {
      overview:
        'A multi-tenant business systems platform built as a pnpm monorepo. Three shared packages - core (tenancy, RBAC, Postgres Row-Level Security, audit log), a double-entry ledger, and an effective-dated statutory rules engine - underpin four vertical products: Wagebook (payroll), Ajo (cooperative society savings, loans and dividends), Portier (hotel property management) and Termly (school timetabling, CBT exams and fees).',
      problem:
        'Payroll, cooperative, hotel and school software all need the same hard foundations: tenant isolation, correct money handling and an auditable ledger. Built as four separate repos, that means four copies of the money code - fix a rounding bug in one and it survives in the other three.',
      solution:
        'Shared code, separate products. The apps are independent at runtime and share nothing but the packages, with one Postgres server and one database per app - if the hotel crashes, payroll keeps running. Each product proves its hardest business rule at the database level, not only in application code.',
      keyFeatures: [
        "Core package: tenancy, RBAC, Postgres Row-Level Security and an audit log, with tests proving one organisation cannot read another's rows",
        'Double-entry ledger: integer minor-unit money, append-only entries, and balanced-or-abort postings enforced by a deferred Postgres constraint trigger',
        'Statutory rules engine: a pure (snapshot, rule set) -> payslip function, golden-tested against the Nigeria Tax Act 2025 PAYE bands with cited sources',
        'Payroll (Wagebook): Next.js UI with employees, draft -> calculated -> posted payroll runs and payslip PDFs, deployed against Neon Postgres',
        'Cooperative (Ajo): member roster and statements, contribution posting runs, and a loans engine with eligibility, guarantors, amortization and arrears ageing',
        'Hotel (Portier) and school (Termly) database layers, where double-booking and timetable clashes are made impossible by Postgres constraints',
      ],
      techStack: ['TypeScript', 'Node.js', 'PostgreSQL (node-postgres)', 'Next.js', 'Tailwind CSS', 'Vitest', 'fast-check (property-based testing)', 'pnpm workspaces', 'Docker Compose', 'GitHub Actions CI'],
      architecture:
        'packages/core, packages/ledger and packages/rules are consumed by four apps (payroll, coop, hotel, school). The apps share nothing at runtime but these packages, and each has its own database on one Postgres server. Realtime, webhook-delivery and analytics packages are planned.',
      database:
        'PostgreSQL with Row-Level Security on tenant tables and a scoped app_user role. Constraints carry the business rules: a btree_gist exclusion constraint makes selling the same hotel room twice impossible, and unique constraints on timetable slots block teacher, room and class clashes.',
      api: NOT_DOCUMENTED,
      authAndAuthorization:
        'Tenancy and role-based access control live in the shared core package, with Postgres Row-Level Security as the enforcement layer. The payroll and coop UIs currently sign in through demo personas.',
      security:
        'Money is a bigint in minor units, with the currency exponent looked up per currency (1 KWD = 1000 fils), so no figure is off by a factor of ten. Every journal entry must balance - checked in the application and again by a deferred Postgres trigger - and the ledger is append-only, enforced by database rules.',
      challenges:
        'Proving correctness under concurrency in the database itself: 50 concurrent bookings fired at one hotel room, exactly one succeeds; 50 concurrent attempts to double-book one teacher in one period, exactly one succeeds - with no application-layer lock. Under 100 rounds of randomized balanced postings, the trial balance sums to exactly zero.',
      whatILearned: NOT_DOCUMENTED,
      futureImprovements:
        'Application code for the hotel and school products, plus the planned realtime (presence, optimistic sync), webhook-delivery and analytics packages - all listed as planned in the project README.',
    },
  },
  {
    id: 1,
    slug: 'school-management-system',
    title: 'School Management System',
    type: 'Full-Stack Application',
    description:
      'A full-featured web application for streamlining school operations - student management, exam processing, result generation and fee tracking.',
    image: '/images/projects/school-ms.webp',
    tags: ['Next.js', 'TypeScript', 'Full-Stack'],
    source: 'https://github.com/oghenenoghie/school-ms',
    caseStudy: {
      overview:
        'A full-featured web application for streamlining school operations - student management, exam processing, result generation, fee tracking, and communication between administrators, teachers, parents, and students.',
      problem:
        'Schools often manage student records, exams, results and fees across disconnected spreadsheets and paper processes, making it hard for administrators, teachers and parents to stay in sync.',
      solution:
        'A centralized Next.js application bringing student management, exam processing, result generation, fee tracking and communication into one system.',
      keyFeatures: [
        'Student record management',
        'Exam processing and result generation',
        'Fee tracking',
        'Communication between administrators, teachers, parents and students',
      ],
      techStack: ['Next.js', 'TypeScript'],
      architecture: NOT_DOCUMENTED,
      database: NOT_DOCUMENTED,
      api: NOT_DOCUMENTED,
      authAndAuthorization: NOT_DOCUMENTED,
      security: NOT_DOCUMENTED,
      challenges: NOT_DOCUMENTED,
      whatILearned: NOT_DOCUMENTED,
      futureImprovements: NOT_DOCUMENTED,
    },
  },
  {
    id: 2,
    slug: 'ecommerce-platform',
    title: 'eCommerce Platform',
    type: 'REST API / Backend',
    description:
      'A Django REST Framework backend powering a headless eCommerce storefront - product catalog, cart/checkout, orders and payments behind a JWT-secured API.',
    image: '/images/projects/ecommerce.webp',
    tags: ['Python', 'Django REST Framework', 'PostgreSQL', 'JWT', 'REST API'],
    source: 'https://github.com/oghenenoghie/oghie-store',
    visit: 'https://oghie-store.vercel.app',
    caseStudy: {
      overview:
        'A Django REST Framework backend powering a headless ecommerce storefront: product catalog, cart/checkout, orders, payments, and CMS-driven content sections, consumed by a separate Next.js frontend.',
      problem:
        'A storefront needs a backend that can serve product data, handle cart/checkout state, and process orders and payments securely, independent of whichever frontend consumes it.',
      solution:
        'A Django REST Framework API with JWT authentication, a PostgreSQL database, and Cloudinary for media, exposing a documented set of REST endpoints consumed by a decoupled Next.js frontend.',
      keyFeatures: [
        'Product catalog with search, category/price/stock filtering and sorting',
        'JWT-based authentication with token refresh',
        'Cart and checkout flow with order tracking',
        'Wishlist and product reviews',
        'CMS-driven content sections served through the API',
        'Payments integration',
      ],
      techStack: ['Python', 'Django', 'Django REST Framework', 'PostgreSQL', 'JWT', 'Cloudinary'],
      architecture:
        'Next.js frontend -> JWT-authenticated Django REST Framework API -> PostgreSQL, with a separate payments provider and CMS content sections served through the same API.',
      database: 'PostgreSQL in production, falling back to local SQLite only for local development.',
      api: "A Django REST Framework API exposing product, cart, order, payment and CMS endpoints, documented in the repo's docs/API.md.",
      authAndAuthorization:
        "JWT authentication (obtain/refresh) via a dedicated token endpoint, with a current-user endpoint for the authenticated session.",
      security:
        'Debug mode defaults to off unless explicitly enabled, and the app requires a real PostgreSQL connection string in production since the deployment filesystem is read-only outside temp storage.',
      challenges:
        "Keeping cart/checkout logic correct and testable while running the same codebase against a read-only production filesystem that can't fall back to SQLite.",
      whatILearned:
        "Documented directly in the project's own README as concrete next steps identified while building it - see Future Improvements.",
      futureImprovements:
        'Auto-generated OpenAPI docs (drf-spectacular) instead of a hand-maintained endpoint table, rate limiting on the auth token endpoint to guard against brute-force attempts, and moving cart/checkout logic into a dedicated service layer for easier testing - all noted directly in the project README.',
    },
  },
  {
    id: 7,
    slug: 'geca-advisory',
    title: 'GECA Advisory',
    type: 'Client Website - Corporate Advisory & Training Platform',
    description:
      'A corporate website for a strategic growth, financial advisory and training firm, with a course catalog and training calendar, a services showcase, an online careers/application flow, and a Supabase-backed admin dashboard for managing leads and content.',
    image: '/images/projects/geca-advisory.webp',
    tags: ['Next.js', 'TypeScript', 'Supabase', 'Sanity CMS', 'Resend'],
    visit: 'https://www.gecaadvisory.com/',
    caseStudy: {
      overview:
        'A corporate website for GECA Advisory, a strategic growth and financial advisory firm, covering its course catalog and training calendar, services (including private-equity advisory sub-services), team, insights/publications and careers, backed by an authenticated admin dashboard for managing leads and content.',
      problem:
        'A consulting and training firm needs a professional web presence that showcases its course calendar and services, captures leads through contact, course-enquiry and job-application forms, and lets non-technical staff keep course/service/team content current without a code deploy.',
      solution:
        'A Next.js site with its course, service and team content managed in Sanity CMS, public forms that write to Supabase and trigger email notifications via Resend, and a Supabase Auth-gated admin dashboard for reviewing submitted leads and applications.',
      keyFeatures: [
        'Course catalog with a rolling training calendar (multiple upcoming cohort dates per course)',
        'Services showcase, including private-equity advisory sub-services',
        'Careers page with a real file-upload job application form (resume stored in Supabase Storage)',
        'Course-enquiry and contact forms that write to Supabase and email the team via Resend',
        'Admin dashboard (Supabase Auth) for reviewing leads, contact submissions and job applications',
        'Course, service and team content managed in Sanity CMS instead of hardcoded data',
      ],
      techStack: ['Next.js (App Router)', 'TypeScript', 'Supabase (Auth, Storage, Postgres + RLS)', 'Sanity CMS', 'Resend', 'Vercel'],
      architecture:
        'Next.js frontend, with course/service/team content served from Sanity CMS and forms, leads and the admin dashboard backed by Supabase (Postgres with Row-Level Security, Auth, Storage); transactional email goes out through Resend.',
      database:
        'PostgreSQL via Supabase with tracked SQL migrations; lead tables (contact submissions, job applications, course enquiries, subscribers) are insert-only under Row-Level Security, so the public can submit but not read them back.',
      api: 'Next.js route handlers (e.g. the course-enquiry and careers-application endpoints) write to Supabase and send email via Resend.',
      authAndAuthorization:
        'Admin dashboard access is gated by Supabase Auth (email/password), replacing an earlier shared-password/hand-rolled-JWT scheme.',
      security:
        'Lead and application data is insert-only for the public/anon role at the database level (Row-Level Security), readable only through the service-role client the admin dashboard uses.',
      challenges:
        'Migrating course, service and team content off hardcoded files into Sanity CMS without changing the public-facing data shape, and keeping transactional email (Resend) and resume uploads (Supabase Storage) working through early production build failures caused by SDKs that throw synchronously when credentials are missing at build time.',
      whatILearned: NOT_DOCUMENTED,
      futureImprovements: NOT_DOCUMENTED,
    },
  },
  {
    id: 9,
    slug: 'shipcove-trading-drydock',
    title: 'Shipcove Trading - Marine Engine & Parts Platform (Drydock)',
    type: 'Client Website - B2B Trading Platform',
    description:
      'A live B2B trading platform for marine diesel engines and spare parts, built around interactive exploded-diagram part discovery, typo-tolerant OEM part-number search and an admin console for stock, drawings and enquiries.',
    image: '/images/projects/shipcove-drydock.webp',
    tags: ['Next.js', 'TypeScript', 'Supabase', 'PostgreSQL', 'Row-Level Security', 'Cloudinary', 'Resend'],
    source: 'https://github.com/oghenenoghie/marine-engine-sale-',
    visit: 'https://www.shipcovetrading.com',
    caseStudy: {
      overview:
        'Drydock is the platform behind Shipcove Trading: a headless, image-first marketplace for buying and selling complete marine diesel engines, spare parts and associated equipment across brands such as Wartsila, MAN, MaK, Deutz and Caterpillar, with rental enquiry pages for vessels and marine equipment.',
      problem:
        'Marine-parts traders sell near-identical inventory from similar warehouses, so online what separates them is findability and trust. Engineers and procurement teams search by OEM part number and engine model, not by prose, and used parts only sell when their condition is shown honestly.',
      solution:
        'Three product bets: drawing-driven discovery (tap a callout on an exploded engine diagram and land on the in-stock part), condition transparency through multi-angle photography and wear notes, and part-number-first search with model and category facets.',
      keyFeatures: [
        'Interactive exploded diagrams whose hotspots, stored as normalized (x, y) coordinates, link straight to live stock items',
        'Admin hotspot editor: load a drawing, click to drop a marker, link it to a stock item, save',
        'Typo-tolerant OEM part-number search backed by a pg_trgm GIN index, with model and category facets',
        'Request-for-quote and "sell your equipment to us" flows, with photos uploaded directly from the browser to Supabase Storage',
        'Admin console for stock, drawings, brands, categories, enquiries and the homepage hero slides',
        'Rental pages for vessels and marine equipment, each with its own enquiry form',
      ],
      techStack: ['Next.js 14 (App Router)', 'TypeScript (strict)', 'Tailwind CSS', 'shadcn/ui (Radix)', 'Framer Motion', 'Supabase (Postgres, Auth, Storage)', 'Cloudinary', 'Resend', 'Vitest', 'Vercel', 'GitHub Actions CI'],
      architecture:
        'A Server-Component-first Next.js app. Public pages query Supabase through a data layer that falls back to seed fixtures when the database is unreachable, so the site degrades instead of returning errors. Admin writes go through server actions that verify the admin role before using the service-role client, and Cloudinary serves diagram images through a custom next/image loader.',
      database:
        'PostgreSQL via Supabase. The taxonomy (brand -> engine model -> drawing -> hotspot -> stock item) is the backbone; per-category attributes live in a jsonb specs column, and OEM numbers are stored as a text[] with a pg_trgm GIN index for fuzzy search.',
      api: 'Next.js route handlers for enquiries, upload signing and cache revalidation. Enquiries are saved to the database first, then the team is notified by email through Resend.',
      authAndAuthorization:
        'Supabase Auth for the admin console. Server actions call requireAdmin() to check the admin role in the user\'s app metadata before any write, and the service-role client is never imported into client code.',
      security:
        'Row-Level Security allows public read of listings and public insert of enquiries, but restricts every other write - and all enquiry reads - to the admin role. Storage buckets mirror this: anyone can upload sell-to-us photos, only admins can add stock photos.',
      challenges:
        'Indexing a text[] of OEM numbers for trigram search needed an immutable array-to-string wrapper in the migration, and pages that read live stock render dynamically so admin edits appear immediately instead of being baked into a static build.',
      whatILearned: NOT_DOCUMENTED,
      futureImprovements: 'Moving search to Meilisearch or Typesense as the catalogue grows - the one open item on the project roadmap.',
    },
  },
  {
    id: 10,
    slug: 'b-edge-artworks',
    title: 'B-Edge Artworks - Curated Art Marketplace',
    type: 'Client Website - Art Marketplace',
    description:
      'A live, cinematic gallery and marketplace for original paintings, sculpture and bronze: collectors browse and enquire, artists submit work to sell, and visitors explore art through thirteen movements, all run from an admin console.',
    image: '/images/projects/b-edge-artworks.webp',
    tags: ['Next.js', 'TypeScript', 'Neon PostgreSQL', 'Tailwind CSS', 'GSAP', 'Motion'],
    source: 'https://github.com/oghenenoghie/pronlart2026',
    visit: 'https://www.b-edgeartworks.com',
    caseStudy: {
      overview:
        'B-Edge Artworks is a curated marketplace that brings artists and collectors together around original works. Three surfaces share one design language: the gallery and shop, with a museum-quality detail page for every work; thirteen movement pages from Renaissance to Bronze that double as the discovery layer; and a sell flow plus a permanent archive of sold and past works.',
      problem:
        'Most art marketplaces show work as generic e-commerce cards. A gallery needs browsing that feels like walking a museum, metadata a collector can trust, and a back office the owner can run without a developer.',
      solution:
        'An atmosphere-first Next.js site where the artwork is the hero and every work carries the same "museum label" (artist, title, year, medium, dimensions, price or price on request), backed by Neon Postgres and an admin console for the whole catalogue.',
      keyFeatures: [
        'Gallery and artwork detail pages built on a consistent museum-label pattern',
        'Thirteen movement ("art class") pages curating work by period and idea',
        'Artist profiles, a sell flow for artists to submit work, and a permanent archive of sold works',
        'Enquiry and contact forms saved to the database',
        'Admin console for artworks (with inline status editing), artists, movements, mediums, enquiries, submissions and site settings',
        'Layered, restrained motion (Lenis smooth scrolling, Motion, GSAP) that respects prefers-reduced-motion',
      ],
      techStack: ['Next.js 14 (App Router)', 'TypeScript (strict)', 'Tailwind CSS', 'Lenis', 'Motion', 'GSAP', 'Neon PostgreSQL (serverless driver)', 'Neon Auth', 'Vercel', 'GitHub Actions CI'],
      architecture:
        "A server-rendered Next.js App Router app that talks to Neon over its serverless HTTP driver. Artwork images are stored in Postgres itself and served through an image route and next/image's optimizer, so the site needs no separate object-storage service.",
      database:
        'Neon serverless Postgres is the system of record for the catalogue, enquiries and sell submissions, and hi-res artwork images live in an images table as raw bytes. Prices are integer minor units with a per-currency exponent (KWD = 3, JPY = 0), and a work without a fixed price shows "Price on request".',
      api: 'Next.js route handlers for contact, enquiries, sell submissions, media upload and image delivery.',
      authAndAuthorization:
        'Admin routes are protected by Neon Auth (managed Better Auth). requireAdmin() redirects anyone without the admin role back to the sign-in page.',
      security:
        'Admin actions run server-side behind requireAdmin(), and database and auth modules are marked server-only so they cannot be bundled into client code.',
      challenges:
        "Running Neon Auth on Next.js 14 when its SDK requires Next.js 16 - solved by calling the auth service directly over its REST API - and keeping images in Postgres so the whole site runs on a single managed service.",
      whatILearned: NOT_DOCUMENTED,
      futureImprovements:
        'Online checkout behind a single payment-provider interface (Stripe internationally, Paystack/Flutterwave in Nigeria, Tap/MyFatoorah in the Gulf) and email notifications through Resend - both planned in the project brief but not yet wired.',
    },
  },
  {
    id: 16,
    slug: 'aqvessa-corporate-site',
    title: 'AQVESSA - Corporate Website & Design System',
    type: 'Company Website - Technology Holding',
    description:
      'The corporate site for AQVESSA LIMITED, a Nigerian technology company: a hairline-and-token design system, a strict Content Security Policy, and automated checks on the site copy itself.',
    image: '/images/projects/aqvessa.webp',
    tags: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Vitest', 'Design system'],
    source: 'https://github.com/oghenenoghie/aqvessa',
    visit: 'https://www.aqvessa.org',
    caseStudy: {
      overview:
        'The public site for AQVESSA LIMITED, a Nigerian-incorporated company working in software engineering, technology services, digital services, commerce and research. It presents the company, its business areas and its products, including Plutus (shown as completed) and the Intelligent CBT platform (under development).',
      problem:
        'A young technology company needs a site that reads as credible without leaning on claims it cannot show, and that stays consistent as pages and products are added.',
      solution:
        'A Next.js site governed by a written brand document: lines and hairlines instead of shadows, a small set of radii, palette tokens, fixed short motion durations, and no bouncing, looping or parallax. Copy is held to the same discipline and checked by tests.',
      keyFeatures: [
        'Company, business-area and product pages, with project stages shown honestly (for example, Plutus completed and Intelligent CBT under development)',
        'A brand and design-system document that is the source of truth for tokens, radii and motion',
        'A Content Security Policy that only allows scripts, images and fonts from the site itself',
        'Vitest checks on the site copy that reject exclamation marks, emoji, superlatives and American spellings',
      ],
      techStack: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS v4', 'shadcn/ui registry', 'Vitest'],
      architecture:
        'A single Next.js app under web/corporate-site in the repository, driven by structured content files, with the brand rules kept alongside the code.',
      database: 'No database; the site is content-driven.',
      api: NOT_DOCUMENTED,
      authAndAuthorization: 'Not applicable - a public marketing site.',
      security:
        'The Content Security Policy blocks remote scripts, images and fonts, so any component that needs them must be served from the site or the policy changed deliberately.',
      challenges:
        'Keeping the copy and visuals within the brand rules mechanically rather than by review alone, by testing the content files for banned patterns.',
      whatILearned: NOT_DOCUMENTED,
      futureImprovements: NOT_DOCUMENTED,
    },
  },
  {
    id: 3,
    slug: 'training-lms',
    title: 'Training & Learning Management System',
    type: 'Full-Stack Application',
    description:
      'A centralized platform for managing courses, trainers, trainees, schedules, attendance, assessments, and training records.',
    image: '/images/projects/training-lms.webp',
    tags: ['Laravel', 'PHP', 'MySQL'],
    source: 'https://github.com/oghenenoghie/Training-Learning-Management-System-',
    caseStudy: {
      overview:
        'A centralized Laravel platform for managing courses, trainers, trainees, schedules, attendance, assessments, and training records.',
      problem:
        'Training providers often juggle trainer schedules, trainee rosters, attendance and assessments across spreadsheets and disconnected tools, making records hard to keep accurate and up to date.',
      solution:
        'A centralized Laravel application that brings courses, trainers, trainees, schedules, attendance and assessments into one system of record.',
      keyFeatures: ['Course and trainer management', 'Trainee scheduling and attendance tracking', 'Assessment and training-record management'],
      techStack: ['Laravel', 'PHP', 'MySQL'],
      architecture: NOT_DOCUMENTED,
      database: NOT_DOCUMENTED,
      api: NOT_DOCUMENTED,
      authAndAuthorization: NOT_DOCUMENTED,
      security: NOT_DOCUMENTED,
      challenges: NOT_DOCUMENTED,
      whatILearned: NOT_DOCUMENTED,
      futureImprovements: NOT_DOCUMENTED,
    },
  },
  {
    id: 5,
    slug: 'anchorship-marine-marketplace',
    title: 'AnchorShip NL - Marine Engine & Parts Marketplace',
    type: 'B2B Marketplace (In Development)',
    description:
      'A B2B marketplace for marine diesel engines and spare parts across major brands (Wartsila, MAN, MaK, Deutz, Caterpillar), with part-number search and an admin console for managing stock listings.',
    image: '/images/projects/anchorship.svg',
    tags: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Drizzle ORM', 'PostgreSQL (Neon)', 'Framer Motion'],
    source: 'https://github.com/oghenenoghie/anchorshipnll_frontend',
    caseStudy: {
      overview:
        'A Next.js frontend for AnchorShip NL, a B2B marketplace for complete marine diesel engines and spare parts spanning major marine brands - Wartsila, MAN, MaK, Deutz and Caterpillar.',
      problem:
        'Marine engine and spare-parts buyers need to search a large, brand-spanning catalog by part number, SKU or OEM number and get accurate matches quickly, while sellers need a straightforward way to manage stock listings.',
      solution:
        'A catalog-driven marketplace with dedicated parts and engines browsing routes, part-number search across SKU, title, subtitle and OEM-number fields, and a single-admin CRUD console for creating, editing and deleting stock listings.',
      keyFeatures: [
        'Catalog browsing across dedicated engines and spare-parts routes',
        'Part-number search by SKU, title, subtitle and OEM number, with fuzzy matching in progress',
        'Admin CRUD console for stock listings',
        'HMAC-signed session cookies for single-admin authentication',
        'Image management via Cloudinary',
      ],
      techStack: ['Next.js 14', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Drizzle ORM', 'Neon PostgreSQL', 'Cloudinary', 'GitHub Actions CI'],
      architecture:
        'Next.js frontend -> Drizzle ORM -> Neon PostgreSQL, with Cloudinary handling product imagery and a single-admin auth layer protecting the CRUD console.',
      database: 'PostgreSQL on Neon, accessed through Drizzle ORM.',
      api: 'Next.js route handlers serve catalog, search and admin CRUD operations directly against the database via Drizzle.',
      authAndAuthorization:
        'Single-admin, credential-based login with HMAC-signed session cookies protecting the admin console.',
      security:
        "Session auth is HMAC-signed, but the project's own README notes that Row-Level Security and a planned Stack Auth integration are not yet complete - noted here rather than presented as finished.",
      challenges:
        'Building fast, typo-tolerant part-number search across SKU, title, subtitle and OEM-number fields for a catalog spanning multiple engine brands.',
      whatILearned: NOT_DOCUMENTED,
      futureImprovements:
        "Enabling fuzzy search matching, adding Row-Level Security, and completing the Stack Auth integration - all noted directly in the project's own README as in-progress work.",
    },
  },
  {
    id: 6,
    slug: 'corpus-ai-document-intelligence',
    title: 'Corpus - AI Document Intelligence',
    type: 'AI / Retrieval-Augmented Generation (Prototype)',
    description:
      'A document Q&A system that answers questions across a document library with inline, clickable citations, combining hybrid retrieval, reranking and Claude for grounded generation.',
    image: '/images/projects/corpus-ai-rag.svg',
    tags: ['Python', 'FastAPI', 'Next.js', 'PostgreSQL (pgvector)', 'Claude API', 'RAG'],
    source: 'https://github.com/oghenenoghie/corpus-ai-rag',
    caseStudy: {
      overview:
        'Corpus is a document intelligence system that lets users ask questions across a library of documents and get grounded answers with inline, clickable citations back to the source pages.',
      problem:
        'Answering questions across many documents by hand is slow, and generic LLM answers without citations are hard to trust or verify.',
      solution:
        'A retrieval-augmented generation pipeline that combines vector and keyword search, reranks the fused results, and prompts Claude to cite-or-abstain so every answer traces back to a specific source passage.',
      keyFeatures: [
        'Hybrid retrieval: vector search (HNSW cosine) fused with PostgreSQL full-text search (tsvector) via Reciprocal Rank Fusion',
        'Cross-encoder reranking (bge-reranker-base locally, or Cohere Rerank)',
        'Claude API streaming generation with a cite-or-abstain prompting strategy',
        'Multi-turn conversation history',
        'PDF viewer that jumps directly to the cited page',
      ],
      techStack: ['Next.js 15', 'TypeScript', 'Tailwind CSS', 'shadcn/ui', 'FastAPI (Python)', 'PostgreSQL + pgvector (Nile)', 'OpenAI text-embedding-3-small', 'Claude API'],
      architecture:
        'Next.js frontend -> FastAPI backend -> hybrid retrieval (pgvector + Postgres full-text search) -> cross-encoder reranker -> Claude API for cited generation.',
      database: 'PostgreSQL with the pgvector extension, hosted on Nile, storing both embeddings and full-text search indexes.',
      api: 'A FastAPI backend exposing retrieval and chat endpoints consumed by the Next.js frontend.',
      authAndAuthorization: NOT_DOCUMENTED,
      security: NOT_DOCUMENTED,
      challenges:
        'Fusing two different retrieval signals (vector similarity and keyword search) into a single ranked result set, then re-ranking that fused set before it ever reaches the generation step.',
      whatILearned:
        "How hybrid retrieval and reranking noticeably improve citation accuracy over a vector-search-only pipeline, and how to structure a prompt so the model abstains rather than answers when it can't cite a source.",
      futureImprovements:
        "The project's own roadmap notes an evaluation suite as the next step, along with testing the pipeline against real APIs and databases rather than isolated unit tests.",
    },
  },
  {
    id: 11,
    slug: 'intelligent-cbt-platform',
    title: 'Intelligent CBT Platform - AI-Assisted School Exams',
    type: 'Full-Stack / AI Application (In Development)',
    description:
      'A computer-based testing platform for schools: teachers draft exam questions with Claude from school-approved learning materials only, then review, approve, publish and grade them, under a strict per-school tenant model.',
    image: '/images/projects/intelligent-cbt.webp',
    tags: ['Python', 'FastAPI', 'Next.js', 'TypeScript', 'PostgreSQL', 'Claude API'],
    source: 'https://github.com/oghenenoghie/cbt',
    caseStudy: {
      overview:
        'An AI-powered computer-based testing platform designed for two clients on one backend: a web application for school administration, question authoring and online exams, and a Windows desktop app for secure, offline exams in school labs. The FastAPI backend and the web app are built; the desktop client is still a placeholder.',
      problem:
        'Generic AI question generators draw on general knowledge, which schools cannot trust for assessment. Exams also need a clear approval chain, a reliable timer and grading, and strict isolation between schools.',
      solution:
        'Source-grounded assessment: AI questions are drafted only from a school\'s approved learning materials, keep traceable references to the passages they came from, and stay drafts until a subject teacher approves them. Exams then move through build -> approve -> publish -> sit -> grade -> release.',
      keyFeatures: [
        'Versioned question bank: multiple-choice, true/false and reading passages with follow-on questions',
        'Exam builder with approval by an exam coordinator or school admin, freezing a snapshot at publish',
        'Exam sitting with start and resume, a server-side timer, append-only answer events and auto-grading',
        'Result release, class results, item analysis and answer scripts for staff',
        'Learning-material upload, text extraction and approval for PDF, Word and plain-text files',
        'AI question drafts from approved materials, reviewed beside their cited evidence before approval',
      ],
      techStack: ['Python', 'FastAPI', 'Pydantic', 'SQLAlchemy + Alembic', 'PostgreSQL', 'Next.js', 'TypeScript', 'Anthropic API (Claude)', 'GitHub Actions CI'],
      architecture:
        'A FastAPI backend - auth, school structure, question bank, exams, attempts, results, documents and AI modules, plus a background worker - serves a Next.js web client. An Electron desktop client for offline lab exams is planned against the same backend, and each major decision is recorded as an architecture decision record.',
      database:
        'PostgreSQL, with SQLite supported for local use. Every school-owned record carries a tenant ID, and composite foreign keys on (id, tenant_id) make the database itself keep related rows inside one school.',
      api: 'A versioned REST API under /api/v1 built with FastAPI and Pydantic. AI drafting sits behind a provider interface - Claude, a deterministic fake for tests, or off by default so nothing is spent until it is configured.',
      authAndAuthorization:
        'Users sign in with a school code, username and password. Sessions are server-side: a random token in a Secure, HttpOnly cookie, with only its SHA-256 digest stored, ending after 8 hours, an hour of inactivity, logout, or deactivation. Platform admins are a separate account type, and their actions inside a school are audited.',
      security:
        'Only the subject, topics, objective and chosen extracts of approved materials are sent to the model - never student data - and the API key lives only in the environment. Passwords are hashed with Argon2, staff passwords need at least 12 characters, and repeated failed logins trigger a temporary block.',
      challenges:
        'Grounding AI output: evidence is chosen by lexical (BM25) retrieval from the newest approved version of each document and frozen as numbered sources (S1, S2, ...), and a separate check step judges each candidate question against the sources it cites. If nothing permitted matches, the request is refused before any cost is incurred.',
      whatILearned: NOT_DOCUMENTED,
      futureImprovements:
        "PowerPoint, Excel and CSV ingestion, OCR for scanned pages, semantic (embedding) retrieval, single sign-on through OpenID Connect, and the offline Windows desktop client - all recorded as next stages in the project's architecture decision records.",
    },
  },
  {
    id: 12,
    slug: 'folad-school-management',
    title: 'Folad - Multi-Tenant School Management Platform',
    type: 'REST API / Backend',
    description:
      'A multi-tenant school management backend, with Django as the system of record and FastAPI as an async edge service, covering academics, attendance, timetabling, exams, fees and reporting behind tenant-scoped RBAC and Postgres Row-Level Security.',
    image: '/images/projects/folad-sms.webp',
    tags: ['Python', 'Django REST Framework', 'FastAPI', 'PostgreSQL', 'Row-Level Security', 'Redis', 'Celery'],
    source: 'https://github.com/oghenenoghie/folad_lms_python',
    caseStudy: {
      overview:
        'Folad is a multi-tenant school management platform for primary, secondary and international schools, colleges and multi-campus groups. One deployment serves many organisations, each owning schools, campuses, academic years and terms. The repository is API-only - web and mobile interfaces are separate clients - and it follows an earlier Laravel REST API version of the same product.',
      problem:
        "Enrollment, results, attendance and fees all hang off the academic calendar, and in a shared system one school must never see another school's records. Financial and academic data also has to stay correct and auditable.",
      solution:
        'Django + DRF is the single authoritative writer of domain state. FastAPI handles high-throughput reads, webhooks, notifications and the public API without writing domain tables; when it needs a write, it enqueues a Celery task that runs Django ORM code.',
      keyFeatures: [
        'Tenant hierarchy: organisations, schools, campuses, academic years, terms and departments',
        'Students, guardians, staff and teachers, with class levels, arms, subjects and enrollments',
        'Attendance with an append-only audit trail, and timetabling with clash checks',
        'Examinations, assessments, grading schemes, results and report cards',
        'Fees, invoices, payments, receipts and finance reports',
        'Library, inventory, transport, hostel, assignments, notifications, dashboards and analytics',
      ],
      techStack: ['Python', 'Django + Django REST Framework', 'FastAPI', 'PostgreSQL', 'Redis', 'Celery + Celery Beat', 'S3-compatible storage (MinIO locally)', 'Docker Compose', 'nginx'],
      architecture:
        'Cooperating runtimes behind one nginx edge: Django + DRF (models, migrations, RBAC, auth, every write, and the Django Admin operations console) and a stateless FastAPI edge service for reporting reads, webhooks and the public API, consumed by a separate Next.js frontend. Redis backs caching, rate limiting and Celery.',
      database:
        'PostgreSQL. Every tenant-owned model uses a tenant-scoped manager, with Row-Level Security keyed on a per-request session variable as defence in depth. Money is stored as integer minor units (bigint) in a Money value object, and a Postgres trigger rejects any UPDATE or DELETE on the attendance audit table.',
      api: 'Versioned REST endpoints under /api/v1 with paginated lists, a standard response envelope and a 409 (not a raw 500) on uniqueness conflicts, plus FastAPI edge endpoints with OpenAPI docs.',
      authAndAuthorization:
        'JWT access and refresh tokens with rotation and reuse detection - replaying a rotated refresh token revokes the whole token family - login lockout after repeated failures, and optional TOTP MFA. Permissions are module.action strings resolved from role grants and cached per user and organisation in Redis.',
      security:
        'Tenant isolation is enforced twice, in the app-layer managers and in Postgres RLS, and both layers are covered by tests. The design priorities are explicit: tenant isolation, then data integrity, security and auditability, ahead of performance and developer velocity.',
      challenges:
        'Using Django and FastAPI together without two ORMs fighting over one schema - resolved by making Django the sole writer and routing every FastAPI-originated write through a Celery task that runs Django ORM code.',
      whatILearned: NOT_DOCUMENTED,
      futureImprovements: NOT_DOCUMENTED,
    },
  },
  {
    id: 13,
    slug: 'aswaq-b2b-marketplace',
    title: 'Aswaq - AI-Powered B2B Wholesale Marketplace',
    type: 'B2B Marketplace / AI (In Development)',
    description:
      'A multi-vendor B2B marketplace for wholesale and industrial procurement, with hybrid vector and full-text product search, a Claude tool-calling procurement assistant, and a cart -> RFQ -> quote -> order -> invoice flow split per vendor.',
    image: '/images/projects/aswaq-b2b.webp',
    tags: ['Next.js', 'TypeScript', 'Supabase', 'PostgreSQL (pgvector)', 'Claude API', 'Row-Level Security'],
    source: 'https://github.com/oghenenoghie/b2b-ecommcer',
    caseStudy: {
      overview:
        'Aswaq is an AI-powered multi-vendor B2B marketplace for wholesale and industrial procurement, with buyer, vendor and admin dashboards. The full schema and every page are built and wired to typed Supabase queries; a hosted database, the sign-in UI and payment capture are still to be connected.',
      problem:
        'Wholesale buyers procure by specification, quantity and negotiated price rather than one-click checkout, often across several vendors in one order - and keyword search alone misses products described in different words.',
      solution:
        'A Next.js marketplace on Supabase Postgres where search fuses pgvector similarity with Postgres full-text search, a Claude assistant turns natural-language requests into search tool calls that return grounded product cards, and commerce supports tiered pricing, RFQs and quotes with per-vendor order splitting.',
      keyFeatures: [
        'Organisations and memberships for buyers and vendors, plus platform admins',
        'Catalog with categories, product variants, tiered pricing and media',
        'Hybrid search through a Postgres function combining pgvector embeddings with full-text search',
        'AI procurement assistant: natural language -> Claude tool call -> hybrid search -> grounded product cards',
        'Cart -> per-vendor split -> RFQ/quote -> order -> invoice, with tax rules, payments and shipments',
        'Buyer, vendor and admin dashboards reading live data',
      ],
      techStack: ['Next.js (App Router)', 'TypeScript (strict)', 'Tailwind CSS', 'shadcn/ui (Radix)', 'Framer Motion', 'Supabase (Postgres, Auth, Storage)', 'pgvector', 'Anthropic API (Claude)', 'OpenAI embeddings', 'GitHub Actions CI'],
      architecture:
        'A Next.js App Router app with the public site, buyer and vendor dashboards, and admin routes, backed by Supabase. Data access lives in typed lib/data and lib/actions layers, and the assistant route runs a Claude tool loop over the same search path the site uses.',
      database:
        'Supabase Postgres built from eight ordered migrations - 24 tables, from organisations and the catalog to RFQs, orders, invoices, payments, shipments and reviews - with Row-Level Security enabled on every table. Money is stored as integer minor units plus a currency column.',
      api: 'Next.js route handlers for the assistant, search, invoices, cache revalidation and payment webhooks.',
      authAndAuthorization:
        'Supabase Auth with organisation memberships, and 43 Row-Level Security policies scoping what buyers, vendors and admins can read and write. The sign-in UI is not built yet.',
      security: NOT_DOCUMENTED,
      challenges:
        'Building every page against typed queries before a hosted database existed: the database types were written by hand to match the migrations and verified against a scratch Postgres instance, so the app builds and runs cleanly against a placeholder project.',
      whatILearned: NOT_DOCUMENTED,
      futureImprovements:
        'Connecting a hosted Supabase project, a sign-in UI, payment capture through Tap/MyFatoorah and Stripe webhooks, an embedding backfill worker, realtime notifications, and a UI for recommendations and reviews - the next steps listed in the project README.',
    },
  },
];
