import { memo } from 'react';

// Move History Item Component - Individual move in history list
const MoveHistoryItem = memo(({ move, location, isCurrent, onJumpTo }) => {
  if (isCurrent) {
    return (
      <li className="flex items-center gap-3 p-5 bg-gradient-to-r from-blue-600 to-blue-500 rounded-xl shadow-lg transform scale-105 animate-pulse-slow border-2 border-blue-400 mb-3">
        <span className="text-white font-bold text-lg">
          📍 You are at move #{move}
          {location && <span className="text-blue-100 ml-2 text-base">{location}</span>}
        </span>
      </li>
    );
  }

  const description = move > 0 
    ? `Go to move #${move}${location ? ' ' + location : ''}` 
    : 'Go to game start';

  return (
    <li className="mb-3">
      <button 
        onClick={onJumpTo}
        className="w-full text-left px-5 py-4 rounded-xl bg-gray-700 hover:bg-gray-600 
                   transition-all duration-300 hover:scale-105 hover:shadow-xl
                   text-gray-100 font-semibold text-lg border-2 border-transparent hover:border-gray-500
                   active:scale-95"
      >
        {description}
      </button>
    </li>
  );
});
MoveHistoryItem.displayName = 'MoveHistoryItem';

// Sort Toggle Button Component - Button to toggle move history sort order
const SortToggleButton = memo(({ isAscending, onToggle }) => (
  <button
    onClick={onToggle}
    className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-purple-600 to-blue-600 
               hover:from-purple-700 hover:to-blue-700 rounded-lg shadow-lg
               transition-all duration-300 hover:scale-110 text-white font-bold text-base
               active:scale-95 border-2 border-purple-400/30"
  >
    <span className="text-lg">{isAscending ? '⬆️' : '⬇️'}</span>
    <span>{isAscending ? 'Asc' : 'Desc'}</span>
  </button>
));
SortToggleButton.displayName = 'SortToggleButton';

export { MoveHistoryItem, SortToggleButton };
