'use client';

import { Fragment, useMemo, useState } from 'react';
import Link from 'next/link';
import { Check, ChevronDown, ChevronUp, Download, RotateCcw, Search, ShieldCheck, X } from 'lucide-react';
import type { AppRole } from '@/lib/auth';

type ReviewStatus = 'pending' | 'approved' | 'rejected';

export type DashboardRecord = {
  id: string;
  createdAt: string;
  approvalStatus?: ReviewStatus;
  enteredByUserId?: string;
  enteredByEmail?: string | null;
  collectorName?: string | null;
  collectorEmail?: string | null;
  enteredByRole?: string;
  enteredAt?: string;
  district?: string;
  county?: string;
  subCounty?: string;
  outletId?: string;
  facilityName?: string;
  interviewerCode?: string;
  scenario?: string;
  reviewedByEmail?: string | null;
  reviewedAt?: string;
  [key: string]: unknown;
};

type Props = {
  initialRecords: DashboardRecord[];
  role: AppRole;
  canReview: boolean;
  currentUserId: string;
  superAdminConfigured: boolean;
};

function formatValue(value: unknown): string {
  if (value === null || value === undefined || value === '') return '—';
  if (Array.isArray(value)) return value.map(formatValue).join(', ');
  if (typeof value === 'object') return JSON.stringify(value);
  return String(value);
}

function RecordFields({ record }: { record: DashboardRecord }) {
  return (
    <dl className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {Object.entries(record).map(([key, value]) => (
        <div key={key} className="min-w-0 rounded-xl border border-white/5 bg-surface-container-high p-3">
          <dt className="mb-1 break-words text-xs font-bold text-on-surface-variant">{key}</dt>
          <dd className="break-words text-sm text-primary">{formatValue(value)}</dd>
        </div>
      ))}
    </dl>
  );
}

function CollectorIdentity({ record }: { record: DashboardRecord }) {
  const email = record.collectorEmail || record.enteredByEmail;
  const name = record.collectorName || email || 'Unknown collector';
  return (
    <div className="min-w-0">
      <p className="break-words font-semibold text-primary">{name}</p>
      {record.collectorName && email && <p className="mt-1 break-all text-xs text-on-surface-variant">{email}</p>}
    </div>
  );
}

const STATUS_STYLES: Record<ReviewStatus, string> = {
  pending: 'border-amber-300/30 bg-amber-300/10 text-amber-200',
  approved: 'border-emerald-300/30 bg-emerald-300/10 text-emerald-200',
  rejected: 'border-rose-300/30 bg-rose-300/10 text-rose-200',
};

export default function AdminDashboard({ initialRecords, role, canReview, currentUserId, superAdminConfigured }: Props) {
  const [records, setRecords] = useState(initialRecords);
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState<'all' | ReviewStatus>('all');
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [error, setError] = useState('');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const filteredRecords = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return records.filter((record) => {
      const recordStatus = record.approvalStatus ?? 'pending';
      const matchesStatus = status === 'all' || recordStatus === status;
      const searchable = [record.id, record.outletId, record.facilityName, record.interviewerCode, record.collectorName, record.collectorEmail, record.enteredByEmail,
        record.enteredByUserId, record.district, record.county, record.subCounty, record.scenario]
        .filter(Boolean).join(' ').toLowerCase();
      return matchesStatus && (!normalizedQuery || searchable.includes(normalizedQuery));
    });
  }, [query, records, status]);

  const counts = useMemo(() => ({
    total: records.length,
    pending: records.filter((record) => (record.approvalStatus ?? 'pending') === 'pending').length,
    approved: records.filter((record) => record.approvalStatus === 'approved').length,
    rejected: records.filter((record) => record.approvalStatus === 'rejected').length,
    collectors: new Set(records.map((record) => record.enteredByUserId).filter(Boolean)).size,
  }), [records]);

  const updateStatus = async (id: string, nextStatus: ReviewStatus) => {
    setUpdatingId(id);
    setError('');
    try {
      const response = await fetch('/api/data', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, status: nextStatus }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error ?? 'Unable to update this record');
      setRecords((current) => current.map((record) => record.id === id ? { ...record, ...result.record } : record));
    } catch (updateError) {
      setError(updateError instanceof Error ? updateError.message : 'Unable to update this record');
    } finally {
      setUpdatingId(null);
    }
  };

  const exportCsv = () => {
    const headers = Array.from(new Set(filteredRecords.flatMap((record) => Object.keys(record))));
    const escapeCell = (value: unknown) => {
      const text = formatValue(value);
      const safeText = /^[=+@\-\t\r]/.test(text) ? `'${text}` : text;
      return `"${safeText.replace(/"/g, '""')}"`;
    };
    const csv = [headers.join(','), ...filteredRecords.map((record) => headers.map((header) => escapeCell(record[header])).join(','))].join('\n');
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = `investigator-audit-${new Date().toISOString().slice(0, 10)}.csv`;
    anchor.click();
    URL.revokeObjectURL(url);
  };

  return (
    <main className="min-h-screen pt-24 pb-20 px-4 sm:px-6 max-w-7xl mx-auto">
      <header className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-secondary">{role.replace('_', ' ')} control centre</p>
          <h1 className="text-4xl font-extrabold tracking-tighter text-primary md:text-5xl">Field operations dashboard</h1>
          <p className="mt-3 max-w-3xl text-on-surface-variant">Monitor account-attributed submissions, review data quality, and export an auditable operational dataset.</p>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:flex">
          <Link href="/data" className="flex min-h-12 items-center justify-center rounded-xl border border-white/10 px-4 text-center text-xs font-bold uppercase tracking-wider text-primary hover:bg-white/5 sm:px-5 sm:tracking-widest">Detailed data</Link>
          {(role === 'admin' || role === 'super_admin') && <Link href="/admin/users" className="flex min-h-12 items-center justify-center rounded-xl border border-white/10 px-4 text-center text-xs font-bold uppercase tracking-wider text-primary hover:bg-white/5 sm:px-5 sm:tracking-widest">Manage users</Link>}
          <button type="button" onClick={exportCsv} className="flex min-h-12 items-center justify-center gap-2 rounded-xl bg-secondary px-4 text-xs font-bold uppercase tracking-wider text-on-secondary sm:px-5 sm:tracking-widest">
            <Download className="h-4 w-4" /> Export view
          </button>
        </div>
      </header>

      <section aria-label="Account access" className="mb-8 rounded-2xl border border-white/10 bg-surface-container-lowest/70 p-5 text-sm text-on-surface-variant">
        <p>Signed in as <strong className="text-primary">{role.replace('_', ' ')}</strong>. Your Clerk user ID is <code className="break-all text-secondary">{currentUserId}</code>.</p>
        <p className="mt-2">
          {role === 'super_admin' ? 'Super admin access is active for this account.' : superAdminConfigured ?
            'This account does not match the configured super admin account.' :
            'No super admin account is configured for this deployment.'}
        </p>
      </section>

      <section aria-label="Submission summary" className="mb-8 grid grid-cols-2 gap-4 lg:grid-cols-5">
        {([['Total', counts.total], ['Pending', counts.pending], ['Approved', counts.approved], ['Rejected', counts.rejected], ['Collectors', counts.collectors]] as const).map(([label, value]) => (
          <article key={label} className="rounded-2xl border border-white/10 bg-surface-container-lowest/70 p-5">
            <p className="text-xs font-bold uppercase tracking-widest text-on-surface-variant">{label}</p>
            <p className="mt-2 text-3xl font-black text-secondary">{value}</p>
          </article>
        ))}
      </section>

      <section className="overflow-hidden rounded-2xl border border-white/10 bg-surface-container-lowest/70">
        <div className="flex flex-col gap-4 border-b border-white/10 p-5 md:flex-row md:items-center md:justify-between">
          <div className="relative min-w-0 flex-1 md:max-w-xl">
            <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-on-surface-variant" aria-hidden="true" />
            <label htmlFor="dashboard-search" className="sr-only">Search submissions</label>
            <input id="dashboard-search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search collector, outlet, location, scenario or record ID" className="w-full rounded-xl border border-white/10 bg-surface-container-low py-3 pl-11 pr-4 text-sm text-primary outline-none focus:border-secondary" />
          </div>
          <div className="flex flex-wrap gap-2" aria-label="Filter by review status">
            {(['all', 'pending', 'approved', 'rejected'] as const).map((option) => (
              <button key={option} type="button" onClick={() => setStatus(option)} aria-pressed={status === option} className={`rounded-lg px-4 py-2 text-xs font-bold uppercase tracking-wider ${status === option ? 'bg-secondary text-on-secondary' : 'bg-white/5 text-on-surface-variant hover:bg-white/10'}`}>{option}</button>
            ))}
          </div>
        </div>

        {error && <p role="alert" className="border-b border-rose-300/20 bg-rose-300/10 px-6 py-3 text-sm text-rose-200">{error}</p>}
        <div className="grid gap-3 p-3 md:hidden">
          {filteredRecords.map((record) => {
            const recordStatus = record.approvalStatus ?? 'pending';
            return (
              <article key={record.id} className="rounded-xl border border-white/10 bg-surface-container-low p-4">
                <div className="mb-4 flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="truncate font-semibold text-primary">{record.outletId ?? 'No outlet ID'}</p>
                    <div className="mt-1 text-xs"><CollectorIdentity record={record} /></div>
                  </div>
                  <span className={`shrink-0 rounded-full border px-2.5 py-1 text-[10px] font-bold uppercase ${STATUS_STYLES[recordStatus]}`}>{recordStatus}</span>
                </div>
                <dl className="grid grid-cols-2 gap-3 text-sm">
                  <div><dt className="text-[10px] font-bold uppercase tracking-wider text-on-surface-variant">Location</dt><dd className="mt-1 text-primary">{[record.district, record.county].filter(Boolean).join(', ') || '—'}</dd></div>
                  <div><dt className="text-[10px] font-bold uppercase tracking-wider text-on-surface-variant">Scenario</dt><dd className="mt-1 text-primary">{record.scenario ? `Scenario ${record.scenario}` : '—'}</dd></div>
                  <div className="col-span-2"><dt className="text-[10px] font-bold uppercase tracking-wider text-on-surface-variant">Submitted (UTC)</dt><dd className="mt-1 text-primary">{new Date(record.enteredAt ?? record.createdAt).toLocaleString(undefined, { timeZone: 'UTC', timeZoneName: 'short' })}</dd></div>
                </dl>
                <button type="button" onClick={() => setExpandedId(expandedId === record.id ? null : record.id)} aria-expanded={expandedId === record.id} className="mt-4 flex min-h-11 w-full items-center justify-center gap-2 rounded-lg border border-white/10 text-xs font-bold text-secondary">
                  {expandedId === record.id ? <>Hide all fields <ChevronUp className="h-4 w-4" /></> : <>View all fields <ChevronDown className="h-4 w-4" /></>}
                </button>
                {expandedId === record.id && <div className="mt-3"><RecordFields record={record} /></div>}
                {canReview ? (
                  <div className="mt-4 grid grid-cols-3 gap-2 border-t border-white/10 pt-4">
                    <button type="button" disabled={updatingId === record.id || recordStatus === 'approved'} onClick={() => updateStatus(record.id, 'approved')} className="flex min-h-11 items-center justify-center gap-1 rounded-lg border border-emerald-300/20 text-xs font-bold text-emerald-200 disabled:opacity-30"><Check className="h-4 w-4" /> Approve</button>
                    <button type="button" disabled={updatingId === record.id || recordStatus === 'rejected'} onClick={() => updateStatus(record.id, 'rejected')} className="flex min-h-11 items-center justify-center gap-1 rounded-lg border border-rose-300/20 text-xs font-bold text-rose-200 disabled:opacity-30"><X className="h-4 w-4" /> Reject</button>
                    <button type="button" disabled={updatingId === record.id || recordStatus === 'pending'} onClick={() => updateStatus(record.id, 'pending')} className="flex min-h-11 items-center justify-center gap-1 rounded-lg border border-amber-300/20 text-xs font-bold text-amber-200 disabled:opacity-30"><RotateCcw className="h-4 w-4" /> Reset</button>
                  </div>
                ) : <p className="mt-4 flex items-center gap-2 border-t border-white/10 pt-4 text-xs text-on-surface-variant"><ShieldCheck className="h-4 w-4" /> Read only</p>}
              </article>
            );
          })}
        </div>
        <div className="hidden overflow-x-auto md:block">
          <table className="min-w-full divide-y divide-white/10">
            <thead className="bg-surface-container-low">
              <tr>{['Status', 'Collector / account', 'Outlet / location', 'Scenario', 'Submitted (UTC)', 'Review'].map((heading) => <th key={heading} scope="col" className="px-5 py-4 text-left text-xs font-bold uppercase tracking-widest text-on-surface-variant">{heading}</th>)}</tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {filteredRecords.map((record) => {
                const recordStatus = record.approvalStatus ?? 'pending';
                return (
                  <Fragment key={record.id}>
                  <tr className="align-top hover:bg-white/[0.025]">
                    <td className="px-5 py-4"><span className={`inline-flex rounded-full border px-3 py-1 text-xs font-bold uppercase ${STATUS_STYLES[recordStatus]}`}>{recordStatus}</span></td>
                    <td className="px-5 py-4 text-sm"><CollectorIdentity record={record} /></td>
                    <td className="px-5 py-4 text-sm"><p className="font-semibold text-primary">{record.outletId ?? 'No outlet ID'}</p><p className="mt-1 text-on-surface-variant">{[record.district, record.county, record.subCounty].filter(Boolean).join(', ') || 'Location unavailable'}</p></td>
                    <td className="px-5 py-4 text-sm text-on-surface-variant">{record.scenario ? `Scenario ${record.scenario}` : '—'}</td>
                    <td className="whitespace-nowrap px-5 py-4 text-sm text-on-surface-variant">{new Date(record.enteredAt ?? record.createdAt).toLocaleString(undefined, { timeZone: 'UTC', timeZoneName: 'short' })}</td>
                    <td className="px-5 py-4">
                      <button type="button" onClick={() => setExpandedId(expandedId === record.id ? null : record.id)} aria-expanded={expandedId === record.id} className="mb-2 flex items-center gap-1 text-xs font-bold text-secondary">
                        {expandedId === record.id ? <>Hide fields <ChevronUp className="h-4 w-4" /></> : <>All fields <ChevronDown className="h-4 w-4" /></>}
                      </button>
                      {canReview ? <div className="flex gap-2">
                        <button type="button" disabled={updatingId === record.id || recordStatus === 'approved'} onClick={() => updateStatus(record.id, 'approved')} aria-label={`Approve record ${record.id}`} className="rounded-lg border border-emerald-300/20 p-2 text-emerald-200 hover:bg-emerald-300/10 disabled:opacity-30"><Check className="h-4 w-4" /></button>
                        <button type="button" disabled={updatingId === record.id || recordStatus === 'rejected'} onClick={() => updateStatus(record.id, 'rejected')} aria-label={`Reject record ${record.id}`} className="rounded-lg border border-rose-300/20 p-2 text-rose-200 hover:bg-rose-300/10 disabled:opacity-30"><X className="h-4 w-4" /></button>
                        <button type="button" disabled={updatingId === record.id || recordStatus === 'pending'} onClick={() => updateStatus(record.id, 'pending')} aria-label={`Return record ${record.id} to pending`} className="rounded-lg border border-amber-300/20 p-2 text-amber-200 hover:bg-amber-300/10 disabled:opacity-30"><RotateCcw className="h-4 w-4" /></button>
                      </div> : <span className="inline-flex items-center gap-2 text-xs text-on-surface-variant"><ShieldCheck className="h-4 w-4" /> Read only</span>}
                    </td>
                  </tr>
                  {expandedId === record.id && <tr><td colSpan={6} className="px-5 py-5"><RecordFields record={record} /></td></tr>}
                  </Fragment>
                );
              })}
            </tbody>
          </table>
        </div>
        {filteredRecords.length === 0 && <p className="p-10 text-center text-on-surface-variant">No submissions match the selected filters.</p>}
      </section>
    </main>
  );
}
