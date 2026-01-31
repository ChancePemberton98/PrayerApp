'use client';

import { useEffect, useState } from 'react';

interface LiturgicalData {
  date: string;
  season: string;
  feastDay: {
    title: string;
    colour: string;
    rank: string;
  } | null;
  liturgicalDay: any;
}

export default function LiturgicalInfo() {
  const [liturgicalData, setLiturgicalData] = useState<LiturgicalData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchLiturgicalData() {
      try {
        const response = await fetch('/api/liturgical/today');
        if (!response.ok) throw new Error('Failed to fetch liturgical data');
        const data = await response.json();
        setLiturgicalData(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred');
      } finally {
        setLoading(false);
      }
    }

    fetchLiturgicalData();
  }, []);

  if (loading) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
        <div className="animate-pulse">
          <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded w-3/4 mb-4"></div>
          <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/2 mb-2"></div>
          <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-2/3"></div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
        <p className="text-red-600 dark:text-red-400">Error: {error}</p>
      </div>
    );
  }

  const getColorClass = (color: string) => {
    const colorMap: { [key: string]: string } = {
      'green': 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
      'purple': 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200',
      'violet': 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200',
      'white': 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200',
      'red': 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
      'rose': 'bg-pink-100 text-pink-800 dark:bg-pink-900 dark:text-pink-200',
    };
    return colorMap[color.toLowerCase()] || 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200';
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 border-2 border-amber-200 dark:border-amber-900">
      <h2 className="text-2xl font-bold bg-gradient-to-r from-amber-600 to-yellow-600 bg-clip-text text-transparent mb-4">
        Today&apos;s Liturgical Calendar
      </h2>
      
      <div className="space-y-4">
        {/* Date */}
        <div>
          <p className="text-sm text-gray-600 dark:text-gray-400">Date</p>
          <p className="text-lg font-semibold text-gray-900 dark:text-white">
            {liturgicalData?.date ? new Date(liturgicalData.date).toLocaleDateString('en-US', {
              weekday: 'long',
              year: 'numeric',
              month: 'long',
              day: 'numeric'
            }) : 'Loading...'}
          </p>
        </div>

        {/* Season */}
        {liturgicalData?.season && (
          <div>
            <p className="text-sm text-gray-600 dark:text-gray-400">Liturgical Season</p>
            <p className="text-lg font-semibold text-gray-900 dark:text-white">
              {liturgicalData.season}
            </p>
          </div>
        )}

        {/* Feast Day */}
        {liturgicalData?.feastDay && (
          <div>
            <p className="text-sm text-gray-600 dark:text-gray-400">Celebration</p>
            <div className="mt-2">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                {liturgicalData.feastDay.title}
              </h3>
              <div className="flex gap-2 flex-wrap">
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${getColorClass(liturgicalData.feastDay.colour)}`}>
                  {liturgicalData.feastDay.colour}
                </span>
                <span className="px-3 py-1 rounded-full text-sm font-medium bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-200">
                  {liturgicalData.feastDay.rank}
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

