import LiturgicalInfo from '@/components/LiturgicalInfo';
import PrayerOfTheDay from '@/components/PrayerOfTheDay';
import SaintOfTheDay from '@/components/SaintOfTheDay';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 via-white to-amber-50 dark:from-gray-900 dark:to-gray-800">
      <main className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Header */}
        <header className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-amber-600 to-yellow-600 bg-clip-text text-transparent mb-4">
            Catholic Prayer App
          </h1>
          <p className="text-lg text-gray-700 dark:text-gray-300">
            Daily prayers guided by the liturgical calendar
          </p>
        </header>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Liturgical Information */}
          <div className="lg:col-span-2">
            <LiturgicalInfo />
          </div>

          {/* Saint of the Day */}
          <div>
            <SaintOfTheDay />
          </div>
        </div>

        {/* Prayer of the Day */}
        <div className="mb-8">
          <PrayerOfTheDay />
        </div>

        {/* Quick Links */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <a
            href="/prayers"
            className="p-6 bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-xl hover:border-2 hover:border-amber-400 transition-all text-center border-2 border-transparent"
          >
            <h3 className="font-semibold text-amber-700 dark:text-amber-400 mb-2">
              Prayer Library
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Browse all prayers
            </p>
          </a>
          <a
            href="/rosary"
            className="p-6 bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-xl hover:border-2 hover:border-amber-400 transition-all text-center border-2 border-transparent"
          >
            <h3 className="font-semibold text-amber-700 dark:text-amber-400 mb-2">
              Rosary
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Pray the Rosary
            </p>
          </a>
          <a
            href="/saints"
            className="p-6 bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-xl hover:border-2 hover:border-amber-400 transition-all text-center border-2 border-transparent"
          >
            <h3 className="font-semibold text-amber-700 dark:text-amber-400 mb-2">
              Saints
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Learn about saints
            </p>
          </a>
          <a
            href="/calendar"
            className="p-6 bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-xl hover:border-2 hover:border-amber-400 transition-all text-center border-2 border-transparent"
          >
            <h3 className="font-semibold text-amber-700 dark:text-amber-400 mb-2">
              Calendar
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Liturgical calendar
            </p>
          </a>
        </div>
      </main>
    </div>
  );
}
