import { NextResponse } from 'next/server';
import { getAllPrayers, getPrayersByCategory, searchPrayers } from '@/lib/prayers';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get('category');
    const search = searchParams.get('search');

    let prayers;

    if (search) {
      prayers = await searchPrayers(search);
    } else if (category) {
      prayers = await getPrayersByCategory(category);
    } else {
      prayers = await getAllPrayers();
    }

    return NextResponse.json({ prayers });
  } catch (error) {
    console.error('Error fetching prayers:', error);
    return NextResponse.json(
      { error: 'Failed to fetch prayers' },
      { status: 500 }
    );
  }
}

