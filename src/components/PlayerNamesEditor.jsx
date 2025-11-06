import { useState, useCallback, memo } from 'react';

// Player Info Display Component - Shows player info when not editing
const PlayerInfoDisplay = memo(({ playerNames, onEdit }) => (
  <div className="bg-gradient-to-r from-gray-800 to-gray-900 rounded-xl p-6 border-2 border-gray-700 transform hover:scale-105 transition-all duration-300">
    <div className="flex items-center justify-between mb-4">
      <h3 className="text-2xl font-bold text-gray-100">Players</h3>
      <button
        onClick={onEdit}
        className="px-4 py-2 text-base bg-blue-600 hover:bg-blue-700 rounded-lg transition-all duration-300 text-white font-semibold hover:scale-110 active:scale-95 shadow-lg"
      >
        ✏️ Edit
      </button>
    </div>
    <div className="space-y-4 text-base">
      <div className="flex items-center gap-3 p-4 bg-blue-900/20 rounded-lg">
        <span className="text-blue-400 font-bold text-2xl">X:</span>
        <span className="text-gray-300 text-xl">{playerNames.X}</span>
      </div>
      <div className="flex items-center gap-3 p-4 bg-pink-900/20 rounded-lg">
        <span className="text-pink-400 font-bold text-2xl">O:</span>
        <span className="text-gray-300 text-xl">{playerNames.O}</span>
      </div>
    </div>
  </div>
));
PlayerInfoDisplay.displayName = 'PlayerInfoDisplay';

// Player Names Editor Form Component - Form to edit player names
const PlayerNamesForm = memo(({ tempNames, setTempNames, onSave, onCancel }) => (
  <div className="bg-gradient-to-r from-gray-800 to-gray-900 rounded-xl p-6 border-2 border-gray-700">
    <h3 className="text-2xl font-bold text-gray-100 mb-4">Edit Player Names</h3>
    <div className="space-y-4">
      <div>
        <label className="block text-blue-400 text-base mb-2 font-semibold">Player X</label>
        <input
          type="text"
          value={tempNames.X}
          onChange={(e) => setTempNames({ ...tempNames, X: e.target.value })}
          className="w-full px-4 py-3 text-lg bg-gray-700 text-white rounded-lg border-2 border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
          maxLength={15}
        />
      </div>
      <div>
        <label className="block text-pink-400 text-base mb-2 font-semibold">Player O</label>
        <input
          type="text"
          value={tempNames.O}
          onChange={(e) => setTempNames({ ...tempNames, O: e.target.value })}
          className="w-full px-4 py-3 text-lg bg-gray-700 text-white rounded-lg border-2 border-gray-600 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all duration-300"
          maxLength={15}
        />
      </div>
      <div className="flex gap-3">
        <button
          onClick={onSave}
          className="flex-1 px-5 py-3 text-lg bg-green-600 hover:bg-green-700 rounded-lg transition-all duration-300 text-white font-bold hover:scale-105 active:scale-95 shadow-lg"
        >
          ✓ Save
        </button>
        <button
          onClick={onCancel}
          className="flex-1 px-5 py-3 text-lg bg-gray-600 hover:bg-gray-700 rounded-lg transition-all duration-300 text-white font-bold hover:scale-105 active:scale-95 shadow-lg"
        >
          ✕ Cancel
        </button>
      </div>
    </div>
  </div>
));
PlayerNamesForm.displayName = 'PlayerNamesForm';

// Player Names Editor Component - Manages player name editing
function PlayerNamesEditor({ playerNames, onPlayerNamesChange }) {
  const [isEditing, setIsEditing] = useState(false);
  const [tempNames, setTempNames] = useState(playerNames);

  // Handle save - memoized
  const handleSave = useCallback(() => {
    onPlayerNamesChange(tempNames);
    setIsEditing(false);
  }, [tempNames, onPlayerNamesChange]);

  // Handle cancel - memoized
  const handleCancel = useCallback(() => {
    setTempNames(playerNames);
    setIsEditing(false);
  }, [playerNames]);

  // Handle edit - memoized
  const handleEdit = useCallback(() => {
    setIsEditing(true);
  }, []);

  if (isEditing) {
    return (
      <PlayerNamesForm 
        tempNames={tempNames}
        setTempNames={setTempNames}
        onSave={handleSave}
        onCancel={handleCancel}
      />
    );
  }

  return (
    <PlayerInfoDisplay 
      playerNames={playerNames}
      onEdit={handleEdit}
    />
  );
}

export default PlayerNamesEditor;
