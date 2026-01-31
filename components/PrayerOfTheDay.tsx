'use client';

import { useEffect, useState } from 'react';

interface Prayer {
  id: number;
  title: string;
  content: string;
  category: string | null;
}

export default function PrayerOfTheDay() {
  const [prayer, setPrayer] = useState<Prayer | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchPrayer() {
      try {
        const response = await fetch('/api/prayers?category=Morning Prayers');
        if (!response.ok) throw new Error('Failed to fetch prayers');
        const data = await response.json();
        
        // Get a random prayer or the first one
        if (data.prayers && data.prayers.length > 0) {
          const randomIndex = Math.floor(Math.random() * data.prayers.length);
          setPrayer(data.prayers[randomIndex]);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred');
      } finally {
        setLoading(false);
      }
    }

    fetchPrayer();
  }, []);

  if (loading) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
        <div className="animate-pulse">
          <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded w-1/2 mb-4"></div>
          <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-full mb-2"></div>
          <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-full mb-2"></div>
          <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-3/4"></div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
          Prayer of the Day
        </h2>
        <p className="text-red-600 dark:text-red-400">Error: {error}</p>
      </div>
    );
  }

  if (!prayer) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
          Prayer of the Day
        </h2>
        <p className="text-gray-600 dark:text-gray-400">
          No prayers available. Please add prayers to the database.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-br from-amber-50 to-yellow-50 dark:from-gray-800 dark:to-gray-900 rounded-lg shadow-md p-8 border-2 border-amber-300 dark:border-amber-900">
      <h2 className="text-2xl font-bold bg-gradient-to-r from-amber-600 to-yellow-600 bg-clip-text text-transparent mb-2">
        Prayer of the Day
      </h2>
      {prayer.category && (
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
          {prayer.category}
        </p>
      )}
      
      <div className="mt-4">
        <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
          {prayer.title}
        </h3>
        <div className="prose dark:prose-invert max-w-none">
          <p className="text-gray-700 dark:text-gray-300 whitespace-pre-line leading-relaxed">
            {prayer.content}
          </p>
        </div>
      </div>
    </div>
  );
}

