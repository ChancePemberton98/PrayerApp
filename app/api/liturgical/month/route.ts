import { NextResponse } from 'next/server';
import axios from 'axios';

// Helper function to get liturgical season
function getLiturgicalSeason(date: Date): string {
  const month = date.getMonth() + 1;
  const day = date.getDate();

  // Simplified liturgical season calculation
  if ((month === 12 && day >= 25) || month === 1 && day <= 13) {
    return 'Christmas';
  } else if (month === 2 || month === 3) {
    return 'Lent';
  } else if (month === 4 && day <= 20) {
    return 'Easter';
  } else if (month === 12 && day < 25) {
    return 'Advent';
  }
  return 'Ordinary Time';
}

// Helper function to get liturgical color
function getLiturgicalColor(season: string): string {
  const colorMap: { [key: string]: string } = {
    'Christmas': 'white',
    'Easter': 'white',
    'Lent': 'purple',
    'Advent': 'purple',
    'Ordinary Time': 'green'
  };
  return colorMap[season] || 'green';
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const year = searchParams.get('year') || new Date().getFullYear().toString();
    const month = searchParams.get('month') || (new Date().getMonth() + 1).toString();

    const yearNum = parseInt(year);
    const monthNum = parseInt(month);

    // Get the number of days in the month
    const daysInMonth = new Date(yearNum, monthNum, 0).getDate();

    // Fetch each day individually with timeout and fallback
    const daysData: { [key: string]: any } = {};
    const promises = [];

    for (let day = 1; day <= daysInMonth; day++) {
      const dayStr = String(day).padStart(2, '0');
      const monthStr = String(monthNum).padStart(2, '0');
      const dateKey = `${year}-${monthStr}-${dayStr}`;

      const apiUrl = `https://calapi.inadiutorium.cz/api/v0/en/calendars/default/${year}/${monthStr}/${dayStr}`;

      promises.push(
        axios.get(apiUrl, { timeout: 5000 })
          .then(response => {
            if (response.data) {
              daysData[dateKey] = response.data;
            }
          })
          .catch(err => {
            // Fallback: create basic liturgical data
            const date = new Date(yearNum, monthNum - 1, day);
            const season = getLiturgicalSeason(date);
            const colour = getLiturgicalColor(season);
            const weekdays = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

            daysData[dateKey] = {
              date: dateKey,
              season: season,
              season_week: 1,
              celebrations: [{
                title: `${weekdays[date.getDay()]} of ${season}`,
                colour: colour,
                rank: 'Feria',
                rank_num: 13
              }],
              weekday: weekdays[date.getDay()]
            };
          })
      );
    }

    // Wait for all requests to complete
    await Promise.all(promises);

    return NextResponse.json({
      year: yearNum,
      month: monthNum,
      days: daysData
    });

  } catch (error) {
    console.error('Error fetching liturgical month:', error);
    return NextResponse.json(
      { error: 'Failed to fetch liturgical calendar data' },
      { status: 500 }
    );
  }
}

