<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/716fc872-0dc8-450c-a404-fe2ea5bb6182

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Copy env template and configure secrets:
   `cp .env.example .env.local`
3. Set `GEMINI_API_KEY` in `.env.local`.
4. Add your Prisma PostgreSQL connection string in `.env.local`:
   - `PRISMA_DATABASE_URL`
5. Run the app:
   `npm run dev`


## Prisma database

Use your Prisma Data Platform/PostgreSQL URI in local development:

```env
PRISMA_DATABASE_URL="postgres://USER:PASSWORD@HOST:5432/postgres?sslmode=require"
```

> Do not commit real credentials into the repository. Keep them only in `.env.local`.
