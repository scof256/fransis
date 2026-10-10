<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/716fc872-0dc8-450c-a404-fe2ea5bb6182

## Run Locally

**Prerequisites:** Node.js and a PostgreSQL database with the `data_records` table from `prisma/schema.prisma`.


1. Install dependencies:
   `npm ci`
2. Copy env template and configure secrets:
   `cp .env.example .env`
3. Set `PRISMA_DATABASE_URL`, `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`, and `CLERK_SECRET_KEY` in `.env`.
   Existing deployments that use `DATABASE_URL` continue to work.
4. Generate the Prisma client:
   `npx prisma generate`
5. Run the app:
   `npm run dev`

All submissions are stored in the same `data_records` table. Collectors can read their own submissions; reviewers and admins can read the full dataset and change review status. Legacy records without collector attribution remain visible to reviewers and admins.

## Super admin and roles

Set `SUPER_ADMIN_CLERK_USER_ID` to the exact `user_...` ID of the intended Clerk account in the deployment environment. Use the Clerk user ID, not an email address. Redeploy after changing the value. Sign in with that account and open `/dashboard`; the account access panel shows the active role, current Clerk user ID, and whether it matches the configured super admin. The dashboard queries every record from the configured PostgreSQL database and can display and export every submitted field. If the dashboard shows zero records, verify that the deployment uses the intended `PRISMA_DATABASE_URL` or `DATABASE_URL` and that the `data_records` table contains rows.

The dashboard resolves each collector's current name and email from Clerk when showing submissions. It uses the email saved on the submission if the Clerk account is unavailable. Records without either identity display as an unknown collector; their stored user ID remains in the full record details for tracing.

Collectors can submit and read their own records. Reviewers can view and review every record. Admins can also assign collector or reviewer roles in `/admin/users`. The super admin can also assign admin roles. No account can assign another super admin through the app; the environment variable is the sole bootstrap authority. Clerk stores staff roles in backend-controlled public metadata. Role changes are checked on the server and recorded in the target user's private Clerk metadata.


## Prisma database

Use your Prisma Data Platform/PostgreSQL URI in local development:

```env
PRISMA_DATABASE_URL="postgres://USER:PASSWORD@HOST:5432/postgres?sslmode=require"
```

> Do not commit real credentials into the repository. Keep them only in `.env`.
