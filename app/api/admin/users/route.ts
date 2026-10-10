import { clerkClient } from '@clerk/nextjs/server';
import { NextResponse } from 'next/server';
import { getCurrentAppUser } from '@/lib/auth';
import { canAssignRole, resolveAppRole, type AppRole } from '@/lib/rbac';

const PAGE_SIZE = 25;

export async function GET(request: Request) {
  const actor = await getCurrentAppUser();
  if (!actor.userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  if (!actor.canManageUsers) return NextResponse.json({ error: 'Admin access required' }, { status: 403 });

  const params = new URL(request.url).searchParams;
  const page = Number(params.get('page') ?? 1);
  if (!Number.isSafeInteger(page) || page < 1 || page > 10000) {
    return NextResponse.json({ error: 'Invalid page' }, { status: 400 });
  }

  try {
    const result = await (await clerkClient()).users.getUserList({
      limit: PAGE_SIZE,
      offset: (page - 1) * PAGE_SIZE,
      orderBy: '-created_at',
    });
    const superAdminId = process.env.SUPER_ADMIN_CLERK_USER_ID?.trim();
    const users = result.data.map((user) => ({
      id: user.id,
      email: user.primaryEmailAddress?.emailAddress ?? null,
      name: [user.firstName, user.lastName].filter(Boolean).join(' ') || null,
      role: resolveAppRole(user.id, superAdminId, user.publicMetadata?.role),
      lastSignInAt: user.lastSignInAt,
    }));
    return NextResponse.json({ users, page, totalCount: result.totalCount }, { headers: { 'Cache-Control': 'no-store' } });
  } catch (error) {
    console.error('Unable to list Clerk users:', error);
    return NextResponse.json({ error: 'Unable to load users' }, { status: 502 });
  }
}

export async function PATCH(request: Request) {
  const actor = await getCurrentAppUser();
  if (!actor.userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  if (!actor.canManageUsers) return NextResponse.json({ error: 'Admin access required' }, { status: 403 });

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 });
  }
  const input = body && typeof body === 'object' && !Array.isArray(body) ? body as Record<string, unknown> : {};
  const targetId = input.userId;
  const nextRole = input.role;
  if (typeof targetId !== 'string' || !/^user_[A-Za-z0-9]+$/.test(targetId) ||
    (nextRole !== 'collector' && nextRole !== 'reviewer' && nextRole !== 'admin')) {
    return NextResponse.json({ error: 'A valid Clerk user ID and role are required' }, { status: 400 });
  }

  try {
    const client = await clerkClient();
    const target = await client.users.getUser(targetId);
    const superAdminId = process.env.SUPER_ADMIN_CLERK_USER_ID?.trim();
    const currentRole = resolveAppRole(target.id, superAdminId, target.publicMetadata?.role);
    if (!canAssignRole(actor.role, currentRole, nextRole, target.id === superAdminId)) {
      return NextResponse.json({ error: 'You cannot change this account to the requested role' }, { status: 403 });
    }
    if (currentRole === nextRole) {
      return NextResponse.json({ userId: target.id, role: currentRole });
    }

    const metadata = target.privateMetadata as Record<string, unknown>;
    const existingTrail = Array.isArray(metadata?.roleAuditTrail) ? metadata.roleAuditTrail : [];
    const changedAt = new Date().toISOString();
    await client.users.updateUserMetadata(target.id, {
      publicMetadata: { role: nextRole },
      privateMetadata: {
        roleAuditTrail: [
          ...existingTrail.slice(-9),
          { actorUserId: actor.userId, from: currentRole, to: nextRole, changedAt },
        ],
      },
    });
    console.info('Clerk user role changed', { actorUserId: actor.userId, targetUserId: target.id, from: currentRole, to: nextRole, changedAt });
    return NextResponse.json({ userId: target.id, role: nextRole as AppRole, changedAt });
  } catch (error) {
    console.error('Unable to update Clerk user role:', error);
    const status = (error as { status?: number })?.status === 404 ? 404 : 502;
    return NextResponse.json({ error: status === 404 ? 'User not found' : 'Unable to update user role' }, { status });
  }
}
