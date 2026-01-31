-- Catholic Prayer App Database Schema

-- Table for liturgical seasons
CREATE TABLE IF NOT EXISTS liturgical_seasons (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    color VARCHAR(50),
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Table for saints
CREATE TABLE IF NOT EXISTS saints (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    feast_day DATE NOT NULL,
    biography TEXT,
    patronage TEXT[],
    image_url VARCHAR(500),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Table for feast days
CREATE TABLE IF NOT EXISTS feast_days (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    date DATE NOT NULL,
    rank VARCHAR(100), -- Solemnity, Feast, Memorial, Optional Memorial
    liturgical_season_id INTEGER REFERENCES liturgical_seasons(id),
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Table for prayers
CREATE TABLE IF NOT EXISTS prayers (
    id SERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    content TEXT NOT NULL,
    category VARCHAR(100), -- e.g., 'Morning', 'Evening', 'Rosary', 'Novena'
    saint_id INTEGER REFERENCES saints(id),
    feast_day_id INTEGER REFERENCES feast_days(id),
    is_traditional BOOLEAN DEFAULT false,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Table for prayer categories
CREATE TABLE IF NOT EXISTS prayer_categories (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE,
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Table for rosary mysteries
CREATE TABLE IF NOT EXISTS rosary_mysteries (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    type VARCHAR(50) NOT NULL, -- Joyful, Sorrowful, Glorious, Luminous
    day_of_week INTEGER, -- 0=Sunday, 1=Monday, etc.
    mysteries TEXT[],
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Table for daily readings (optional - can be fetched from API)
CREATE TABLE IF NOT EXISTS daily_readings (
    id SERIAL PRIMARY KEY,
    date DATE NOT NULL UNIQUE,
    first_reading TEXT,
    responsorial_psalm TEXT,
    second_reading TEXT,
    gospel TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert initial liturgical seasons
INSERT INTO liturgical_seasons (name, color, description) VALUES
('Advent', 'Purple', 'Season of preparation for Christmas'),
('Christmas', 'White', 'Celebration of the birth of Jesus'),
('Ordinary Time', 'Green', 'Time for growth in faith'),
('Lent', 'Purple', 'Season of penance and preparation for Easter'),
('Easter', 'White', 'Celebration of the Resurrection'),
('Triduum', 'Various', 'Holy Thursday, Good Friday, Holy Saturday');

-- Insert some traditional prayers
INSERT INTO prayer_categories (name, description) VALUES
('Morning Prayers', 'Prayers to start the day'),
('Evening Prayers', 'Prayers to end the day'),
('Marian Prayers', 'Prayers to the Blessed Virgin Mary'),
('Traditional Prayers', 'Classic Catholic prayers'),
('Novenas', 'Nine-day prayer devotions'),
('Litanies', 'Prayer of invocations'),
('Chaplets', 'Prayer beads devotions');

-- Insert rosary mysteries
INSERT INTO rosary_mysteries (name, type, day_of_week, mysteries) VALUES
('Joyful Mysteries', 'Joyful', 1, ARRAY['The Annunciation', 'The Visitation', 'The Nativity', 'The Presentation', 'Finding Jesus in the Temple']),
('Joyful Mysteries', 'Joyful', 6, ARRAY['The Annunciation', 'The Visitation', 'The Nativity', 'The Presentation', 'Finding Jesus in the Temple']),
('Sorrowful Mysteries', 'Sorrowful', 2, ARRAY['The Agony in the Garden', 'The Scourging at the Pillar', 'The Crowning with Thorns', 'The Carrying of the Cross', 'The Crucifixion']),
('Sorrowful Mysteries', 'Sorrowful', 5, ARRAY['The Agony in the Garden', 'The Scourging at the Pillar', 'The Crowning with Thorns', 'The Carrying of the Cross', 'The Crucifixion']),
('Glorious Mysteries', 'Glorious', 0, ARRAY['The Resurrection', 'The Ascension', 'The Descent of the Holy Spirit', 'The Assumption', 'The Coronation of Mary']),
('Glorious Mysteries', 'Glorious', 3, ARRAY['The Resurrection', 'The Ascension', 'The Descent of the Holy Spirit', 'The Assumption', 'The Coronation of Mary']),
('Luminous Mysteries', 'Luminous', 4, ARRAY['The Baptism of Jesus', 'The Wedding at Cana', 'The Proclamation of the Kingdom', 'The Transfiguration', 'The Institution of the Eucharist']);

-- Create indexes for better performance
CREATE INDEX idx_saints_feast_day ON saints(feast_day);
CREATE INDEX idx_feast_days_date ON feast_days(date);
CREATE INDEX idx_prayers_category ON prayers(category);
CREATE INDEX idx_prayers_saint_id ON prayers(saint_id);
CREATE INDEX idx_prayers_feast_day_id ON prayers(feast_day_id);
CREATE INDEX idx_daily_readings_date ON daily_readings(date);

