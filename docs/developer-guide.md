## MI Taller Frontend — Developer Guide

### Overview
This is a Next.js 15 app router project using React 19, TypeScript, Tailwind CSS 4, and `next-intl` for i18n. It integrates with a backend via REST, Stripe for payments, Google Maps (Places/Geocoding), TinyMCE, and PostHog analytics.

### Prerequisites
- Node.js 20+ and npm
- Stripe account (publishable/secret keys)
- Google Maps API key (Geocoding/Places)
- Backend API base URL

### Quick Start
1) Install dependencies:
```bash
npm ci
```
2) Create an `.env.local` in the project root with the variables below (see Environment Variables).
3) Run the dev server:
```bash
npm run dev
```
4) Visit http://localhost:3000

### Scripts
- `npm run dev`: Start development server
- `npm run build`: Build production bundle
- `npm run start`: Start production server
- `npm run lint`: Lint sources

### Environment Variables
Defined in `config.ts` and consumed throughout the app.
- `NEXT_PUBLIC_API_URL`: Backend REST base URL (e.g., https://api.example.com/)
- `NEXT_PUBLIC_BASE_URL`: This app’s public base URL (used where needed)
- `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY`: Google Maps API key
- `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`: Stripe publishable key
- `NEXT_PUBLIC_STRIPE_SECRET_KEY`: Stripe secret key (avoid using this in the browser; ensure server-only usage if required)
- `NEXT_PUBLIC_VIN_SECRET_KEY`: VIN decode/lookup key (used by VIN utilities)

Example `.env.local`:
```bash
NEXT_PUBLIC_API_URL=https://mitaller-backend.example.com/
NEXT_PUBLIC_BASE_URL=http://localhost:3000
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your_google_maps_key
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_live_xxx
NEXT_PUBLIC_STRIPE_SECRET_KEY=sk_live_xxx
NEXT_PUBLIC_VIN_SECRET_KEY=your_vin_key
```

### Tech Stack & Key Libraries
- Next.js 15 (App Router)
- React 19, TypeScript
- Tailwind CSS 4 (`@tailwindcss/postcss`, `postcss`)
- Internationalization: `next-intl`
- Forms/Validation: `react-hook-form`, `@hookform/resolvers`, `yup`
- HTTP: `axios`
- UI/UX: `framer-motion`, `react-hot-toast`, `react-select`, `react-multi-carousel`
- Maps: `@react-google-maps/api`
- Editor: `tinymce`, `@tinymce/tinymce-react`
- Payments: `stripe`, `@stripe/stripe-js`
- Analytics: `posthog-js`

### Project Structure (high level)
- `src/app/` — App Router routes and layouts (admin, user, garage-owner, etc.)
- `src/components/` — UI components grouped by domain (landing page, admin, common, etc.)
- `src/lib/` — Utilities (services, constants, hooks, types, utils)
- `src/i18n/` — i18n server request config (`next-intl`)
- `messages/` — Translation message catalogs (`en.json`, `es.json`)
- `public/` — Static assets
- `middleware.ts` — Route protection and role-based redirects
- `config.ts` — Central env config mapping

### Routing & Protection
- Protected sections: `/admin`, `/garage-owner`, `/user`.
- `src/middleware.ts` checks cookies `accessToken` and `role` and enforces role guards:
  - `/admin` requires `role === 'admin'`
  - `/garage-owner` requires `role === 'workshop_owner'`
  - `/user` requires `role === 'customer'`
- Unauthorized access redirects to `routes.ui.root` (`/`).

### Authentication & Tokens
- Tokens are stored as httpOnly cookies via internal Next.js API routes:
  - `POST /api/auth/set-tokens` — sets `accessToken`, `refreshToken`, `role` (session or 30d if remember=true)
  - `GET /api/auth/get-tokens` — returns tokens/role from cookies
  - `POST /api/auth/remove-tokens` — clears cookies
- Client helpers: `src/lib/utils/auth-cookies/` (`getTokens`, `setTokens`, `removeTokens`).
- API calls: `src/lib/utils/api-call/` wraps axios. Set `isProtected: true` to auto-attach `Authorization: Bearer <accessToken>` and auto-logout on 401.

### API Endpoints & Routes Helper
- `src/lib/utils/routes/` centralizes both UI paths and backend API paths (e.g., `routes.api.auth.login`, `routes.ui.userDashboard`).
- Use `config.apiUrl` + `routes.api.*` for backend calls.

### Internationalization (i18n)
- `next-intl` is configured via `next.config.ts` plugin and `src/i18n/request.ts`.
- Messages live in `messages/en.json` and `messages/es.json`.
- The `NEXT_LOCALE` cookie controls active locale; defaults to `en`.
- Use `useTranslations('Namespace')` in components to access strings defined in message files.

### Maps & Geocoding
- Google Maps API consumed via `@react-google-maps/api` and fetches.
- `src/lib/services/get-country/` provides `getCountryFromLatLng(lat, lng)` to derive a validated country code from geocode results.

### Payments
- Stripe publishable key used on the client (`NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`).
- Server interactions should use server-side APIs or the backend (`routes.api.stripe.session`).

### Rich Text Editor
- TinyMCE is aliased in `next.config.ts` to ensure proper bundling.

### Analytics
- `posthog-js` is available for client-side analytics; see initialization where applicable.

### Styling & Components
- Tailwind CSS 4 with PostCSS. Global styles in `src/styles/globals.css`.
- Reusable UI under `src/components/common/` and domain-specific folders.

### Code Quality
- ESLint 9 + TypeScript ESLint + Prettier.
- Run `npm run lint` before committing.
- Preferred conventions:
  - Descriptive variable names; avoid abbreviations.
  - Early returns; minimal nesting; avoid unnecessary try/catch.
  - Keep comments for non-obvious context only.

### Common Workflows
- Login: call backend login, then `setTokens(access, refresh, role, remember)` → middleware guards unlock sections.
- Protected fetch:
```ts
import apiCall from '@/lib/utils/api-call';
import { routes } from '@/lib/utils/routes';

await apiCall({
  path: routes.api.auth.profile,
  method: 'GET',
  isProtected: true,
});
```
- Logout: `logout(router, setCurrentUser)` in `src/lib/services/logout/` clears backend session (optional) and cookies, then redirects.

### Image Domains
Allowed in `next.config.ts` under `images.domains`. Add new domains there to load external images.

### Troubleshooting
- 401 on protected API: Cookies may be missing/expired → login again. Client auto-clears cookies on 401 when `isProtected`.
- Images blocked: add domain to `next.config.ts` `images.domains`.
- i18n strings missing: ensure the key exists in both `en.json` and `es.json` and that correct namespace is used.

### Contributing
- Create feature branches, run `npm run lint`, and ensure no type/lint errors.
- Keep UI strings in message files and avoid hardcoding.
- Use `routes` helpers and `config` for URLs and secrets.


