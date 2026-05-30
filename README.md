# 🏠 RentNest — Paying Guest & Rent Manager

A full-stack, production-ready PG (Paying Guest) and rental property management platform built with **Next.js 15**, **Prisma ORM**, **PostgreSQL**, and **NextAuth.js**. RentNest helps property owners manage rooms, tenants, invoices, payments, complaints, maintenance, and much more — all from a single dashboard.

---

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [Database Setup](#database-setup)
- [Running the App](#running-the-app)
- [Available Scripts](#available-scripts)
- [Pages & Routes](#pages--routes)
- [Role-Based Access](#role-based-access)
- [Deployment](#deployment)
- [Contributing](#contributing)

---

## ✨ Features

### 🏢 Property & Room Management
- Multi-property support
- Room types (single, double, triple, dormitory)
- Bed management & room sharing
- Room availability calendar
- Room transfer between tenants
- Amenities & photo management

### 👥 Tenant Management
- Digital onboarding with KYC
- Check-in / check-out tracking
- Notice period & NOC management
- Tenant blacklist support
- Document vault per tenant

### 💰 Rent & Billing
- Automated monthly invoice generation
- Prorated rent calculation
- Late fee & discount support
- GST billing
- Advance deposit tracking
- Utility bill splitting

### 💳 Payments
- Razorpay integration (UPI, card, net banking, wallets)
- Offline / cash payment recording
- Payment receipt upload
- Auto PDF invoice generation & email delivery

### 📊 Analytics & Reports
- Occupancy rate tracking
- Revenue charts (monthly / yearly)
- P&L summary
- Collection efficiency
- Room-wise profitability
- Tax reports

### 🔧 Operations
- Maintenance request ticketing
- Vendor management
- Inventory tracking per room
- Meter readings (electricity & water)
- Housekeeping schedule
- Preventive maintenance

### 📢 Communication
- Notice board & broadcast messaging
- Tenant complaint & ticket system
- Automated rent reminders (email / WhatsApp / SMS)
- In-app notification bell

### 🍽️ Meal Plans
- Per-tenant meal plan subscriptions
- Meal type tracking (breakfast / lunch / dinner / full-board)
- Monthly fee calculation

### 🔐 Authentication & Access
- Email / password login
- Google OAuth (optional)
- Role-based access: **Owner**, **Manager**, **Tenant**
- JWT sessions via NextAuth.js
- Route protection via middleware

---

## 🛠 Tech Stack

| Layer | Technology |
|---|---|
| **Framework** | Next.js 15 (App Router) |
| **Language** | TypeScript |
| **Database** | PostgreSQL (Neon / local) |
| **ORM** | Prisma 5 |
| **Auth** | NextAuth.js v4 + Prisma Adapter |
| **UI Components** | shadcn/ui + Radix UI primitives |
| **Styling** | Tailwind CSS v3 |
| **Charts** | Recharts |
| **Icons** | Lucide React |
| **Forms** | React Hook Form + Zod |
| **PDF** | jsPDF + jspdf-autotable |
| **Email** | Nodemailer |
| **Payments** | Razorpay |
| **File Storage** | Cloudinary |
| **State** | Zustand |
| **Animations** | tailwindcss-animate |

---

## 📁 Project Structure

```
rentnest/
├── prisma/
│   ├── schema.prisma          # Full database schema (30+ models)
│   └── migrations/            # Auto-generated SQL migrations
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── auth/[...nextauth]/   # NextAuth handler
│   │   │   ├── register/             # User registration API
│   │   │   └── tenant/complaints/    # Tenant complaint API
│   │   ├── dashboard/         # Owner dashboard pages
│   │   │   ├── page.tsx       # Main dashboard (KPIs, charts)
│   │   │   ├── rooms/         # Room management
│   │   │   ├── tenants/       # Tenant management
│   │   │   ├── invoices/      # Invoice listing & filtering
│   │   │   ├── payments/      # Payment transactions
│   │   │   ├── complaints/    # Complaint tickets
│   │   │   ├── notices/       # Notice board
│   │   │   ├── maintenance/   # Maintenance tasks
│   │   │   ├── expenses/      # Expense tracker
│   │   │   ├── analytics/     # Analytics & charts
│   │   │   ├── properties/    # Property management
│   │   │   ├── visitors/      # Visitor log
│   │   │   ├── vendors/       # Vendor management
│   │   │   ├── inventory/     # Room inventory
│   │   │   ├── meters/        # Meter readings
│   │   │   ├── meals/         # Meal plan subscriptions
│   │   │   ├── leases/        # Lease agreements
│   │   │   └── settings/      # Profile & settings
│   │   ├── tenant/            # Tenant portal pages
│   │   │   ├── page.tsx       # Tenant dashboard
│   │   │   ├── invoices/      # My invoices
│   │   │   ├── pay/           # Pay rent
│   │   │   ├── complaints/    # Raise complaints
│   │   │   ├── notices/       # View notices
│   │   │   └── documents/     # My documents
│   │   ├── login/             # Login page
│   │   ├── register/          # Registration page
│   │   ├── page.tsx           # Landing page
│   │   ├── layout.tsx         # Root layout
│   │   └── globals.css        # Global styles
│   ├── components/
│   │   ├── ui/                # shadcn/ui base components
│   │   │   ├── badge.tsx
│   │   │   ├── button.tsx
│   │   │   ├── card.tsx
│   │   │   ├── input.tsx
│   │   │   ├── label.tsx
│   │   │   ├── toast.tsx
│   │   │   └── toaster.tsx
│   │   ├── layout/
│   │   │   └── sidebar.tsx    # Dashboard sidebar
│   │   ├── dashboard/
│   │   │   ├── revenue-chart.tsx
│   │   │   ├── occupancy-chart.tsx
│   │   │   ├── recent-payments.tsx
│   │   │   └── overdue-alerts.tsx
│   │   └── providers.tsx      # SessionProvider + ThemeProvider
│   ├── lib/
│   │   ├── auth.ts            # NextAuth config
│   │   ├── prisma.ts          # Prisma client singleton
│   │   └── utils.ts           # Utility helpers
│   ├── hooks/
│   │   └── use-toast.ts       # Toast notification hook
│   ├── types/
│   │   └── next-auth.d.ts     # Extended NextAuth types
│   └── middleware.ts          # Auth route protection
├── .env                       # Environment variables (local)
├── .env.example               # Environment variable template
├── next.config.ts             # Next.js configuration
├── tailwind.config.ts         # Tailwind CSS configuration
├── postcss.config.mjs         # PostCSS configuration
└── tsconfig.json              # TypeScript configuration
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** 18.17+ 
- **npm** 9+ (or pnpm / yarn)
- **PostgreSQL** database (local or cloud — [Neon](https://neon.tech) recommended for free cloud)
- **Git**

### 1. Clone the repository

```bash
git clone https://github.com/your-username/rentnest.git
cd rentnest
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

```bash
cp .env.example .env
```

Then fill in the values in `.env` (see [Environment Variables](#environment-variables) below).

### 4. Set up the database

```bash
# Run migrations (creates all tables)
npx prisma migrate dev --name init

# Generate the Prisma client
npx prisma generate
```

### 5. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🔐 Environment Variables

Copy `.env.example` to `.env` and fill in the following:

```env
# ─── DATABASE ─────────────────────────────────────────────────────────────────
# PostgreSQL connection string
# Local:  postgresql://postgres:password@localhost:5432/rentnest
# Neon:   postgresql://user:pass@ep-xxx.neon.tech/neondb?sslmode=require
DATABASE_URL="postgresql://..."

# ─── NEXTAUTH ─────────────────────────────────────────────────────────────────
# Generate a secret: node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
NEXTAUTH_SECRET="your-secret-here"
NEXTAUTH_URL="http://localhost:3000"

# ─── GOOGLE OAUTH (optional) ──────────────────────────────────────────────────
# Create at https://console.cloud.google.com → APIs & Services → Credentials
GOOGLE_CLIENT_ID=""
GOOGLE_CLIENT_SECRET=""

# ─── RAZORPAY (optional) ──────────────────────────────────────────────────────
# Create at https://dashboard.razorpay.com → Settings → API Keys
RAZORPAY_KEY_ID=""
RAZORPAY_KEY_SECRET=""

# ─── SMTP EMAIL (optional) ────────────────────────────────────────────────────
SMTP_HOST="smtp.gmail.com"
SMTP_PORT="587"
SMTP_USER="your-email@gmail.com"
SMTP_PASS="your-app-password"
SMTP_FROM="noreply@rentnest.in"

# ─── CLOUDINARY (optional) ────────────────────────────────────────────────────
# Create at https://cloudinary.com
CLOUDINARY_CLOUD_NAME=""
CLOUDINARY_API_KEY=""
CLOUDINARY_API_SECRET=""
```

> **Required to run:** `DATABASE_URL`, `NEXTAUTH_SECRET`, `NEXTAUTH_URL`  
> **Optional:** Google OAuth, Razorpay, SMTP, Cloudinary (app works without these)

---

## 🗄️ Database Setup

### Option A — Neon (Free Cloud PostgreSQL, Recommended)

1. Sign up at [neon.tech](https://neon.tech)
2. Create a new project → copy the connection string
3. Paste it as `DATABASE_URL` in `.env`
4. Run `npx prisma migrate dev --name init`

### Option B — Local PostgreSQL

1. [Download & install PostgreSQL](https://www.postgresql.org/download/windows/)
2. Create a database:
   ```sql
   CREATE DATABASE rentnest;
   ```
3. Set `DATABASE_URL="postgresql://postgres:yourpassword@localhost:5432/rentnest"`
4. Run `npx prisma migrate dev --name init`

### Option C — Supabase

1. Sign up at [supabase.com](https://supabase.com)
2. Create a project → Settings → Database → copy the URI connection string
3. Paste as `DATABASE_URL` in `.env`
4. Run `npx prisma migrate dev --name init`

---

## ▶️ Running the App

```bash
# Development (with hot reload)
npm run dev

# Production build
npm run build
npm run start

# View database in browser (Prisma Studio)
npm run db:studio
```

---

## 📜 Available Scripts

| Script | Description |
|---|---|
| `npm run dev` | Start development server on port 3000 |
| `npm run build` | Build for production |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |
| `npm run db:generate` | Regenerate Prisma client |
| `npm run db:migrate` | Run database migrations |
| `npm run db:push` | Push schema changes without migration |
| `npm run db:studio` | Open Prisma Studio (DB browser) |
| `npm run db:seed` | Seed the database with sample data |

---

## 🗺️ Pages & Routes

### Public Routes
| Route | Description |
|---|---|
| `/` | Landing page |
| `/login` | Sign in with email or Google |
| `/register` | Create a new owner account |

### Owner Dashboard (`/dashboard/*`)
| Route | Description |
|---|---|
| `/dashboard` | Overview — KPIs, revenue chart, recent activity |
| `/dashboard/properties` | List & manage properties |
| `/dashboard/rooms` | Room grid with status & occupancy |
| `/dashboard/tenants` | Tenant profiles & onboarding |
| `/dashboard/invoices` | Invoice management with filters |
| `/dashboard/payments` | Payment transaction history |
| `/dashboard/complaints` | Complaint tickets |
| `/dashboard/notices` | Post & manage notices |
| `/dashboard/maintenance` | Maintenance task tracking |
| `/dashboard/expenses` | Expense tracker |
| `/dashboard/analytics` | Revenue, occupancy & P&L analytics |
| `/dashboard/visitors` | Visitor log |
| `/dashboard/vendors` | Vendor contacts |
| `/dashboard/inventory` | Room inventory items |
| `/dashboard/meters` | Electricity & water meter readings |
| `/dashboard/meals` | Tenant meal plan subscriptions |
| `/dashboard/leases` | Lease agreement management |
| `/dashboard/settings` | Profile, notifications & security |

### Tenant Portal (`/tenant/*`)
| Route | Description |
|---|---|
| `/tenant` | Tenant dashboard — room info, dues, quick actions |
| `/tenant/invoices` | View all my invoices |
| `/tenant/pay` | Pay outstanding rent via Razorpay |
| `/tenant/complaints` | Raise & track complaints |
| `/tenant/notices` | View notices from owner |
| `/tenant/documents` | View my uploaded KYC documents |

---

## 👥 Role-Based Access

| Role | Access |
|---|---|
| **OWNER** | Full dashboard access, all management features |
| **MANAGER** | Dashboard access (scoped to assigned properties) |
| **TENANT** | Tenant portal only — invoices, payments, complaints |

Roles are assigned at registration/onboarding and enforced via:
- `src/middleware.ts` — protects `/dashboard` and `/tenant` routes
- Server-side session checks in each layout

---

## 🌍 Deployment

### Deploy to Vercel (Recommended)

1. Push your repo to GitHub
2. Go to [vercel.com](https://vercel.com) → Import project
3. Add all environment variables from `.env` in the Vercel dashboard
4. Set `NEXTAUTH_URL` to your production domain (e.g. `https://rentnest.vercel.app`)
5. Deploy — Vercel auto-detects Next.js

> **Database:** Use [Neon](https://neon.tech) or [Supabase](https://supabase.com) for a serverless-compatible PostgreSQL on Vercel.

### Deploy to Other Platforms

```bash
npm run build
npm run start
```

Set all environment variables on the host platform before deploying.

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/my-feature`
3. Commit your changes: `git commit -m 'Add my feature'`
4. Push to the branch: `git push origin feature/my-feature`
5. Open a Pull Request

---

## 📄 License

This project is licensed under the **MIT License**.

---

## 🙏 Acknowledgements

- [Next.js](https://nextjs.org) — React framework
- [Prisma](https://prisma.io) — TypeScript ORM
- [NextAuth.js](https://next-auth.js.org) — Authentication
- [shadcn/ui](https://ui.shadcn.com) — UI component system
- [Radix UI](https://radix-ui.com) — Accessible UI primitives
- [Tailwind CSS](https://tailwindcss.com) — Utility-first styling
- [Recharts](https://recharts.org) — Charts & data visualization
- [Neon](https://neon.tech) — Serverless PostgreSQL
- [Razorpay](https://razorpay.com) — Payment gateway

---

<p align="center">Built with ❤️ for PG owners across India</p>
