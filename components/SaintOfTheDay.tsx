'use client';

import { useEffect, useState } from 'react';

interface Saint {
  name: string;
  titles?: string[];
  feast_day?: string;
}

export default function SaintOfTheDay() {
  const [saints, setSaints] = useState<Saint[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchSaints() {
      try {
        // First try to get from liturgical API
        const liturgicalResponse = await fetch('/api/liturgical/today');
        if (liturgicalResponse.ok) {
          const data = await liturgicalResponse.json();
          if (data.saints && data.saints.length > 0) {
            setSaints(data.saints);
            setLoading(false);
            return;
          }
        }

        // Fallback to database saints
        const dbResponse = await fetch('/api/saints/today');
        if (!dbResponse.ok) throw new Error('Failed to fetch saints');
        const dbData = await dbResponse.json();
        setSaints(dbData.saints || []);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred');
      } finally {
        setLoading(false);
      }
    }

    fetchSaints();
  }, []);

  if (loading) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
        <div className="animate-pulse">
          <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded w-3/4 mb-4"></div>
          <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-full mb-2"></div>
          <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-5/6"></div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
          Saint of the Day
        </h2>
        <p className="text-red-600 dark:text-red-400">Error: {error}</p>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 border-2 border-amber-200 dark:border-amber-900">
      <h2 className="text-xl font-bold bg-gradient-to-r from-amber-600 to-yellow-600 bg-clip-text text-transparent mb-4">
        Saint{saints.length > 1 ? 's' : ''} of the Day
      </h2>
      
      {saints.length === 0 ? (
        <p className="text-gray-600 dark:text-gray-400">
          No specific saint feast day today.
        </p>
      ) : (
        <div className="space-y-4">
          {saints.map((saint, index) => (
            <div key={index} className="border-l-4 border-amber-500 pl-4">
              <h3 className="font-semibold text-lg text-gray-900 dark:text-white">
                {saint.name}
              </h3>
              {saint.titles && saint.titles.length > 0 && (
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                  {saint.titles.join(', ')}
                </p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

