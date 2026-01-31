import { config } from 'dotenv';
import { resolve } from 'path';

// Load environment variables from .env.local
config({ path: resolve(__dirname, '../.env.local') });

import { query } from '../lib/db';

async function testDatabase() {
  try {
    console.log('Testing database connection...\n');
    
    // Test connection
    const result = await query('SELECT NOW()');
    console.log('✅ Database connected successfully!');
    console.log('Current time:', result.rows[0].now);
    
    // Count prayers
    const prayersCount = await query('SELECT COUNT(*) FROM prayers');
    console.log(`\n📖 Prayers in database: ${prayersCount.rows[0].count}`);
    
    // List all prayers
    const prayers = await query('SELECT id, title, category FROM prayers ORDER BY title');
    console.log('\nPrayers:');
    prayers.rows.forEach((prayer: any) => {
      console.log(`  ${prayer.id}. ${prayer.title} (${prayer.category})`);
    });
    
    // Count saints
    const saintsCount = await query('SELECT COUNT(*) FROM saints');
    console.log(`\n✝️ Saints in database: ${saintsCount.rows[0].count}`);
    
    // Count liturgical seasons
    const seasonsCount = await query('SELECT COUNT(*) FROM liturgical_seasons');
    console.log(`🌟 Liturgical seasons: ${seasonsCount.rows[0].count}`);
    
    // List liturgical seasons
    const seasons = await query('SELECT name, color FROM liturgical_seasons ORDER BY id');
    console.log('\nLiturgical Seasons:');
    seasons.rows.forEach((season: any) => {
      console.log(`  - ${season.name} (${season.color})`);
    });
    
    console.log('\n✅ All tests passed!');
    process.exit(0);
    
  } catch (error) {
    console.error('❌ Database test failed:', error);
    process.exit(1);
  }
}

testDatabase();

