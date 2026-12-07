# TaskFlow — Task Manager

A full-stack task management application built with Next.js App Router, TypeScript, Tailwind CSS v4, Neon PostgreSQL, Drizzle ORM and Better Auth.

## Requirements
- Node.js 20.9+ (Node 22 LTS recommended)
- npm 10+
- A Neon PostgreSQL database

## Local setup
1. Extract the ZIP and open the project directory.
2. Install packages: `npm install`.
3. Create a Neon project at https://neon.tech and copy its pooled connection string. Ensure it includes `sslmode=require`.
4. Copy `.env.example` to `.env.local` and set `DATABASE_URL`, `BETTER_AUTH_SECRET` (32+ random characters), and `BETTER_AUTH_URL=http://localhost:3000`.
5. Generate and apply schema migrations: `npm run db:generate` then `npm run db:migrate`.
6. Start the app: `npm run dev`, then visit http://localhost:3000.
7. Register an account. Data is scoped to the authenticated user.

## Database
Drizzle schema is in `src/db/schema.ts`. Generated SQL migrations are stored in `drizzle/`. `npm run db:studio` opens Drizzle Studio. The application expects Neon-compatible PostgreSQL and uses the serverless driver.

## Environment variables
| Variable | Required | Description |
|---|---|---|
| `DATABASE_URL` | Yes | Neon PostgreSQL connection string |
| `BETTER_AUTH_SECRET` | Yes | Random secret, minimum 32 characters |
| `BETTER_AUTH_URL` | Yes | Canonical app origin (e.g. `https://your-app.vercel.app`) |

Never commit `.env.local` or expose server secrets with a `NEXT_PUBLIC_` prefix.

## Deployment (Vercel / standard Next.js host)
1. Push the project to a Git repository and import it into a Next.js-compatible host.
2. Set the three environment variables above in the production environment. Set `BETTER_AUTH_URL` to the deployed HTTPS origin.
3. Run `npm run db:generate` locally and commit the generated `drizzle/` SQL migration files.
4. Apply migrations against the production Neon database with `npm run db:migrate` (or run this as a controlled release step).
5. Use the default build command `npm run build` and output settings for Next.js. Do not deploy as a static export.
6. After deployment, verify registration, sign-in, task CRUD and account settings over HTTPS.

## Features
- Email/password registration and login using Better Auth (password hashing and signed sessions handled by Better Auth).
- Protected dashboard and user-scoped task/category endpoints.
- Task CRUD, priorities, statuses, start/due dates, categories, search, filters and sorting.
- Dashboard statistics, recent work and upcoming deadlines.
- Category CRUD, profile editing, password change, theme preference and logout.
- Responsive navigation, dark/light/system theme, validation, toasts, loading and empty states.

## Security notes
- All task and category database operations derive the owner from the server-validated Better Auth session; client-supplied user IDs are never trusted.
- Mutations validate payloads with Zod. Database access is server-only.
- Configure HTTPS, strong secrets, database backups and least-privilege Neon credentials in production.
- Add rate limiting / bot protection at the edge before exposing public sign-up to high traffic. Configure allowed origins and email verification policy to match your deployment requirements.

## Build verification
The ZIP is supplied with source and lockfile-free dependency declarations. A production build requires dependency installation and valid environment variables. Build verification status is reported separately in the delivery message; a live Neon database is not bundled.
