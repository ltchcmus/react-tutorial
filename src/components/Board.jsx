import { useState, useEffect } from 'react';

// Confetti Component
function Confetti() {
  const confettiPieces = Array.from({ length: 50 }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    animationDelay: Math.random() * 3,
    backgroundColor: ['#3b82f6', '#ec4899', '#10b981', '#f59e0b', '#8b5cf6'][Math.floor(Math.random() * 5)]
  }));

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      {confettiPieces.map(piece => (
        <div
          key={piece.id}
          className="absolute w-3 h-3 animate-confetti"
          style={{
            left: `${piece.left}%`,
            backgroundColor: piece.backgroundColor,
            animationDelay: `${piece.animationDelay}s`,
            top: '-10px'
          }}
        />
      ))}
    </div>
  );
}

// Square Component with enhanced animations
export function Square({ value, onSquareClick, isWinning, isLastMove, theme }) {
  const [justPlaced, setJustPlaced] = useState(false);

  useEffect(() => {
    if (isLastMove && value) {
      setJustPlaced(true);
      const timer = setTimeout(() => setJustPlaced(false), 600);
      return () => clearTimeout(timer);
    }
  }, [isLastMove, value]);

  const themeColors = {
    classic: {
      bg: 'bg-gray-800',
      hover: 'hover:bg-gray-700',
      border: 'border-gray-600',
      x: 'text-blue-400',
      o: 'text-pink-400'
    },
    neon: {
      bg: 'bg-black',
      hover: 'hover:bg-gray-900',
      border: 'border-cyan-500',
      x: 'text-cyan-400',
      o: 'text-pink-500'
    },
    forest: {
      bg: 'bg-green-950',
      hover: 'hover:bg-green-900',
      border: 'border-green-600',
      x: 'text-amber-400',
      o: 'text-lime-400'
    },
    ocean: {
      bg: 'bg-blue-950',
      hover: 'hover:bg-blue-900',
      border: 'border-blue-400',
      x: 'text-cyan-300',
      o: 'text-purple-300'
    }
  };

  const colors = themeColors[theme] || themeColors.classic;

  return (
    <button 
      className={`
        w-28 h-28 sm:w-32 sm:h-32 lg:w-36 lg:h-36
        border-4 ${colors.border}
        font-bold text-5xl sm:text-6xl lg:text-7xl
        transition-all duration-500
        ${colors.hover} hover:scale-110 hover:rotate-3
        ${isWinning ? 'bg-gradient-to-br from-green-400 via-green-500 to-emerald-600 text-white animate-pulse-slow shadow-green-500/70 shadow-2xl scale-105 rotate-6' : colors.bg}
        ${value === 'X' ? colors.x : value === 'O' ? colors.o : 'text-gray-100'}
        ${justPlaced ? 'animate-bounce-spin' : ''}
        focus:outline-none focus:ring-4 focus:ring-blue-500/50
        rounded-2xl shadow-2xl
        relative overflow-hidden
        ${!value && !isWinning ? 'hover:shadow-3xl hover:brightness-125' : ''}
        active:scale-95
      `}
      onClick={onSquareClick}
    >
      <span className={`${justPlaced ? 'animate-super-pop' : ''} inline-block transform transition-transform duration-300`}>
        {value}
      </span>
      {justPlaced && (
        <>
          <span className="absolute inset-0 bg-white opacity-40 animate-ping" />
          <span className="absolute inset-0 bg-gradient-to-r from-blue-500/30 to-pink-500/30 animate-pulse" />
        </>
      )}
      {!value && !isWinning && (
        <span className="absolute inset-0 bg-gradient-to-br from-transparent via-white/5 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300" />
      )}
    </button>
  );
}

// Board Component with loops instead of hardcoded squares
export function Board({ xIsNext, squares, onPlay, playerNames, theme, lastMove }) {
  function handleClick(i) {
    const winnerInfo = calculateWinner(squares);
    if (winnerInfo || squares[i]) {
      return;
    }
    const nextSquares = squares.slice();
    if (xIsNext) {
      nextSquares[i] = 'X';
    } else {
      nextSquares[i] = 'O';
    }
    onPlay(nextSquares, i);
  }

  const winnerInfo = calculateWinner(squares);
  const isDraw = !winnerInfo && squares.every(square => square !== null);
  
  const currentPlayerName = xIsNext ? playerNames.X : playerNames.O;
  const winnerName = winnerInfo ? playerNames[winnerInfo.winner] : null;
  
  let status;
  if (winnerInfo) {
    status = (
      <div className="flex flex-col items-center gap-3">
        <span className="text-green-400 font-bold text-3xl animate-bounce drop-shadow-lg">
          🏆 {winnerName} Wins! 🏆
        </span>
        <span className="text-green-300 text-xl">
          ({winnerInfo.winner} is victorious!)
        </span>
      </div>
    );
  } else if (isDraw) {
    status = (
      <div className="flex flex-col items-center gap-2">
        <span className="text-yellow-400 font-bold text-3xl drop-shadow-lg">
          🤝 It's a Draw! 🤝
        </span>
        <span className="text-yellow-300 text-lg">
          Well played, both!
        </span>
      </div>
    );
  } else {
    status = (
      <div className="flex flex-col items-center gap-2">
        <span className="text-gray-300 text-2xl font-semibold">
          <span className={`${xIsNext ? 'text-blue-400' : 'text-pink-400'} font-bold text-3xl`}>
            {currentPlayerName}'s
          </span> turn
        </span>
        <span className="text-gray-400 text-xl">
          Playing as <span className="font-bold">{xIsNext ? 'X' : 'O'}</span>
        </span>
      </div>
    );
  }

  // Using loops to create board (3x3 grid)
  const boardRows = [];
  for (let row = 0; row < 3; row++) {
    const squaresInRow = [];
    for (let col = 0; col < 3; col++) {
      const index = row * 3 + col;
      const isWinning = winnerInfo?.line.includes(index);
      const isLastMove = lastMove === index;
      squaresInRow.push(
        <Square 
          key={index}
          value={squares[index]} 
          onSquareClick={() => handleClick(index)}
          isWinning={isWinning}
          isLastMove={isLastMove}
          theme={theme}
        />
      );
    }
    boardRows.push(
      <div key={row} className="flex gap-3">
        {squaresInRow}
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-8">
      <div className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 px-12 py-8 rounded-2xl shadow-2xl min-w-[400px] text-center border-2 border-gray-700 transform hover:scale-105 transition-transform duration-500">
        {status}
      </div>
      <div className="flex flex-col gap-4 p-8 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 rounded-3xl shadow-2xl border-4 border-gray-700 transform hover:scale-102 transition-all duration-500 hover:shadow-3xl">
        {boardRows}
      </div>
    </div>
  );
}

// Statistics Dashboard Component
function StatsDashboard({ stats, onReset }) {
  const total = stats.X + stats.O + stats.draws;
  const xPercentage = total > 0 ? ((stats.X / total) * 100).toFixed(0) : 0;
  const oPercentage = total > 0 ? ((stats.O / total) * 100).toFixed(0) : 0;

  return (
    <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl shadow-2xl p-8 border-2 border-gray-700 transform hover:scale-105 transition-all duration-500">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-3xl font-bold text-gray-100 flex items-center gap-3">
          📊 Statistics
        </h2>
        <button
          onClick={onReset}
          className="px-4 py-2 text-base bg-red-600 hover:bg-red-700 rounded-lg transition-all duration-300 text-white font-semibold hover:scale-110 active:scale-95 shadow-lg"
          title="Reset Statistics"
        >
          🔄 Reset
        </button>
      </div>
      
      <div className="space-y-4">
        <div className="flex justify-between items-center p-4 bg-blue-900/30 rounded-xl border-2 border-blue-700/50 hover:bg-blue-900/50 transition-all duration-300 hover:scale-105">
          <span className="text-blue-300 font-semibold text-lg">X Wins</span>
          <div className="flex items-center gap-4">
            <div className="w-32 bg-gray-700 rounded-full h-3 shadow-inner">
              <div 
                className="bg-gradient-to-r from-blue-500 to-blue-400 h-3 rounded-full transition-all duration-1000 shadow-lg shadow-blue-500/50 animate-pulse-slow"
                style={{ width: `${xPercentage}%` }}
              />
            </div>
            <span className="text-blue-400 font-bold text-2xl w-12 text-right">{stats.X}</span>
          </div>
        </div>
        
        <div className="flex justify-between items-center p-4 bg-pink-900/30 rounded-xl border-2 border-pink-700/50 hover:bg-pink-900/50 transition-all duration-300 hover:scale-105">
          <span className="text-pink-300 font-semibold text-lg">O Wins</span>
          <div className="flex items-center gap-4">
            <div className="w-32 bg-gray-700 rounded-full h-3 shadow-inner">
              <div 
                className="bg-gradient-to-r from-pink-500 to-pink-400 h-3 rounded-full transition-all duration-1000 shadow-lg shadow-pink-500/50 animate-pulse-slow"
                style={{ width: `${oPercentage}%` }}
              />
            </div>
            <span className="text-pink-400 font-bold text-2xl w-12 text-right">{stats.O}</span>
          </div>
        </div>
        
        <div className="flex justify-between items-center p-4 bg-yellow-900/30 rounded-xl border-2 border-yellow-700/50 hover:bg-yellow-900/50 transition-all duration-300 hover:scale-105">
          <span className="text-yellow-300 font-semibold text-lg">Draws</span>
          <span className="text-yellow-400 font-bold text-2xl">{stats.draws}</span>
        </div>
        
        <div className="flex justify-between items-center p-4 bg-purple-900/30 rounded-xl border-2 border-purple-700/50 hover:bg-purple-900/50 transition-all duration-300 hover:scale-105">
          <span className="text-purple-300 font-semibold text-lg">Total Games</span>
          <span className="text-purple-400 font-bold text-2xl">{total}</span>
        </div>
      </div>
    </div>
  );
}

// Theme Selector Component
function ThemeSelector({ currentTheme, onThemeChange }) {
  const themes = [
    { id: 'classic', name: 'Classic', emoji: '🎮', gradient: 'from-gray-600 to-gray-800' },
    { id: 'neon', name: 'Neon', emoji: '💫', gradient: 'from-cyan-600 to-pink-600' },
    { id: 'forest', name: 'Forest', emoji: '🌲', gradient: 'from-green-600 to-lime-600' },
    { id: 'ocean', name: 'Ocean', emoji: '🌊', gradient: 'from-blue-600 to-purple-600' }
  ];

  return (
    <div className="flex gap-3 flex-wrap justify-center">
      {themes.map(theme => (
        <button
          key={theme.id}
          onClick={() => onThemeChange(theme.id)}
          className={`
            px-6 py-4 rounded-xl font-bold transition-all duration-300 text-lg
            bg-gradient-to-r ${theme.gradient}
            ${currentTheme === theme.id 
              ? 'scale-110 shadow-2xl ring-4 ring-white/50 animate-bounce-gentle' 
              : 'opacity-70 hover:opacity-100 hover:scale-105 shadow-lg hover:shadow-xl'
            }
          `}
          title={theme.name}
        >
          <span className="text-white drop-shadow-lg">{theme.emoji} {theme.name}</span>
        </button>
      ))}
    </div>
  );
}

// Player Names Editor Component
function PlayerNamesEditor({ playerNames, onPlayerNamesChange }) {
  const [isEditing, setIsEditing] = useState(false);
  const [tempNames, setTempNames] = useState(playerNames);

  const handleSave = () => {
    onPlayerNamesChange(tempNames);
    setIsEditing(false);
  };

  if (!isEditing) {
    return (
      <div className="bg-gradient-to-r from-gray-800 to-gray-900 rounded-xl p-6 border-2 border-gray-700 transform hover:scale-105 transition-all duration-300">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-2xl font-bold text-gray-100">Players</h3>
          <button
            onClick={() => setIsEditing(true)}
            className="px-4 py-2 text-base bg-blue-600 hover:bg-blue-700 rounded-lg transition-all duration-300 text-white font-semibold hover:scale-110 active:scale-95 shadow-lg"
          >
            ✏️ Edit
          </button>
        </div>
        <div className="space-y-3 text-base">
          <div className="flex items-center gap-3 p-3 bg-blue-900/20 rounded-lg">
            <span className="text-blue-400 font-bold text-xl">X:</span>
            <span className="text-gray-300 text-lg">{playerNames.X}</span>
          </div>
          <div className="flex items-center gap-3 p-3 bg-pink-900/20 rounded-lg">
            <span className="text-pink-400 font-bold text-xl">O:</span>
            <span className="text-gray-300 text-lg">{playerNames.O}</span>
          </div>
        </div>
      </div>
    );
  }

  return (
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
            onClick={handleSave}
            className="flex-1 px-5 py-3 text-lg bg-green-600 hover:bg-green-700 rounded-lg transition-all duration-300 text-white font-bold hover:scale-105 active:scale-95 shadow-lg"
          >
            ✓ Save
          </button>
          <button
            onClick={() => {
              setTempNames(playerNames);
              setIsEditing(false);
            }}
            className="flex-1 px-5 py-3 text-lg bg-gray-600 hover:bg-gray-700 rounded-lg transition-all duration-300 text-white font-bold hover:scale-105 active:scale-95 shadow-lg"
          >
            ✕ Cancel
          </button>
        </div>
      </div>
    </div>
  );
}

// Move History Item Component
function MoveHistoryItem({ move, location, isCurrent, onJumpTo }) {
  if (isCurrent) {
    return (
      <li className="flex items-center gap-3 p-4 bg-gradient-to-r from-blue-600 to-blue-500 rounded-xl shadow-lg transform scale-105 animate-pulse-slow border-2 border-blue-400">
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
    <li>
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
}

// Sort Toggle Button Component
function SortToggleButton({ isAscending, onToggle }) {
  return (
    <button
      onClick={onToggle}
      className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 
                 hover:from-purple-700 hover:to-blue-700 rounded-xl shadow-xl
                 transition-all duration-300 hover:scale-110 text-white font-bold text-lg
                 active:scale-95 border-2 border-purple-400/30"
    >
      <span className="text-xl">{isAscending ? '⬆️' : '⬇️'}</span>
      <span>{isAscending ? 'Ascending' : 'Descending'}</span>
    </button>
  );
}

// Main Game Component
export default function Game() {
  const [history, setHistory] = useState([{ squares: Array(9).fill(null), location: null }]);
  const [currentMove, setCurrentMove] = useState(0);
  const [isAscending, setIsAscending] = useState(true);
  const [stats, setStats] = useState({ X: 0, O: 0, draws: 0 });
  const [theme, setTheme] = useState('classic');
  const [playerNames, setPlayerNames] = useState({ X: 'Player X', O: 'Player O' });
  const [showConfetti, setShowConfetti] = useState(false);
  
  const xIsNext = currentMove % 2 === 0;
  const currentSquares = history[currentMove].squares;
  const lastMoveIndex = currentMove > 0 ? history[currentMove].lastSquare : null;

  // Check for game end and update stats
  useEffect(() => {
    const winnerInfo = calculateWinner(currentSquares);
    const isDraw = !winnerInfo && currentSquares.every(square => square !== null);
    
    if (winnerInfo && currentMove === history.length - 1) {
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 5000);
      
      // Update stats only for completed games
      if (currentMove > 0) {
        setStats(prev => ({
          ...prev,
          [winnerInfo.winner]: prev[winnerInfo.winner] + 1
        }));
      }
    } else if (isDraw && currentMove === history.length - 1) {
      if (currentMove > 0) {
        setStats(prev => ({
          ...prev,
          draws: prev.draws + 1
        }));
      }
    }
  }, [currentSquares, currentMove, history.length]);

  function handlePlay(nextSquares, squareIndex) {
    const row = Math.floor(squareIndex / 3);
    const col = squareIndex % 3;
    const location = `(${row}, ${col})`;
    
    const nextHistory = [
      ...history.slice(0, currentMove + 1), 
      { squares: nextSquares, location, lastSquare: squareIndex }
    ];
    setHistory(nextHistory);
    setCurrentMove(nextHistory.length - 1);
  }

  function jumpTo(nextMove) {
    setCurrentMove(nextMove);
  }

  function toggleSort() {
    setIsAscending(!isAscending);
  }

  function resetGame() {
    if (window.confirm('Start a new game? Current game will be lost.')) {
      setHistory([{ squares: Array(9).fill(null), location: null }]);
      setCurrentMove(0);
    }
  }

  function resetStats() {
    if (window.confirm('Reset all statistics? This cannot be undone.')) {
      setStats({ X: 0, O: 0, draws: 0 });
    }
  }

  function undoMove() {
    if (currentMove > 0) {
      setCurrentMove(currentMove - 1);
    }
  }

  // Generate move history
  let moves = history.map((step, move) => (
    <MoveHistoryItem
      key={move}
      move={move}
      location={step.location}
      isCurrent={move === currentMove}
      onJumpTo={() => jumpTo(move)}
    />
  ));

  // Sort moves based on toggle
  if (!isAscending) {
    moves = moves.reverse();
  }

  const winnerInfo = calculateWinner(currentSquares);
  const isDraw = !winnerInfo && currentSquares.every(square => square !== null);
  const isGameOver = winnerInfo || isDraw;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black py-12 px-4 flex items-center justify-center">
      {showConfetti && <Confetti />}
      
      <div className="max-w-7xl mx-auto w-full">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-6xl sm:text-7xl lg:text-8xl font-bold mb-6 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent animate-gradient drop-shadow-2xl">
            ✨ Tic-Tac-Toe Master ✨
          </h1>
          <p className="text-gray-400 text-xl sm:text-2xl font-semibold animate-pulse-slow">The Ultimate Gaming Experience</p>
        </div>

        {/* Theme Selector */}
        <div className="mb-12">
          <ThemeSelector currentTheme={theme} onThemeChange={setTheme} />
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-12 xl:gap-16">
          {/* Left Panel - Stats & Controls */}
          <div className="space-y-8">
            <PlayerNamesEditor 
              playerNames={playerNames} 
              onPlayerNamesChange={setPlayerNames} 
            />
            
            <StatsDashboard stats={stats} onReset={resetStats} />
            
            {/* Game Controls */}
            <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl shadow-2xl p-8 border-2 border-gray-700 transform hover:scale-105 transition-all duration-500">
              <h2 className="text-2xl font-bold text-gray-100 mb-6 flex items-center gap-3">
                🎮 Game Controls
              </h2>
              <div className="space-y-4">
                <button
                  onClick={resetGame}
                  className="w-full px-6 py-4 text-lg bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 rounded-xl transition-all duration-300 hover:scale-105 text-white font-bold shadow-xl hover:shadow-2xl active:scale-95 border-2 border-green-400/30"
                >
                  🔄 New Game
                </button>
                <button
                  onClick={undoMove}
                  disabled={currentMove === 0 || isGameOver}
                  className="w-full px-6 py-4 text-lg bg-gradient-to-r from-orange-600 to-yellow-600 hover:from-orange-700 hover:to-yellow-700 rounded-xl transition-all duration-300 hover:scale-105 text-white font-bold shadow-xl disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:scale-100 active:scale-95 border-2 border-orange-400/30"
                >
                  ↩️ Undo Move
                </button>
              </div>
            </div>
          </div>

          {/* Center Panel - Game Board */}
          <div className="flex flex-col items-center justify-center py-6">
            <Board 
              xIsNext={xIsNext} 
              squares={currentSquares} 
              onPlay={handlePlay}
              playerNames={playerNames}
              theme={theme}
              lastMove={lastMoveIndex}
            />
          </div>
          
          {/* Right Panel - Move History */}
          <div className="space-y-8">
            <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl shadow-2xl p-8 border-2 border-gray-700 transform hover:scale-102 transition-all duration-500">
              <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
                <h2 className="text-3xl font-bold text-gray-100 flex items-center gap-3">
                  📜 History
                </h2>
                <SortToggleButton isAscending={isAscending} onToggle={toggleSort} />
              </div>
              
              <ol className="space-y-3 max-h-96 overflow-y-auto pr-2 custom-scrollbar">
                {moves}
              </ol>
              
              {history.length > 1 && (
                <div className="mt-6 pt-6 border-t-2 border-gray-700 text-center text-gray-400 text-lg font-semibold">
                  {history.length - 1} move{history.length - 1 !== 1 ? 's' : ''} played
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-12 text-center text-gray-500 text-sm">
          <p>Made with ❤️ using React + Vite + Tailwind CSS</p>
        </div>
      </div>
    </div>
  );
}

// Calculate winner with winning line information
function calculateWinner(squares) {
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];
  
  for (let i = 0; i < lines.length; i++) {
    const [a, b, c] = lines[i];
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return { winner: squares[a], line: [a, b, c] };
    }
  }
  return null;
}