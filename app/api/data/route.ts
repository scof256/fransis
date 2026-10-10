import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { getCurrentAppUser } from '@/lib/auth';
import { canReadAllRecords } from '@/lib/rbac';
import type { data_records } from '@/generated/prisma';

type DataRecordResponse = {
  id: string;
  createdAt: Date;
  enteredByUserId?: string;
  [key: string]: unknown;
};

const REVIEW_STATUSES = new Set(['pending', 'approved', 'rejected']);

export async function GET() {
  try {
    const { userId, role } = await getCurrentAppUser();
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const records = await prisma.data_records.findMany({
      where: canReadAllRecords(role) ? undefined : {
        payload: { path: ['enteredByUserId'], equals: userId },
      },
      orderBy: {
        created_at: 'asc',
      },
    });

    const data = records
      .map((row: data_records): DataRecordResponse => ({
        id: row.id,
        createdAt: row.created_at,
        ...(row.payload as any ?? {}),
      }));

    return NextResponse.json(data, { headers: { 'Cache-Control': 'no-store' } });
  } catch (error) {
    console.error('Error loading data:', error);
    return NextResponse.json({ error: 'Failed to read data' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const { userId, email, role } = await getCurrentAppUser();
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body: unknown = await request.json();
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return NextResponse.json({ error: 'A submission object is required' }, { status: 400 });
    }
    const submission = { ...body } as Record<string, unknown>;
    for (const key of ['id', 'createdAt', 'approvalStatus', 'enteredByUserId', 'enteredByEmail', 'enteredByRole', 'enteredAt', 'reviewedByUserId', 'reviewedByEmail', 'reviewedByRole', 'reviewedAt', 'auditTrail', 'auditVersion']) {
      delete submission[key];
    }
    const id = crypto.randomUUID();

    const record = await prisma.data_records.create({
      data: {
        id,
        payload: {
          ...submission,
          approvalStatus: 'pending',
          enteredByUserId: userId,
          enteredByEmail: email ?? null,
          enteredByRole: role,
          enteredAt: new Date().toISOString(),
          auditVersion: 1,
        },
      },
    });

    return NextResponse.json({
      success: true,
      record: {
        id: record.id,
        createdAt: record.created_at,
        ...(record.payload as any ?? {}),
      },
    });
  } catch (error) {
    console.error('Error saving data:', error);
    return NextResponse.json({ error: 'Failed to save data' }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  try {
    const { userId, email, role, canReview } = await getCurrentAppUser();
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    if (!canReview) {
      return NextResponse.json({ error: 'Reviewer access required' }, { status: 403 });
    }

    const body = await request.json();
    const id = typeof body?.id === 'string' ? body.id : '';
    const status = typeof body?.status === 'string' ? body.status : '';
    if (!id || !REVIEW_STATUSES.has(status)) {
      return NextResponse.json({ error: 'A valid record ID and review status are required' }, { status: 400 });
    }

    const existing = await prisma.data_records.findUnique({ where: { id } });
    if (!existing) {
      return NextResponse.json({ error: 'Record not found' }, { status: 404 });
    }

    const payload = existing.payload && typeof existing.payload === 'object' && !Array.isArray(existing.payload)
      ? existing.payload as Record<string, unknown>
      : {};
    const auditTrail = Array.isArray(payload.auditTrail) ? payload.auditTrail : [];
    const reviewedAt = new Date().toISOString();
    const record = await prisma.data_records.update({
      where: { id },
      data: {
        payload: {
          ...payload,
          approvalStatus: status,
          reviewedByUserId: userId,
          reviewedByEmail: email ?? null,
          reviewedByRole: role,
          reviewedAt,
          auditVersion: 1,
          auditTrail: [
            ...auditTrail,
            { action: `status:${status}`, actorUserId: userId, actorRole: role, occurredAt: reviewedAt },
          ],
        },
      },
    });

    return NextResponse.json({
      success: true,
      record: { id: record.id, createdAt: record.created_at, ...(record.payload as Record<string, unknown>) },
    });
  } catch (error) {
    console.error('Error reviewing data:', error);
    return NextResponse.json({ error: 'Failed to update review status' }, { status: 500 });
  }
}
