import { NextResponse } from 'next/server';
import { getLiturgicalDay, getSaintOfTheDay, getCurrentLiturgicalSeason, getFeastDay } from '@/lib/liturgical-calendar';

export async function GET() {
  try {
    const today = new Date();
    
    const [liturgicalDay, saints, season, feastDay] = await Promise.all([
      getLiturgicalDay(today),
      getSaintOfTheDay(today),
      getCurrentLiturgicalSeason(today),
      getFeastDay(today)
    ]);

    return NextResponse.json({
      date: today.toISOString(),
      liturgicalDay,
      saints,
      season,
      feastDay
    });
  } catch (error) {
    console.error('Error fetching liturgical data:', error);
    return NextResponse.json(
      { error: 'Failed to fetch liturgical data' },
      { status: 500 }
    );
  }
}

