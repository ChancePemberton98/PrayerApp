'use client';

interface Celebration {
  title: string;
  colour: string;
  rank: string;
  rank_num?: number;
}

interface DayData {
  date: string;
  season: string;
  celebrations: Celebration[];
  weekday: string;
}

interface DayDetailProps {
  date: string;
  data: DayData;
  onClose: () => void;
}

export default function DayDetail({ date, data, onClose }: DayDetailProps) {
  const formatDate = (dateStr: string) => {
    const d = new Date(dateStr + 'T00:00:00');
    return d.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getColorClass = (color: string) => {
    const colorMap: { [key: string]: string } = {
      'green': 'bg-green-100 text-green-800 border-green-400',
      'purple': 'bg-purple-100 text-purple-800 border-purple-400',
      'violet': 'bg-purple-100 text-purple-800 border-purple-400',
      'white': 'bg-white text-gray-800 border-amber-400',
      'red': 'bg-red-100 text-red-800 border-red-400',
      'rose': 'bg-pink-100 text-pink-800 border-pink-400',
    };
    return colorMap[color?.toLowerCase()] || 'bg-gray-100 text-gray-800 border-gray-400';
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50" onClick={onClose}>
      <div 
        className="bg-white dark:bg-gray-800 rounded-lg shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border-4 border-amber-300 dark:border-amber-700"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 bg-gradient-to-r from-amber-500 to-yellow-500 text-white p-6 rounded-t-lg">
          <div className="flex justify-between items-start">
            <div>
              <h2 className="text-2xl font-bold mb-2">{formatDate(date)}</h2>
              <p className="text-amber-100">{data.season}</p>
            </div>
            <button
              onClick={onClose}
              className="text-white hover:text-amber-200 text-3xl font-bold leading-none"
            >
              ×
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Celebrations */}
          <div>
            <h3 className="text-lg font-semibold text-amber-700 dark:text-amber-400 mb-3">
              Celebrations
            </h3>
            <div className="space-y-3">
              {data.celebrations.map((celebration, index) => (
                <div
                  key={index}
                  className={`p-4 rounded-lg border-2 ${getColorClass(celebration.colour)}`}
                >
                  <h4 className="font-bold text-lg mb-2">{celebration.title}</h4>
                  <div className="flex gap-2 flex-wrap">
                    <span className="px-3 py-1 rounded-full text-xs font-medium bg-white bg-opacity-50">
                      {celebration.colour}
                    </span>
                    <span className="px-3 py-1 rounded-full text-xs font-medium bg-white bg-opacity-50">
                      {celebration.rank}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Season Info */}
          <div className="bg-amber-50 dark:bg-gray-700 p-4 rounded-lg border-2 border-amber-200 dark:border-amber-800">
            <h3 className="text-lg font-semibold text-amber-700 dark:text-amber-400 mb-2">
              Liturgical Season
            </h3>
            <p className="text-gray-700 dark:text-gray-300">{data.season}</p>
          </div>

          {/* Additional Info */}
          <div className="text-sm text-gray-600 dark:text-gray-400">
            <p>Click outside or press the × button to close</p>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-gray-50 dark:bg-gray-900 p-4 rounded-b-lg border-t border-gray-200 dark:border-gray-700">
          <button
            onClick={onClose}
            className="w-full bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-600 hover:to-yellow-600 text-white font-semibold py-3 px-6 rounded-lg transition-all"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

