import { memo, useMemo } from 'react';

// Individual Stat Item Component with Progress Bar
const StatItem = memo(({ label, value, total, color, icon, showPercentage = false }) => {
  const percentage = total > 0 ? Math.round((value / total) * 100) : 0;
  
  return (
    <div className={`p-5 rounded-xl ${color} transform hover:scale-105 transition-all duration-300 shadow-lg`}>
      <div className="flex items-center justify-between mb-3">
        <div className="text-3xl">{icon}</div>
        <div className="text-4xl font-bold">{value}</div>
      </div>
      <div className="text-base text-gray-200 mb-2">{label}</div>
      {showPercentage && total > 0 && (
        <div className="mt-3">
          <div className="flex items-center justify-between text-sm mb-1.5">
            <span className="text-gray-300">Win rate</span>
            <span className="font-bold text-white">{percentage}%</span>
          </div>
          <div className="w-full bg-gray-700/50 rounded-full h-2.5 overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-white to-gray-300 rounded-full transition-all duration-500"
              style={{ width: `${percentage}%` }}
            />
          </div>
        </div>
      )}
    </div>
  );
});
StatItem.displayName = 'StatItem';

// Stats Dashboard Component - Shows game statistics
const StatsDashboard = memo(({ stats, onReset }) => {
  // Calculate total games - memoized
  const totalGames = useMemo(() => 
    stats.X + stats.O + stats.draws,
    [stats.X, stats.O, stats.draws]
  );

  return (
    <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl shadow-2xl p-6 border-2 border-gray-700 transform hover:scale-105 transition-all duration-500">
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-2xl font-bold text-gray-100 flex items-center gap-2">
          📊 Statistics
        </h2>
        <button
          onClick={onReset}
          className="px-4 py-2 text-base bg-red-600 hover:bg-red-700 rounded-lg transition-all duration-300 text-white font-semibold hover:scale-110 active:scale-95 shadow-lg"
        >
          🔄 Reset
        </button>
      </div>
      
      <div className="grid grid-cols-2 gap-4 mb-5">
        <StatItem 
          label="Player X"
          value={stats.X}
          total={totalGames}
          color="bg-gradient-to-br from-blue-600 to-blue-700"
          icon="❌"
          showPercentage={true}
        />
        <StatItem 
          label="Player O"
          value={stats.O}
          total={totalGames}
          color="bg-gradient-to-br from-pink-600 to-pink-700"
          icon="⭕"
          showPercentage={true}
        />
      </div>
      
      <div className="grid grid-cols-2 gap-4">
        <StatItem 
          label="Draws"
          value={stats.draws}
          total={totalGames}
          color="bg-gradient-to-br from-yellow-600 to-yellow-700"
          icon="🤝"
        />
        <StatItem 
          label="Total Games"
          value={totalGames}
          total={totalGames}
          color="bg-gradient-to-br from-purple-600 to-purple-700"
          icon="🎮"
        />
      </div>
    </div>
  );
});
StatsDashboard.displayName = 'StatsDashboard';

export default StatsDashboard;
