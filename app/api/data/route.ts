import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET() {
  try {
    const records = await prisma.data_records.findMany({
      orderBy: {
        created_at: 'asc',
      },
    });

    const data = records.map((row) => ({
      id: row.id,
      createdAt: row.created_at,
      ...(row.payload as any ?? {}),
    }));

    return NextResponse.json(data);
  } catch (error) {
    console.error('Error loading data:', error);
    return NextResponse.json({ error: 'Failed to read data' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const id = Date.now().toString();

    const record = await prisma.data_records.create({
      data: {
        id,
        payload: body ?? {},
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
