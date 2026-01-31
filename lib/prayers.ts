import { query } from './db';

export interface Prayer {
  id: number;
  title: string;
  content: string;
  category: string | null;
  saint_id: number | null;
  feast_day_id: number | null;
  is_traditional: boolean;
  created_at: Date;
}

export interface PrayerWithDetails extends Prayer {
  saint_name?: string;
  feast_day_name?: string;
}

/**
 * Get all prayers
 */
export async function getAllPrayers(): Promise<Prayer[]> {
  const result = await query('SELECT * FROM prayers ORDER BY title');
  return result.rows;
}

/**
 * Get prayers by category
 */
export async function getPrayersByCategory(category: string): Promise<Prayer[]> {
  const result = await query(
    'SELECT * FROM prayers WHERE category = $1 ORDER BY title',
    [category]
  );
  return result.rows;
}

/**
 * Get prayers for a specific saint
 */
export async function getPrayersForSaint(saintId: number): Promise<PrayerWithDetails[]> {
  const result = await query(
    `SELECT p.*, s.name as saint_name 
     FROM prayers p 
     LEFT JOIN saints s ON p.saint_id = s.id 
     WHERE p.saint_id = $1 
     ORDER BY p.title`,
    [saintId]
  );
  return result.rows;
}

/**
 * Get prayers for a specific feast day
 */
export async function getPrayersForFeastDay(feastDayId: number): Promise<PrayerWithDetails[]> {
  const result = await query(
    `SELECT p.*, f.name as feast_day_name 
     FROM prayers p 
     LEFT JOIN feast_days f ON p.feast_day_id = f.id 
     WHERE p.feast_day_id = $1 
     ORDER BY p.title`,
    [feastDayId]
  );
  return result.rows;
}

/**
 * Get traditional prayers
 */
export async function getTraditionalPrayers(): Promise<Prayer[]> {
  const result = await query(
    'SELECT * FROM prayers WHERE is_traditional = true ORDER BY title'
  );
  return result.rows;
}

/**
 * Get prayer by ID
 */
export async function getPrayerById(id: number): Promise<Prayer | null> {
  const result = await query('SELECT * FROM prayers WHERE id = $1', [id]);
  return result.rows[0] || null;
}

/**
 * Add a new prayer
 */
export async function addPrayer(prayer: Omit<Prayer, 'id' | 'created_at'>): Promise<Prayer> {
  const result = await query(
    `INSERT INTO prayers (title, content, category, saint_id, feast_day_id, is_traditional) 
     VALUES ($1, $2, $3, $4, $5, $6) 
     RETURNING *`,
    [prayer.title, prayer.content, prayer.category, prayer.saint_id, prayer.feast_day_id, prayer.is_traditional]
  );
  return result.rows[0];
}

/**
 * Search prayers by keyword
 */
export async function searchPrayers(keyword: string): Promise<Prayer[]> {
  const result = await query(
    `SELECT * FROM prayers 
     WHERE title ILIKE $1 OR content ILIKE $1 
     ORDER BY title`,
    [`%${keyword}%`]
  );
  return result.rows;
}

