import { NextResponse } from 'next/server';
import fs from 'fs/promises';
import path from 'path';

const dataDirectory = process.env.VERCEL ? '/tmp' : process.cwd();
const dataFilePath = path.join(dataDirectory, 'data.json');

export async function GET() {
  try {
    const data = await fs.readFile(dataFilePath, 'utf-8');
    return NextResponse.json(JSON.parse(data));
  } catch (error: any) {
    if (error.code === 'ENOENT') {
      return NextResponse.json([]);
    }
    return NextResponse.json({ error: 'Failed to read data' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    let existingData = [];
    try {
      const data = await fs.readFile(dataFilePath, 'utf-8');
      existingData = JSON.parse(data);
    } catch (error: any) {
      if (error.code !== 'ENOENT') {
        throw error;
      }
    }

    const newRecord = {
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      ...body,
    };

    existingData.push(newRecord);

    await fs.writeFile(dataFilePath, JSON.stringify(existingData, null, 2));

    return NextResponse.json({ success: true, record: newRecord });
  } catch (error) {
    console.error('Error saving data:', error);
    return NextResponse.json({ error: 'Failed to save data' }, { status: 500 });
  }
}
