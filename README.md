# Glasswork

Website source code for a glass business: public landing page, admin dashboard and API.

| Folder | What it is | Stack | Local URL |
|---|---|---|---|
| `server/` | REST API | Express 5, Prisma, PostgreSQL | http://localhost:8000 |
| `website/` | Public landing page | Next.js 15, React 19 | http://localhost:3000 |
| `admin/` | Admin dashboard (CMS) | Next.js 15, React 19 | http://localhost:3001 |

The website and the dashboard both read from the API. Content edited in the dashboard appears on the website.

## Requirements

- Node.js 20 or newer, with npm
- PostgreSQL 14 or newer
- A [Cloudinary](https://cloudinary.com) account (image and video uploads)

## Setup

Start the API first, then the two frontends, each in its own terminal.

### 1. API (`server/`)

```bash
cd server
npm install
cp .env.example .env.development
cp .env.example .env
```

Fill in both files with the same values. The app reads `.env.development`; the Prisma CLI reads `.env`.

```bash
npx prisma migrate deploy
npx prisma generate
npx tsx src/seed.ts
npm run dev
```

`src/seed.ts` creates the super admin. Its name and email are set in `src/app/utils/seed-super-admin.ts`, so change them before running it. The password comes from `SUPER_ADMIN_PASSWORD`.

Check that the API is up: http://localhost:8000/health

### 2. Website (`website/`)

```bash
cd website
npm install
cp .env.example .env.local
npm run dev
```

### 3. Admin dashboard (`admin/`)

```bash
cd admin
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3001 and sign in with the super admin email and password.

### Cloudinary

Create an **unsigned** upload preset (Settings, then Upload) and put its name in `NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET` for both frontends. Anyone who reads the frontend code can use an unsigned preset, so limit its file types and size.

## Environment variables

Each folder has a `.env.example`. Never commit real `.env` files; they are git-ignored.

Anything starting with `NEXT_PUBLIC_` is visible in the browser, so never put a secret in it.

## Deployment

Fix these before going live:

1. **CORS:** `server/src/app.ts` allows only `localhost` origins and ignores `CORS_ORIGINS`. Add your website and dashboard domains there.
2. **API build:** `server/tsconfig.json` has `noEmit: true`, so `npm run build` produces no `dist/` and `npm start` fails. Until that is changed, run the API with `npx tsx src/server.ts`, with `NODE_ENV=production` and a `.env.production` file.
3. **Secrets in logs:** `server/src/server.ts` prints every environment variable at startup (`console.log("ENV", env)`). Remove that line.
4. **SEO:** `website/src/app/layout.tsx` still has placeholder title and description, and there is no sitemap.

For the frontends, set the `NEXT_PUBLIC_` variables on your host, then run `npm run build` and `npm start`.

## API

All routes are under `/api/v1`. Postman collections are in `server/postman-collections/`.
