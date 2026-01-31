# Quick Start Guide

Follow these steps to get your Catholic Prayer App up and running:

## Step 1: Start the Database

Make sure Docker Desktop is running, then:

```bash
docker-compose up -d
```

This starts a PostgreSQL database container. Wait about 10 seconds for it to fully initialize.

## Step 2: Verify Database is Running

```bash
docker-compose ps
```

You should see the `prayer-app-db` container running.

## Step 3: Seed the Database with Prayers

```bash
npm run seed
```

This will populate your database with traditional Catholic prayers like:
- Morning Offering
- Our Father
- Hail Mary
- Glory Be
- Apostles' Creed
- Guardian Angel Prayer
- And more!

## Step 4: Start the Development Server

```bash
npm run dev
```

## Step 5: Open the App

Navigate to [http://localhost:3000](http://localhost:3000)

You should see:
- Today's liturgical calendar information
- Saint of the day (if applicable)
- A prayer of the day
- Quick links to other sections

## Troubleshooting

### Database Connection Issues

If you see database connection errors:

1. Make sure Docker is running
2. Check if the database container is healthy:
   ```bash
   docker-compose logs postgres
   ```
3. Restart the container:
   ```bash
   docker-compose restart
   ```

### No Prayers Showing

If no prayers appear:

1. Make sure you ran the seed script: `npm run seed`
2. Check if prayers were added:
   ```bash
   docker exec -it prayer-app-db psql -U prayerapp -d prayer_app -c "SELECT COUNT(*) FROM prayers;"
   ```

### Liturgical Calendar Not Loading

The app uses an external API (calapi.inadiutorium.cz). If it's not loading:

1. Check your internet connection
2. The API might be temporarily down - the app will still work, just without liturgical data

## Next Steps

- Add more prayers to the database
- Explore the API routes at `/api/prayers`, `/api/liturgical/today`, `/api/saints/today`
- Customize the UI in the `components/` directory
- Add more pages (Rosary, Saints, Calendar, etc.)

## Stopping the App

To stop the development server: Press `Ctrl+C`

To stop the database:
```bash
docker-compose down
```

To stop and remove all data (reset):
```bash
docker-compose down -v
```

## Database Access

To access the PostgreSQL database directly:

```bash
docker exec -it prayer-app-db psql -U prayerapp -d prayer_app
```

Common queries:
```sql
-- View all prayers
SELECT * FROM prayers;

-- View all saints
SELECT * FROM saints;

-- View liturgical seasons
SELECT * FROM liturgical_seasons;
```

Type `\q` to exit psql.

