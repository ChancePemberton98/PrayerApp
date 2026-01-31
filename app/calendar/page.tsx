'use client';

import { useEffect, useState } from 'react';
import CalendarGrid from '@/components/CalendarGrid';
import DayDetail from '@/components/DayDetail';
import Link from 'next/link';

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

interface MonthData {
  year: number;
  month: number;
  days: { [key: string]: DayData };
}

export default function CalendarPage() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [monthData, setMonthData] = useState<MonthData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedDay, setSelectedDay] = useState<{ date: string; data: DayData } | null>(null);

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth() + 1;

  useEffect(() => {
    fetchMonthData(year, month);
  }, [year, month]);

  async function fetchMonthData(year: number, month: number) {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(`/api/liturgical/month?year=${year}&month=${month}`);
      if (!response.ok) throw new Error('Failed to fetch calendar data');
      const data = await response.json();
      setMonthData(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  }

  const goToPreviousMonth = () => {
    const newDate = new Date(currentDate);
    newDate.setMonth(newDate.getMonth() - 1);
    setCurrentDate(newDate);
  };

  const goToNextMonth = () => {
    const newDate = new Date(currentDate);
    newDate.setMonth(newDate.getMonth() + 1);
    setCurrentDate(newDate);
  };

  const goToToday = () => {
    setCurrentDate(new Date());
  };

  const handleDayClick = (date: string, data: DayData) => {
    setSelectedDay({ date, data });
  };

  const handleCloseDetail = () => {
    setSelectedDay(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 via-white to-amber-50 dark:from-gray-900 dark:to-gray-800">
      <main className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Header */}
        <div className="mb-8">
          <Link 
            href="/"
            className="inline-flex items-center text-amber-600 hover:text-amber-700 dark:text-amber-400 mb-4"
          >
            ← Back to Home
          </Link>
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-amber-600 to-yellow-600 bg-clip-text text-transparent mb-4">
            Liturgical Calendar
          </h1>
          <p className="text-lg text-gray-700 dark:text-gray-300">
            View feast days, celebrations, and liturgical seasons throughout the year
          </p>
        </div>

        {/* Navigation Controls */}
        <div className="mb-6 flex flex-wrap gap-4 items-center justify-between bg-white dark:bg-gray-800 p-4 rounded-lg shadow-md border-2 border-amber-200 dark:border-amber-900">
          <button
            onClick={goToPreviousMonth}
            className="px-6 py-2 bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-600 hover:to-yellow-600 text-white font-semibold rounded-lg transition-all shadow-md hover:shadow-lg"
          >
            ← Previous
          </button>
          
          <button
            onClick={goToToday}
            className="px-6 py-2 bg-white hover:bg-amber-50 text-amber-700 font-semibold rounded-lg border-2 border-amber-400 transition-all"
          >
            Today
          </button>
          
          <button
            onClick={goToNextMonth}
            className="px-6 py-2 bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-600 hover:to-yellow-600 text-white font-semibold rounded-lg transition-all shadow-md hover:shadow-lg"
          >
            Next →
          </button>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-12 text-center border-2 border-amber-200 dark:border-amber-900">
            <div className="animate-pulse">
              <div className="h-8 bg-amber-200 dark:bg-amber-900 rounded w-1/3 mx-auto mb-8"></div>
              <div className="grid grid-cols-7 gap-2">
                {Array.from({ length: 35 }).map((_, i) => (
                  <div key={i} className="aspect-square bg-amber-100 dark:bg-gray-700 rounded"></div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 border-2 border-red-400">
            <p className="text-red-600 dark:text-red-400 text-center">Error: {error}</p>
          </div>
        )}

        {/* Calendar */}
        {!loading && !error && monthData && (
          <CalendarGrid
            year={monthData.year}
            month={monthData.month}
            daysData={monthData.days}
            onDayClick={handleDayClick}
          />
        )}

        {/* Day Detail Modal */}
        {selectedDay && (
          <DayDetail
            date={selectedDay.date}
            data={selectedDay.data}
            onClose={handleCloseDetail}
          />
        )}
      </main>
    </div>
  );
}

