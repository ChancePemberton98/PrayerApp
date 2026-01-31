import { query } from './db';

export interface Saint {
  id: number;
  name: string;
  feast_day: Date;
  biography: string | null;
  patronage: string[] | null;
  image_url: string | null;
  created_at: Date;
}

/**
 * Get saint by feast day (date)
 */
export async function getSaintByFeastDay(date: Date): Promise<Saint[]> {
  const month = date.getMonth() + 1;
  const day = date.getDate();
  
  const result = await query(
    `SELECT * FROM saints 
     WHERE EXTRACT(MONTH FROM feast_day) = $1 
     AND EXTRACT(DAY FROM feast_day) = $2`,
    [month, day]
  );
  return result.rows;
}

/**
 * Get all saints
 */
export async function getAllSaints(): Promise<Saint[]> {
  const result = await query('SELECT * FROM saints ORDER BY name');
  return result.rows;
}

/**
 * Get saint by ID
 */
export async function getSaintById(id: number): Promise<Saint | null> {
  const result = await query('SELECT * FROM saints WHERE id = $1', [id]);
  return result.rows[0] || null;
}

/**
 * Search saints by name
 */
export async function searchSaints(name: string): Promise<Saint[]> {
  const result = await query(
    'SELECT * FROM saints WHERE name ILIKE $1 ORDER BY name',
    [`%${name}%`]
  );
  return result.rows;
}

/**
 * Add a new saint
 */
export async function addSaint(saint: Omit<Saint, 'id' | 'created_at'>): Promise<Saint> {
  const result = await query(
    `INSERT INTO saints (name, feast_day, biography, patronage, image_url) 
     VALUES ($1, $2, $3, $4, $5) 
     RETURNING *`,
    [saint.name, saint.feast_day, saint.biography, saint.patronage, saint.image_url]
  );
  return result.rows[0];
}

