# BloodBond — Client




### 📦 Submission Details
>
> | Field | Value |
> | --- | --- |
> | **Admin email** | `admin@bloodbond.test` |
> | **Admin password** | `Admin@12345` |
> | **Front-end client Live Site Link** | https://bloodbond-client-neon.vercel.app |
> | **Back-end server Live Site Link** | https://bloodbond-server-m7cp.vercel.app |
> | **Client Side GitHub Repository Link** | https://github.com/sakib5411/bloodbond-client |
> | **Server Side GitHub Repository Link** | https://github.com/sakib5411/bloodbond-server |

---

**Live site:** `https://bloodbond-client-neon.vercel.app`  
**API:** `https://bloodbond-server-m7cp.vercel.app`  
**Client repository:** https://github.com/sakib5411/bloodbond-client  
**Server repository:** https://github.com/sakib5411/bloodbond-server

A Next.js App Router frontend for a blood donation platform that connects donors with people who need blood. Designed with a crimson-and-cream editorial theme, serif display headings, equal-height cards, generous spacing and a responsive sidebar dashboard.

---

## Purpose

Make it effortless to find a matching donor, publish a donation request, coordinate a donation and support the community through transparent funding — with clear role boundaries for donors, volunteers and admins.

## Key features

- Public home page, donation request board, donor search (with PDF export) and AI donation chatbot.
- BetterAuth sign-up / sign-in with ImgBB avatar upload and real district/upazila data (64 districts).
- Role-aware dashboard: welcome banner, stat cards, charts, recent requests and a responsive sidebar.
- Donor: create, view, edit and delete own requests; donation status `pending → inprogress → done/canceled`.
- Admin: user management (block/unblock, make volunteer/admin) and full request management.
- Volunteer: read all requests and update status only.
- Profile page with edit/save toggle and a permanently read-only email field.
- Funding page with SSLCommerz (default) or Stripe checkout plus success/cancel pages.
- Reload-safe private routes and charts, animations, loading/error/not-found states.

## Getting started

```bash
npm install
cp .env.example .env.local   # set NEXT_PUBLIC_API_URL
npm run dev                  # http://localhost:3000
npm run build
npm run lint
npm test                 # helper unit tests
```

## Environment variables

Only public configuration lives here. Secrets stay on the server.

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_API_URL` | Express API base URL (`http://localhost:5000` in development) |

## npm packages

`next`, `react`, `react-dom`, `better-auth`, `lucide-react`, `sonner`, `framer-motion`,
`jspdf`, `tailwindcss`, `@tailwindcss/turbopack`, `typescript`, `eslint`, `eslint-config-next`,
`babel-plugin-react-compiler`, `@types/node`, `@types/react`, `@types/react-dom`.

## Route map

| Route | Access | Description |
| --- | --- | --- |
| `/` | public | Landing page with hero, features, contact and chat |
| `/donation-requests` | public | Pending requests |
| `/donation-requests/[id]` | private | Details + donate modal |
| `/search` | public | Donor search + PDF download |
| `/sign-in`, `/sign-up` | public | Authentication |
| `/funding`, `/dashboard/funding` | private | Funding ledger + SSLCommerz / Stripe checkout |
| `/payment/success`, `/payment/cancel` | private | Payment results |
| `/dashboard` | private | Role-aware home with stats and charts |
| `/dashboard/profile` | private | Editable profile |
| `/dashboard/create-donation-request` | donor, admin | Create request |
| `/dashboard/my-donation-requests` | donor, admin | Own requests with filters/pagination |
| `/dashboard/edit-donation-request/[id]` | donor, admin | Edit request |
| `/dashboard/all-blood-donation-request` | admin, volunteer | All requests |
| `/dashboard/all-users` | admin | User moderation |

Demo admin (after `npm run seed` on the server): `admin@bloodbond.test` / `Admin@12345`.


