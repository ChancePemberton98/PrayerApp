'use client';

import { useState } from 'react';

interface Celebration {
  title: string;
  colour: string;
  rank: string;
}

interface DayData {
  date: string;
  season: string;
  celebrations: Celebration[];
  weekday: string;
}

interface CalendarGridProps {
  year: number;
  month: number;
  daysData: { [key: string]: DayData };
  onDayClick: (date: string, data: DayData) => void;
}

export default function CalendarGrid({ year, month, daysData, onDayClick }: CalendarGridProps) {
  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  // Get the first day of the month and total days
  const firstDay = new Date(year, month - 1, 1).getDay();
  const daysInMonth = new Date(year, month, 0).getDate();

  // Create array of day numbers
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);
  const blanks = Array.from({ length: firstDay }, (_, i) => i);

  const getColorForLiturgicalColor = (color: string) => {
    const colorMap: { [key: string]: string } = {
      'green': 'bg-green-100 border-green-400',
      'purple': 'bg-purple-100 border-purple-400',
      'violet': 'bg-purple-100 border-purple-400',
      'white': 'bg-white border-amber-300',
      'red': 'bg-red-100 border-red-400',
      'rose': 'bg-pink-100 border-pink-400',
    };
    return colorMap[color?.toLowerCase()] || 'bg-gray-50 border-gray-300';
  };

  const getDayData = (day: number): DayData | null => {
    const dateStr = `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    return daysData[dateStr] || null;
  };

  const isToday = (day: number) => {
    const today = new Date();
    return today.getFullYear() === year && 
           today.getMonth() + 1 === month && 
           today.getDate() === day;
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 border-2 border-amber-200 dark:border-amber-900">
      <h2 className="text-3xl font-bold text-center mb-6 bg-gradient-to-r from-amber-600 to-yellow-600 bg-clip-text text-transparent">
        {monthNames[month - 1]} {year}
      </h2>

      {/* Days of week header */}
      <div className="grid grid-cols-7 gap-2 mb-2">
        {daysOfWeek.map((day) => (
          <div
            key={day}
            className="text-center font-semibold text-amber-700 dark:text-amber-400 py-2"
          >
            {day}
          </div>
        ))}
      </div>

      {/* Calendar grid */}
      <div className="grid grid-cols-7 gap-2">
        {/* Empty cells for days before month starts */}
        {blanks.map((blank) => (
          <div key={`blank-${blank}`} className="aspect-square" />
        ))}

        {/* Actual days */}
        {days.map((day) => {
          const dayData = getDayData(day);
          const mainCelebration = dayData?.celebrations?.[0];
          const colorClass = mainCelebration 
            ? getColorForLiturgicalColor(mainCelebration.colour)
            : 'bg-gray-50 border-gray-200';

          return (
            <button
              key={day}
              onClick={() => dayData && onDayClick(`${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`, dayData)}
              className={`aspect-square p-2 rounded-lg border-2 transition-all hover:shadow-lg hover:scale-105 ${colorClass} ${
                isToday(day) ? 'ring-4 ring-amber-400 ring-offset-2' : ''
              } ${dayData ? 'cursor-pointer' : 'cursor-default opacity-50'}`}
            >
              <div className="flex flex-col h-full">
                <span className={`text-sm font-bold ${isToday(day) ? 'text-amber-700' : 'text-gray-700'}`}>
                  {day}
                </span>
                {mainCelebration && (
                  <span className="text-xs text-gray-600 mt-1 line-clamp-2">
                    {mainCelebration.title}
                  </span>
                )}
              </div>
            </button>
          );
        })}
      </div>

      {/* Legend */}
      <div className="mt-6 pt-4 border-t border-gray-200 dark:border-gray-700">
        <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Liturgical Colors:</h3>
        <div className="flex flex-wrap gap-2 text-xs">
          <div className="flex items-center gap-1">
            <div className="w-4 h-4 bg-green-100 border-2 border-green-400 rounded"></div>
            <span className="text-gray-600 dark:text-gray-400">Green (Ordinary Time)</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-4 h-4 bg-purple-100 border-2 border-purple-400 rounded"></div>
            <span className="text-gray-600 dark:text-gray-400">Purple (Advent/Lent)</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-4 h-4 bg-white border-2 border-amber-300 rounded"></div>
            <span className="text-gray-600 dark:text-gray-400">White (Feasts)</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-4 h-4 bg-red-100 border-2 border-red-400 rounded"></div>
            <span className="text-gray-600 dark:text-gray-400">Red (Martyrs)</span>
          </div>
        </div>
      </div>
    </div>
  );
}

