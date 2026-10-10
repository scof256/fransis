import UserManagement from '@/components/UserManagement';
import { getCurrentAppUser } from '@/lib/auth';

export default async function UsersPage() {
  const account = await getCurrentAppUser();
  if (!account.userId || !account.canManageUsers) {
    return (
      <main className="mx-auto min-h-screen max-w-3xl px-6 pt-28">
        <h1 className="text-3xl font-bold text-primary">Admin access required</h1>
        <p className="mt-4 text-on-surface-variant">Your current account cannot manage user roles.</p>
      </main>
    );
  }

  return <UserManagement actorRole={account.role} />;
}
