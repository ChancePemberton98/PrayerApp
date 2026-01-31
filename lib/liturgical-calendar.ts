import axios from 'axios';
import { format } from 'date-fns';

export interface Saint {
  name: string;
  titles?: string[];
  feast_day?: string;
}

export interface Celebration {
  title: string;
  colour: string;
  rank: string;
  rank_num: number;
}

export interface LiturgicalDay {
  date: string;
  season: string;
  season_week: number;
  celebrations: Celebration[];
  weekday: string;
  saints?: Saint[];
}

/**
 * Fetches liturgical calendar data from the Catholic Calendar API
 * Using the Romcal API (https://romcal.js.org/)
 */
export async function getLiturgicalDay(date?: Date): Promise<LiturgicalDay | null> {
  try {
    const targetDate = date || new Date();
    const year = targetDate.getFullYear();
    const month = String(targetDate.getMonth() + 1).padStart(2, '0');
    const day = String(targetDate.getDate()).padStart(2, '0');
    
    // Using the Catholic Calendar API
    // Alternative: https://calapi.inadiutorium.cz/api/v0/en/calendars/default/{year}/{month}/{day}
    const apiUrl = `https://calapi.inadiutorium.cz/api/v0/en/calendars/default/${year}/${month}/${day}`;
    
    const response = await axios.get(apiUrl);
    
    if (response.data) {
      return response.data;
    }
    
    return null;
  } catch (error) {
    console.error('Error fetching liturgical calendar:', error);
    return null;
  }
}

/**
 * Get the saint of the day
 */
export async function getSaintOfTheDay(date?: Date): Promise<Saint[] | null> {
  const liturgicalDay = await getLiturgicalDay(date);
  
  if (liturgicalDay && liturgicalDay.celebrations) {
    // Extract saints from celebrations
    const saints: Saint[] = liturgicalDay.celebrations
      .filter(celebration => celebration.rank.includes('Memorial') || celebration.rank.includes('Feast'))
      .map(celebration => ({
        name: celebration.title,
        feast_day: liturgicalDay.date
      }));
    
    return saints.length > 0 ? saints : null;
  }
  
  return null;
}

/**
 * Get the current liturgical season
 */
export async function getCurrentLiturgicalSeason(date?: Date): Promise<string | null> {
  const liturgicalDay = await getLiturgicalDay(date);
  return liturgicalDay?.season || null;
}

/**
 * Get feast day information
 */
export async function getFeastDay(date?: Date): Promise<Celebration | null> {
  const liturgicalDay = await getLiturgicalDay(date);
  
  if (liturgicalDay && liturgicalDay.celebrations && liturgicalDay.celebrations.length > 0) {
    // Return the highest ranking celebration
    return liturgicalDay.celebrations[0];
  }
  
  return null;
}

/**
 * Format liturgical data for display
 */
export function formatLiturgicalInfo(liturgicalDay: LiturgicalDay): string {
  if (!liturgicalDay) return '';
  
  const parts: string[] = [];
  
  if (liturgicalDay.season) {
    parts.push(`Season: ${liturgicalDay.season}`);
  }
  
  if (liturgicalDay.celebrations && liturgicalDay.celebrations.length > 0) {
    const mainCelebration = liturgicalDay.celebrations[0];
    parts.push(`Celebration: ${mainCelebration.title}`);
    parts.push(`Rank: ${mainCelebration.rank}`);
  }
  
  return parts.join(' | ');
}

