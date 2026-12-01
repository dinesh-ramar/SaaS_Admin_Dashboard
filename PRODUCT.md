# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

SaaS operators who need to monitor business health and manage day-to-day users and orders from one administrative workspace.

## Product Purpose

The dashboard brings operational visibility and basic administration into one place. It supports KPI review, revenue and user-acquisition monitoring, searchable user management, order review, and a protected administrator login. Success means an operator can quickly understand current activity and move from insight to routine administration without switching tools.

## Positioning

An operational hub that combines business metrics with the user and order workflows needed to act on them in the same workspace.

## Operating Context

Operators use a responsive web interface with a persistent layout, navigation between Dashboard, Users, and Orders, and a theme toggle. The current implementation uses mock authentication and API-backed demo data, so future work must distinguish demo behavior from production claims.

## Capabilities and Constraints

- React 18, Vite, and Tailwind CSS are the current application stack.
- The current routes are `/login`, `/dashboard`, `/users`, and `/orders`; protected routes redirect unauthenticated users to login.
- The dashboard shows KPI cards, revenue growth, and user acquisition charts.
- Users supports search, paginated results, role badges, company details, loading, and error states.
- Orders supports tabular order review with item summaries, totals, discounts, and status badges.
- Authentication is a mock admin flow persisted in local storage; production identity, permissions, and backend behavior are undecided.
- The deployment configuration is a Vercel SPA fallback rewrite in `vercel.json`.

## Evidence on Hand

- Product overview and intended scope: `README.md`.
- Route and protection behavior: `src/routes/AppRoutes.jsx`, `src/routes/ProtectedRoute.jsx`, and `src/context/AuthContext.jsx`.
- Primary workflows: `src/pages/Dashboard.jsx`, `src/pages/Users.jsx`, `src/pages/Orders.jsx`, and `src/pages/Login.jsx`.
- Existing component and theme implementation: `src/components/`, `src/context/ThemeContext.jsx`, and `src/index.css`.
- Local typography assets include Inter and Plus Jakarta Sans font files under `src/fonts/`.
- No production customer proof, testimonials, or live business data were provided; future work must not fabricate them.

## Product Principles

- Keep operational signals and the actions they inform in the same workspace.
- Make frequent admin tasks fast to scan and easy to recover from errors.
- Preserve a responsive experience across the screen sizes used for daily operations.
- Treat authentication, permissions, and data state as product behavior, not decoration.
- Separate demo assumptions from production capability as the product evolves.

## Accessibility & Inclusion

The project states a WCAG 2.1 AA target and currently includes semantic controls, heading hierarchy, accessible names for icon-only buttons, and theme-aware contrast. Future work should preserve keyboard access, readable states, and equivalent information in charts and tables.
