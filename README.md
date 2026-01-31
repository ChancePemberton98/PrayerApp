# Catholic Prayer App

A Next.js application that provides daily Catholic prayers based on the liturgical calendar, feast days, and saints of the day.

## Features

- 📅 **Liturgical Calendar Integration** - Displays current feast day, liturgical season, and celebrations
- 🙏 **Daily Prayers** - Prayer recommendations based on the liturgical calendar
- ✝️ **Saint of the Day** - Information about saints celebrated today
- 📖 **Prayer Library** - Searchable collection of Catholic prayers
- 📿 **Rosary Guide** - Daily rosary mysteries
- 🗄️ **PostgreSQL Database** - Stores prayers, saints, and liturgical data
- 🐳 **Docker Support** - Easy database setup with Docker

## Tech Stack

- **Frontend**: Next.js 15, React, TypeScript, Tailwind CSS
- **Database**: PostgreSQL (via Docker)
- **API**: Catholic Calendar API (calapi.inadiutorium.cz)
- **Libraries**: axios, date-fns, pg

## Prerequisites

- Node.js 18+
- Docker Desktop (for PostgreSQL)
- npm or yarn

## Getting Started

### 1. Start the PostgreSQL Database

```bash
docker-compose up -d
```

This will start a PostgreSQL container with the initial schema and data.

### 2. Install Dependencies

```bash
npm install
```

### 3. Set Up Environment Variables

The `.env.local` file is already created with:

```env
DATABASE_URL=postgresql://prayerapp:prayerapp123@localhost:5432/prayer_app
NEXT_PUBLIC_APP_NAME=Catholic Prayer App
```

### 4. Populate the Database with Sample Prayers

```bash
npm run seed
```

(Note: You'll need to create this script - see below)

### 5. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the app.

## Database Schema

The app uses the following main tables:

- **prayers** - Catholic prayers with categories
- **saints** - Saint information and feast days
- **feast_days** - Liturgical feast days
- **liturgical_seasons** - Advent, Lent, Easter, etc.
- **rosary_mysteries** - Daily rosary mysteries
- **prayer_categories** - Prayer categorization

## API Routes

- `GET /api/liturgical/today` - Get today's liturgical information
- `GET /api/prayers` - Get all prayers (supports ?category and ?search params)
- `GET /api/saints/today` - Get today's saint(s)

## Project Structure

```
├── app/
│   ├── api/              # API routes
│   ├── page.tsx          # Home page
│   └── layout.tsx        # Root layout
├── components/           # React components
│   ├── LiturgicalInfo.tsx
│   ├── SaintOfTheDay.tsx
│   └── PrayerOfTheDay.tsx
├── lib/                  # Utility functions
│   ├── db.ts            # Database connection
│   ├── prayers.ts       # Prayer queries
│   ├── saints.ts        # Saint queries
│   └── liturgical-calendar.ts  # Calendar API
├── database/
│   └── init.sql         # Database schema
└── docker-compose.yml   # PostgreSQL setup
```

## Docker Commands

```bash
# Start database
docker-compose up -d

# Stop database
docker-compose down

# View logs
docker-compose logs -f

# Reset database (WARNING: deletes all data)
docker-compose down -v
docker-compose up -d
```

## Adding Prayers

You can add prayers directly to the database or create a seed script. Example:

```sql
INSERT INTO prayers (title, content, category, is_traditional)
VALUES (
  'Morning Offering',
  'O Jesus, through the Immaculate Heart of Mary, I offer You my prayers, works, joys, and sufferings of this day...',
  'Morning Prayers',
  true
);
```

## Future Enhancements

- User authentication and favorites
- Prayer reminders/notifications
- Liturgy of the Hours
- Daily Mass readings
- Novena tracking
- Mobile app version
- Offline support

## License

MIT

## Credits

- Liturgical Calendar API: [calapi.inadiutorium.cz](https://calapi.inadiutorium.cz/)
- Built with Next.js and PostgreSQL
