import { config } from 'dotenv';
import { resolve } from 'path';

// Load environment variables from .env.local
config({ path: resolve(__dirname, '../.env.local') });

import { getPool } from '../lib/db';

const prayers = [
  {
    title: 'Morning Offering',
    content: `O Jesus, through the Immaculate Heart of Mary,
I offer You my prayers, works, joys, and sufferings of this day
for all the intentions of Your Sacred Heart,
in union with the Holy Sacrifice of the Mass throughout the world,
for the salvation of souls, the reparation of sins,
the reunion of all Christians, and in particular for the intentions of the Holy Father this month.
Amen.`,
    category: 'Morning Prayers',
    is_traditional: true
  },
  {
    title: 'The Our Father',
    content: `Our Father, who art in heaven,
hallowed be thy name;
thy kingdom come;
thy will be done on earth as it is in heaven.
Give us this day our daily bread;
and forgive us our trespasses
as we forgive those who trespass against us;
and lead us not into temptation,
but deliver us from evil.
Amen.`,
    category: 'Traditional Prayers',
    is_traditional: true
  },
  {
    title: 'Hail Mary',
    content: `Hail Mary, full of grace, the Lord is with thee;
blessed art thou among women,
and blessed is the fruit of thy womb, Jesus.
Holy Mary, Mother of God,
pray for us sinners,
now and at the hour of our death.
Amen.`,
    category: 'Marian Prayers',
    is_traditional: true
  },
  {
    title: 'Glory Be',
    content: `Glory be to the Father, and to the Son, and to the Holy Spirit.
As it was in the beginning, is now, and ever shall be, world without end.
Amen.`,
    category: 'Traditional Prayers',
    is_traditional: true
  },
  {
    title: 'The Apostles\' Creed',
    content: `I believe in God, the Father almighty,
Creator of heaven and earth,
and in Jesus Christ, his only Son, our Lord,
who was conceived by the Holy Spirit,
born of the Virgin Mary,
suffered under Pontius Pilate,
was crucified, died and was buried;
he descended into hell;
on the third day he rose again from the dead;
he ascended into heaven,
and is seated at the right hand of God the Father almighty;
from there he will come to judge the living and the dead.
I believe in the Holy Spirit,
the holy catholic Church,
the communion of saints,
the forgiveness of sins,
the resurrection of the body,
and life everlasting.
Amen.`,
    category: 'Traditional Prayers',
    is_traditional: true
  },
  {
    title: 'Guardian Angel Prayer',
    content: `Angel of God, my guardian dear,
to whom God's love commits me here,
ever this day be at my side,
to light and guard, to rule and guide.
Amen.`,
    category: 'Traditional Prayers',
    is_traditional: true
  },
  {
    title: 'Prayer Before Meals',
    content: `Bless us, O Lord, and these Thy gifts,
which we are about to receive from Thy bounty,
through Christ our Lord.
Amen.`,
    category: 'Traditional Prayers',
    is_traditional: true
  },
  {
    title: 'Prayer After Meals',
    content: `We give Thee thanks, Almighty God,
for all Thy benefits,
who lives and reigns forever and ever.
Amen.`,
    category: 'Traditional Prayers',
    is_traditional: true
  },
  {
    title: 'Act of Contrition',
    content: `O my God, I am heartily sorry for having offended Thee,
and I detest all my sins because of Thy just punishments,
but most of all because they offend Thee, my God,
who art all good and deserving of all my love.
I firmly resolve with the help of Thy grace
to sin no more and to avoid the near occasion of sin.
Amen.`,
    category: 'Traditional Prayers',
    is_traditional: true
  },
  {
    title: 'Memorare',
    content: `Remember, O most gracious Virgin Mary,
that never was it known that anyone who fled to thy protection,
implored thy help, or sought thy intercession, was left unaided.
Inspired by this confidence, I fly unto thee,
O Virgin of virgins, my Mother.
To thee do I come, before thee I stand, sinful and sorrowful.
O Mother of the Word Incarnate, despise not my petitions,
but in thy mercy hear and answer me.
Amen.`,
    category: 'Marian Prayers',
    is_traditional: true
  }
];

async function seed() {
  const pool = getPool();
  
  try {
    console.log('Starting to seed database...');
    
    for (const prayer of prayers) {
      await pool.query(
        `INSERT INTO prayers (title, content, category, is_traditional)
         VALUES ($1, $2, $3, $4)
         ON CONFLICT DO NOTHING`,
        [prayer.title, prayer.content, prayer.category, prayer.is_traditional]
      );
      console.log(`✓ Added: ${prayer.title}`);
    }
    
    console.log('\n✅ Database seeded successfully!');
    console.log(`Added ${prayers.length} prayers`);
    
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  } finally {
    await pool.end();
  }
}

seed();

