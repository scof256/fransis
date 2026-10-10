import AdminDashboard, { type DashboardRecord } from '@/components/AdminDashboard';
import prisma from '@/lib/prisma';
import { getCurrentAppUser } from '@/lib/auth';
import { canReadAllRecords } from '@/lib/rbac';
import { clerkClient } from '@clerk/nextjs/server';
import type { data_records } from '@/generated/prisma';

type RecordPayload = Omit<DashboardRecord, 'id' | 'createdAt'>;

export default async function DashboardPage() {
  const { userId, role, canReview, superAdminConfigured } = await getCurrentAppUser();

  if (!userId) {
    return (
      <main className="min-h-screen pt-28 px-6 max-w-4xl mx-auto">
        <section className="rounded-[2rem] border border-white/10 bg-surface-container-lowest/70 p-10 text-center">
          <h1 className="text-4xl font-extrabold text-primary mb-4">Sign in to view your dashboard</h1>
          <p className="text-on-surface-variant">Every submission is tied to the signed-in account that entered it.</p>
        </section>
      </main>
    );
  }

  const records = await prisma.data_records.findMany({
    where: canReadAllRecords(role) ? undefined : {
      payload: { path: ['enteredByUserId'], equals: userId },
    },
    orderBy: { created_at: 'desc' },
  });
  const visibleRecords = records
    .map((record: data_records): DashboardRecord => ({
      id: record.id,
      createdAt: record.created_at.toISOString(),
      ...(record.payload as RecordPayload),
    }));

  const collectorIds = [...new Set(visibleRecords.map((record) => record.enteredByUserId).filter((id): id is string => Boolean(id)))];
  const collectors = new Map<string, { name: string | null; email: string | null }>();
  if (collectorIds.length > 0) {
    try {
      const client = await clerkClient();
      for (let start = 0; start < collectorIds.length; start += 100) {
        const result = await client.users.getUserList({ userId: collectorIds.slice(start, start + 100), limit: 100 });
        for (const collector of result.data) {
          collectors.set(collector.id, {
            name: [collector.firstName, collector.lastName].filter(Boolean).join(' ') || collector.username || null,
            email: collector.primaryEmailAddress?.emailAddress ?? null,
          });
        }
      }
    } catch (error) {
      console.error('Unable to load collector names from Clerk:', error);
    }
  }

  const namedRecords = visibleRecords.map((record) => ({
    ...record,
    collectorName: record.enteredByUserId ? collectors.get(record.enteredByUserId)?.name ?? null : null,
    collectorEmail: record.enteredByUserId ? collectors.get(record.enteredByUserId)?.email ?? record.enteredByEmail ?? null : record.enteredByEmail ?? null,
  }));

  return <AdminDashboard initialRecords={namedRecords} role={role} canReview={canReview} currentUserId={userId} superAdminConfigured={superAdminConfigured} />;
}
