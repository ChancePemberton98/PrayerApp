# Liturgical Calendar Feature

## Overview

The Catholic Prayer App now includes a full liturgical calendar with a beautiful white and gold color scheme!

## Features

### 📅 Monthly Calendar View
- Full month grid showing all days
- Color-coded by liturgical colors (green, purple, white, red, rose)
- Shows feast day titles on each day
- Today's date highlighted with a gold ring
- Responsive design for all screen sizes

### 🎨 White & Gold Color Scheme
The entire app has been updated with an elegant white and gold theme:
- **Gold gradients** for headings and titles
- **Amber/yellow accents** throughout
- **White backgrounds** with gold borders
- **Liturgical colors** preserved for authenticity

### 🔍 Day Details
Click any day to see:
- Full celebration details
- Liturgical season information
- Rank of the celebration (Solemnity, Feast, Memorial, etc.)
- Liturgical color with visual indicators
- Beautiful modal popup with gold accents

### 🗓️ Navigation
- **Previous/Next Month** buttons
- **Today** button to jump to current date
- Smooth transitions between months
- Month and year display

## How to Use

### Access the Calendar

1. From the home page, click the **Calendar** quick link
2. Or navigate directly to `/calendar`

### Navigate the Calendar

- **Previous Month**: Click the "← Previous" button
- **Next Month**: Click the "Next →" button
- **Jump to Today**: Click the "Today" button
- **View Day Details**: Click on any day in the calendar

### Understanding the Colors

The calendar uses traditional liturgical colors:

- **Green** - Ordinary Time (growth in faith)
- **Purple/Violet** - Advent and Lent (preparation and penance)
- **White** - Christmas, Easter, and major feasts (joy and purity)
- **Red** - Passion Sunday, Good Friday, Pentecost, and martyrs
- **Rose** - Third Sunday of Advent and Fourth Sunday of Lent

### Day Detail Modal

When you click a day:
1. A modal popup appears with full details
2. Shows all celebrations for that day
3. Displays the liturgical season
4. Color-coded by liturgical color
5. Click outside or press × to close

## API Endpoints

### Get Month Data
```
GET /api/liturgical/month?year=2026&month=1
```

Returns:
```json
{
  "year": 2026,
  "month": 1,
  "days": {
    "2026-01-01": {
      "date": "2026-01-01",
      "season": "Christmas",
      "celebrations": [
        {
          "title": "Mary, Mother of God",
          "colour": "white",
          "rank": "Solemnity"
        }
      ],
      "weekday": "Thursday"
    }
  }
}
```

## Components

### CalendarGrid
- Displays the monthly calendar grid
- Handles day rendering with liturgical colors
- Shows mini celebration titles
- Highlights today's date
- Includes color legend

### DayDetail
- Modal popup for day details
- Shows full celebration information
- Displays liturgical season
- Beautiful gold-themed design
- Click-outside-to-close functionality

## Color Scheme Details

### Primary Colors
- **Gold/Amber**: `amber-500`, `amber-600`, `yellow-500`, `yellow-600`
- **White**: `white`, `amber-50`
- **Accents**: `amber-200`, `amber-300`, `amber-400`

### Gradients
- Headers: `from-amber-600 to-yellow-600`
- Buttons: `from-amber-500 to-yellow-500`
- Backgrounds: `from-amber-50 via-white to-amber-50`

### Borders
- Primary: `border-amber-200`, `border-amber-300`
- Highlights: `border-amber-400`
- Dark mode: `border-amber-900`

## Technical Details

### Data Source
- Uses the Catholic Calendar API (calapi.inadiutorium.cz)
- Fetches entire month at once for performance
- Caches data on client side
- Handles API errors gracefully

### Performance
- Lazy loads month data
- Only fetches when month changes
- Optimized rendering with React hooks
- Smooth animations and transitions

### Responsive Design
- Mobile-friendly grid layout
- Touch-friendly day buttons
- Responsive modal sizing
- Adapts to all screen sizes

## Future Enhancements

Potential additions:
- [ ] Year view showing all months
- [ ] Search for specific feast days
- [ ] Filter by liturgical season
- [ ] Export calendar to PDF
- [ ] Add to personal calendar (iCal)
- [ ] Show daily Mass readings
- [ ] Prayer suggestions for each day
- [ ] Saint biographies on feast days
- [ ] Customizable color themes

## Troubleshooting

### Calendar not loading
- Check internet connection (requires API access)
- Verify API endpoint is accessible
- Check browser console for errors

### Colors not showing
- Ensure liturgical color data is present
- Check CSS classes are loading
- Verify Tailwind configuration

### Modal not closing
- Click outside the modal
- Click the × button
- Press ESC key (if implemented)

## Screenshots

The calendar features:
- Clean, elegant white and gold design
- Clear liturgical color coding
- Easy-to-read day numbers
- Celebration titles on each day
- Today's date prominently highlighted
- Beautiful modal popups with full details

---

**Enjoy exploring the liturgical calendar!** 🙏✨

