import AdminDashboard, { type DashboardRecord } from '@/components/AdminDashboard';
import prisma from '@/lib/prisma';
import { getCurrentAppUser } from '@/lib/auth';
import type { data_records } from '@/generated/prisma';

type RecordPayload = Omit<DashboardRecord, 'id' | 'createdAt'>;

export default async function DashboardPage() {
  const { userId, role, canReview } = await getCurrentAppUser();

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
    where: canReview ? undefined : { payload: { path: ['enteredByUserId'], equals: userId } },
    orderBy: { created_at: 'desc' },
  });
  const visibleRecords = records
    .map((record: data_records): DashboardRecord => ({
      id: record.id,
      createdAt: record.created_at.toISOString(),
      ...(record.payload as RecordPayload),
    }))
    .filter((record: DashboardRecord) => canReview || record.enteredByUserId === userId);

  return <AdminDashboard initialRecords={visibleRecords} role={role} canReview={canReview} />;
}
