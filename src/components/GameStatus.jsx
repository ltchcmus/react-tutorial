import { memo } from 'react';

// Game Status Component - Shows current game state
const GameStatus = memo(({ winner, xIsNext, currentSquares, playerNames }) => {
  let status;
  let statusColor = "text-gray-100";
  let icon = "🎮";

  if (winner) {
    const winnerName = playerNames[winner];
    status = `🎉 Winner: ${winnerName} (${winner})`;
    statusColor = winner === 'X' ? "text-blue-400" : "text-pink-400";
    icon = "👑";
  } else if (currentSquares.every(square => square !== null)) {
    status = "🤝 Game Draw!";
    statusColor = "text-yellow-400";
    icon = "🤝";
  } else {
    const currentPlayer = xIsNext ? 'X' : 'O';
    const currentName = playerNames[currentPlayer];
    status = `${icon} Next player: ${currentName} (${currentPlayer})`;
    statusColor = xIsNext ? "text-blue-400" : "text-pink-400";
  }

  return (
    <div className="mb-8 text-center">
      <div className={`text-4xl sm:text-5xl font-bold ${statusColor} animate-pulse-slow drop-shadow-2xl`}>
        {status}
      </div>
    </div>
  );
});
GameStatus.displayName = 'GameStatus';

export default GameStatus;
