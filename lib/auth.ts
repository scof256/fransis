import { auth, clerkClient } from '@clerk/nextjs/server';
import { canManageUsers, canReviewRecords, resolveAppRole, type AppRole } from '@/lib/rbac';

export type { AppRole } from '@/lib/rbac';

export async function getCurrentAppUser() {
  const { userId } = await auth();
  const configuredSuperAdminId = process.env.SUPER_ADMIN_CLERK_USER_ID?.trim();
  let metadataRole: unknown;
  let email: string | undefined;
  let roleCheckAvailable = true;

  if (userId) {
    try {
      const user = await (await clerkClient()).users.getUser(userId);
      metadataRole = user.publicMetadata?.role;
      email = user.primaryEmailAddress?.emailAddress;
    } catch (error) {
      // Elevated roles fail closed if Clerk cannot confirm current metadata.
      roleCheckAvailable = false;
      console.error('Unable to load current Clerk user metadata:', error);
    }
  }

  const role: AppRole = resolveAppRole(userId, configuredSuperAdminId, metadataRole);

  return {
    userId,
    role,
    canReview: canReviewRecords(role),
    canManageUsers: canManageUsers(role),
    superAdminConfigured: Boolean(configuredSuperAdminId),
    roleCheckAvailable,
    email,
  };
}
