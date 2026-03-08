# Circle

A modern, minimal social feed app built with Next.js. Circle lets people share updates with images, react in real time, and grow their network through follows and notifications.

## Features

- Auth and user profiles via Clerk
- Create posts with optional image uploads (Uploadthing)
- Likes and comments with activity notifications
- Follow/unfollow and a suggested users sidebar
- Prisma + PostgreSQL data model with server actions

## Tech Stack

- Next.js 14 (App Router)
- React 18 + TypeScript
- Prisma + PostgreSQL
- Clerk for authentication
- Uploadthing for file uploads
- Tailwind CSS

## Getting Started

### 1) Install dependencies

```bash
npm install
```

### 2) Configure environment variables

Create a `.env` file in the project root:

```bash
DATABASE_URL="postgresql://USER:PASSWORD@HOST:PORT/DATABASE"

NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY="your_clerk_publishable_key"
CLERK_SECRET_KEY="your_clerk_secret_key"

UPLOADTHING_SECRET="your_uploadthing_secret"
UPLOADTHING_APP_ID="your_uploadthing_app_id"
```

### 3) Set up the database

```bash
npx prisma migrate dev
```

### 4) Run the dev server

```bash
npm run dev
```

Open http://localhost:3000 to view the app.

## Scripts

- `npm run dev` - start the dev server
- `npm run build` - build for production
- `npm run start` - run the production server
- `npm run lint` - run ESLint

## Project Structure

- `src/app` - routes, layouts, and pages
- `src/actions` - server actions for posts, users, and notifications
- `src/components` - UI components
- `src/lib` - Prisma client and helpers
- `prisma` - schema and migrations

## Notes

- Image uploads are handled via Uploadthing and require valid auth sessions.
- Notifications are created for likes, comments, and follows.
