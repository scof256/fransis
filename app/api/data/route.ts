import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { getCurrentAppUser } from '@/lib/auth';
import type { data_records } from '@/generated/prisma';

type DataRecordResponse = {
  id: string;
  createdAt: Date;
  enteredByUserId?: string;
  [key: string]: unknown;
};

export async function GET() {
  try {
    const { userId, canReview } = await getCurrentAppUser();
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const records = await prisma.data_records.findMany({
      orderBy: {
        created_at: 'asc',
      },
    });

    const data = records
      .map((row: data_records): DataRecordResponse => ({
        id: row.id,
        createdAt: row.created_at,
        ...(row.payload as any ?? {}),
      }))
      .filter((record: DataRecordResponse) => canReview || record.enteredByUserId === userId);

    return NextResponse.json(data);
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

    const body = await request.json();
    const id = Date.now().toString();

    const record = await prisma.data_records.create({
      data: {
        id,
        payload: {
          ...(body ?? {}),
          approvalStatus: 'pending',
          enteredByUserId: userId,
          enteredByEmail: email ?? null,
          enteredByRole: role,
          enteredAt: new Date().toISOString(),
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
