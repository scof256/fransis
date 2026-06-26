import Link from 'next/link';
import prisma from '@/lib/prisma';
import { getCurrentAppUser } from '@/lib/auth';
import type { data_records } from '@/generated/prisma';

type RecordPayload = {
  approvalStatus?: string;
  enteredByUserId?: string;
  enteredByEmail?: string | null;
  enteredByRole?: string;
  district?: string;
  county?: string;
  scenario?: string;
};

type VisibleRecord = {
  id: string;
  createdAt: Date;
  payload: RecordPayload;
};

export default async function DashboardPage() {
  const { userId, role, canReview } = await getCurrentAppUser();

  if (!userId) {
    return (
      <main className="min-h-screen pt-28 px-6 max-w-4xl mx-auto">
        <section className="rounded-[2rem] border border-white/10 bg-surface-container-lowest/70 p-10 text-center">
          <h1 className="text-4xl font-extrabold text-primary mb-4">Sign in to view your dashboard</h1>
          <p className="text-on-surface-variant mb-6">Every submission is tied to the signed-in account that entered it.</p>
        </section>
      </main>
    );
  }

  const records = await prisma.data_records.findMany({ orderBy: { created_at: 'desc' } });
  const visibleRecords = records
    .map((record: data_records): VisibleRecord => ({ id: record.id, createdAt: record.created_at, payload: record.payload as RecordPayload }))
    .filter((record: VisibleRecord) => canReview || record.payload.enteredByUserId === userId);
  const pending = visibleRecords.filter((record: VisibleRecord) => record.payload.approvalStatus === 'pending').length;
  const approved = visibleRecords.filter((record: VisibleRecord) => record.payload.approvalStatus === 'approved').length;
  const uniqueCollectors = new Set(visibleRecords.map((record: VisibleRecord) => record.payload.enteredByUserId).filter(Boolean)).size;

  return (
    <main className="min-h-screen pt-28 pb-20 px-6 max-w-7xl mx-auto">
      <div className="mb-10">
        <p className="text-xs font-bold tracking-[0.25em] uppercase text-secondary mb-3">{role} dashboard</p>
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tighter text-primary">Account-tracked field data</h1>
        <p className="text-on-surface-variant mt-3 max-w-3xl">
          Collectors see only their own submissions. Reviewers and admins can review all accounts and approve records.
        </p>
      </div>

      <section className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-10">
        {[['Visible records', visibleRecords.length], ['Pending approval', pending], ['Approved', approved], ['Collectors', uniqueCollectors]].map(([label, value]) => (
          <div key={label} className="rounded-2xl border border-white/10 bg-surface-container-lowest/70 p-6">
            <p className="text-xs font-bold uppercase tracking-widest text-on-surface-variant">{label}</p>
            <p className="text-4xl font-black text-secondary mt-3">{value}</p>
          </div>
        ))}
      </section>

      <section className="rounded-2xl border border-white/10 bg-surface-container-lowest/70 overflow-hidden">
        <div className="flex items-center justify-between p-6 border-b border-white/10">
          <h2 className="text-xl font-bold text-primary">Recent submissions</h2>
          <Link href="/data" className="text-xs font-bold uppercase tracking-widest text-secondary">Open data table</Link>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-white/10">
            <thead className="bg-surface-container-low">
              <tr>
                {['Status', 'Collector', 'Role', 'Location', 'Scenario', 'Entered'].map((heading) => (
                  <th key={heading} className="px-6 py-4 text-left text-xs font-bold uppercase tracking-widest text-on-surface-variant">{heading}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {visibleRecords.map((record: VisibleRecord) => (
                <tr key={record.id}>
                  <td className="px-6 py-4 text-sm font-bold text-secondary uppercase">{record.payload.approvalStatus ?? 'pending'}</td>
                  <td className="px-6 py-4 text-sm text-primary">{record.payload.enteredByEmail ?? record.payload.enteredByUserId ?? 'Unknown'}</td>
                  <td className="px-6 py-4 text-sm text-on-surface-variant">{record.payload.enteredByRole ?? 'collector'}</td>
                  <td className="px-6 py-4 text-sm text-on-surface-variant">{[record.payload.district, record.payload.county].filter(Boolean).join(', ') || '—'}</td>
                  <td className="px-6 py-4 text-sm text-on-surface-variant">{record.payload.scenario ?? '—'}</td>
                  <td className="px-6 py-4 text-sm text-on-surface-variant">{record.createdAt.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {visibleRecords.length === 0 && <p className="p-8 text-center text-on-surface-variant">No submissions are visible for this account yet.</p>}
        </div>
      </section>
    </main>
  );
}
