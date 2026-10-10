import Link from 'next/link';
import { getCurrentAppUser } from '@/lib/auth';

export default async function AccountPage() {
  const account = await getCurrentAppUser();

  if (!account.userId) {
    return (
      <main className="mx-auto min-h-screen max-w-3xl px-6 pt-28">
        <h1 className="text-3xl font-bold text-primary">Sign in to check account access</h1>
      </main>
    );
  }

  return (
    <main className="mx-auto min-h-screen max-w-3xl px-4 pb-24 pt-28 sm:px-6">
      <h1 className="text-4xl font-extrabold text-primary">Account access</h1>
      <div className="mt-8 space-y-5 rounded-2xl border border-white/10 bg-surface-container-lowest/70 p-6 text-on-surface-variant">
        <div><p className="text-xs font-bold uppercase tracking-widest">Current role</p><p className="mt-1 text-xl font-bold text-secondary">{account.role.replace('_', ' ')}</p></div>
        <div><p className="text-xs font-bold uppercase tracking-widest">Clerk user ID</p><code className="mt-1 block break-all text-primary">{account.userId}</code></div>
        <div><p className="text-xs font-bold uppercase tracking-widest">Super admin setup</p><p className="mt-1">
          {account.role === 'super_admin' ? 'Active for this account' : account.superAdminConfigured ?
            'Configured for another Clerk user ID' : 'Not configured for this deployment'}
        </p></div>
        {!account.roleCheckAvailable && account.role !== 'super_admin' && <p role="alert" className="rounded-xl border border-amber-300/30 bg-amber-300/10 p-4 text-amber-200">Clerk role verification is temporarily unavailable. Elevated permissions are disabled until it succeeds.</p>}
      </div>
      <p className="mt-6 text-sm leading-6 text-on-surface-variant">To activate a super admin, set <code>SUPER_ADMIN_CLERK_USER_ID</code> in the deployment environment to the exact Clerk user ID shown above, redeploy, and sign in with that account. This page never shows the configured ID or a secret.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/dashboard" className="rounded-xl bg-secondary px-5 py-3 text-sm font-bold text-on-secondary">Open dashboard</Link>
        {account.canManageUsers && <Link href="/admin/users" className="rounded-xl border border-white/10 px-5 py-3 text-sm font-bold text-primary">Manage users</Link>}
      </div>
    </main>
  );
}
