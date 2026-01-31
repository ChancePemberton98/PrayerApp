import { NextResponse } from 'next/server';
import { getSaintByFeastDay } from '@/lib/saints';

export async function GET() {
  try {
    const today = new Date();
    const saints = await getSaintByFeastDay(today);

    return NextResponse.json({ saints });
  } catch (error) {
    console.error('Error fetching saints:', error);
    return NextResponse.json(
      { error: 'Failed to fetch saints' },
      { status: 500 }
    );
  }
}

