import { NextResponse } from 'next/server';
import { Pool } from 'pg';

const connectionString = process.env.PRISMA_DATABASE_URL;

const pool = connectionString
  ? new Pool({
      connectionString,
      ssl: connectionString.includes('sslmode=require') ? { rejectUnauthorized: false } : undefined,
    })
  : null;

async function ensureTable() {
  if (!pool) return;

  await pool.query(`
    CREATE TABLE IF NOT EXISTS public.data_records (
      id TEXT PRIMARY KEY,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      payload JSONB NOT NULL
    )
  `);
}

export async function GET() {
  if (!pool) {
    return NextResponse.json(
      { error: 'Database is not configured. Set PRISMA_DATABASE_URL.' },
      { status: 500 },
    );
  }

  try {
    await ensureTable();
    const result = await pool.query(
      'SELECT id, created_at AS "createdAt", payload FROM public.data_records ORDER BY created_at ASC',
    );

    const data = result.rows.map((row) => ({
      id: row.id,
      createdAt: row.createdAt,
      ...(row.payload ?? {}),
    }));

    return NextResponse.json(data);
  } catch (error) {
    console.error('Error loading data:', error);
    return NextResponse.json({ error: 'Failed to read data' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  if (!pool) {
    return NextResponse.json(
      { error: 'Database is not configured. Set PRISMA_DATABASE_URL.' },
      { status: 500 },
    );
  }

  try {
    await ensureTable();

    const body = await request.json();
    const id = Date.now().toString();

    const result = await pool.query(
      `
      INSERT INTO public.data_records (id, payload)
      VALUES ($1, $2::jsonb)
      RETURNING id, created_at AS "createdAt", payload
      `,
      [id, JSON.stringify(body ?? {})],
    );

    const record = result.rows[0];

    return NextResponse.json({
      success: true,
      record: {
        id: record.id,
        createdAt: record.createdAt,
        ...(record.payload ?? {}),
      },
    });
  } catch (error) {
    console.error('Error saving data:', error);
    return NextResponse.json({ error: 'Failed to save data' }, { status: 500 });
  }
}
