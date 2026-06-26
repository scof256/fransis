import { auth } from '@clerk/nextjs/server';

export type AppRole = 'collector' | 'reviewer' | 'admin' | 'super_admin';

const REVIEW_ROLES = new Set<AppRole>(['reviewer', 'admin', 'super_admin']);

type RoleClaims = {
  metadata?: { role?: AppRole };
  publicMetadata?: { role?: AppRole };
};

export async function getCurrentAppUser() {
  const { userId, sessionClaims } = await auth();
  const configuredSuperAdminId = process.env.SUPER_ADMIN_CLERK_USER_ID;
  const claims = sessionClaims as RoleClaims | undefined;
  const metadataRole = claims?.metadata?.role ?? claims?.publicMetadata?.role;
  const role: AppRole = userId && configuredSuperAdminId === userId ? 'super_admin' : metadataRole ?? 'collector';

  return {
    userId,
    role,
    canReview: REVIEW_ROLES.has(role),
    email: sessionClaims?.email as string | undefined,
  };
}
