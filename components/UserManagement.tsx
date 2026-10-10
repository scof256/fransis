'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import type { AppRole } from '@/lib/rbac';

type ManagedUser = {
  id: string;
  email: string | null;
  name: string | null;
  role: AppRole;
  lastSignInAt: number | null;
};

export default function UserManagement({ actorRole }: { actorRole: AppRole }) {
  const [users, setUsers] = useState<ManagedUser[]>([]);
  const [selectedRoles, setSelectedRoles] = useState<Record<string, AppRole>>({});
  const [page, setPage] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [savingId, setSavingId] = useState<string | null>(null);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  useEffect(() => {
    const controller = new AbortController();
    const load = async () => {
      setLoading(true);
      setError('');
      try {
        const response = await fetch(`/api/admin/users?page=${page}`, { signal: controller.signal });
        const result = await response.json();
        if (!response.ok) throw new Error(result.error ?? 'Unable to load users');
        setUsers(result.users);
        setTotalCount(result.totalCount);
        setSelectedRoles(Object.fromEntries(result.users.map((user: ManagedUser) => [user.id, user.role])));
      } catch (loadError) {
        if (!controller.signal.aborted) setError(loadError instanceof Error ? loadError.message : 'Unable to load users');
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    };
    void load();
    return () => controller.abort();
  }, [page]);

  const saveRole = async (user: ManagedUser) => {
    const nextRole = selectedRoles[user.id];
    if (!nextRole || nextRole === user.role) return;
    setSavingId(user.id);
    setError('');
    setNotice('');
    try {
      const response = await fetch('/api/admin/users', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: user.id, role: nextRole }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error ?? 'Unable to save role');
      setUsers((current) => current.map((item) => item.id === user.id ? { ...item, role: result.role } : item));
      setNotice(`Updated ${user.email ?? user.id} to ${result.role}.`);
    } catch (saveError) {
      setError(saveError instanceof Error ? saveError.message : 'Unable to save role');
    } finally {
      setSavingId(null);
    }
  };

  const lastPage = Math.max(1, Math.ceil(totalCount / 25));
  const assignableRoles: AppRole[] = actorRole === 'super_admin' ? ['collector', 'reviewer', 'admin'] : ['collector', 'reviewer'];

  return (
    <main className="mx-auto min-h-screen max-w-6xl px-4 pb-24 pt-28 sm:px-6">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="mb-2 text-xs font-bold uppercase tracking-widest text-secondary">Access control</p>
          <h1 className="text-4xl font-extrabold text-primary">Manage users</h1>
          <p className="mt-3 text-on-surface-variant">Roles are stored in Clerk. The configured super admin account cannot be reassigned here.</p>
        </div>
        <Link href="/dashboard" className="rounded-xl border border-white/10 px-5 py-3 text-sm font-bold text-primary">Back to dashboard</Link>
      </div>

      {error && <p role="alert" className="mb-4 rounded-xl border border-rose-300/30 bg-rose-300/10 p-4 text-rose-200">{error}</p>}
      {notice && <p role="status" className="mb-4 rounded-xl border border-emerald-300/30 bg-emerald-300/10 p-4 text-emerald-200">{notice}</p>}
      {loading ? <p className="text-on-surface-variant">Loading users…</p> : (
        <div className="space-y-3">
          {users.map((user) => {
            const editable = user.role !== 'super_admin' && (actorRole === 'super_admin' || user.role !== 'admin');
            return (
              <article key={user.id} className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-surface-container-low p-5 md:flex-row md:items-center md:justify-between">
                <div className="min-w-0">
                  <h2 className="break-words font-bold text-primary">{user.name || user.email || user.id}</h2>
                  {user.name && <p className="break-words text-sm text-on-surface-variant">{user.email ?? 'No email'}</p>}
                  <p className="break-all font-mono text-xs text-on-surface-variant">{user.id}</p>
                  <p className="mt-1 text-xs text-on-surface-variant">Current role: {user.role.replace('_', ' ')}</p>
                </div>
                {editable ? (
                  <div className="flex flex-wrap items-center gap-2">
                    <label htmlFor={`role-${user.id}`} className="sr-only">Role for {user.email ?? user.id}</label>
                    <select id={`role-${user.id}`} value={selectedRoles[user.id] ?? user.role} onChange={(event) => setSelectedRoles((current) => ({ ...current, [user.id]: event.target.value as AppRole }))} className="rounded-xl border border-white/10 bg-surface-container-high px-4 py-3 text-primary">
                      {assignableRoles.map((role) => <option key={role} value={role}>{role}</option>)}
                    </select>
                    <button type="button" disabled={savingId === user.id || (selectedRoles[user.id] ?? user.role) === user.role} onClick={() => saveRole(user)} className="rounded-xl bg-secondary px-5 py-3 text-sm font-bold text-on-secondary disabled:opacity-50">
                      {savingId === user.id ? 'Saving…' : 'Save role'}
                    </button>
                  </div>
                ) : <span className="text-sm text-on-surface-variant">Protected account</span>}
              </article>
            );
          })}
          {users.length === 0 && <p className="rounded-xl border border-white/10 p-8 text-on-surface-variant">No users found.</p>}
        </div>
      )}

      <nav aria-label="User pages" className="mt-8 flex items-center justify-between text-sm text-primary">
        <button type="button" disabled={page === 1 || loading} onClick={() => setPage((current) => current - 1)} className="rounded-xl border border-white/10 px-5 py-3 disabled:opacity-40">Previous</button>
        <span>Page {page} of {lastPage} · {totalCount} users</span>
        <button type="button" disabled={page >= lastPage || loading} onClick={() => setPage((current) => current + 1)} className="rounded-xl border border-white/10 px-5 py-3 disabled:opacity-40">Next</button>
      </nav>
    </main>
  );
}
