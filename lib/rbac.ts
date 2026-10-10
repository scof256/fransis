export type AppRole = 'collector' | 'reviewer' | 'admin' | 'super_admin';

const REVIEW_ROLES = new Set<AppRole>(['reviewer', 'admin', 'super_admin']);

export function resolveAppRole(userId: string | null, configuredSuperAdminId: string | undefined, metadataRole: unknown): AppRole {
  if (!userId) return 'collector';
  if (userId && configuredSuperAdminId?.trim() === userId) return 'super_admin';
  if (metadataRole === 'reviewer' || metadataRole === 'admin') return metadataRole;
  return 'collector';
}

export function canReadAllRecords(role: AppRole): boolean {
  return REVIEW_ROLES.has(role);
}

export function canReviewRecords(role: AppRole): boolean {
  return REVIEW_ROLES.has(role);
}

export function canManageUsers(role: AppRole): boolean {
  return role === 'admin' || role === 'super_admin';
}

export function canAssignRole(actorRole: AppRole, targetRole: AppRole, nextRole: AppRole, isBootstrapSuperAdmin: boolean): boolean {
  if (isBootstrapSuperAdmin || nextRole === 'super_admin') return false;
  if (actorRole === 'super_admin') return true;
  return actorRole === 'admin' && targetRole !== 'admin' && targetRole !== 'super_admin' &&
    (nextRole === 'collector' || nextRole === 'reviewer');
}
