import { useState, useEffect, useCallback, useMemo } from 'react';
import Board from './Board';
import Confetti from './Confetti';
import GameStatus from './GameStatus';
import StatsDashboard from './StatsDashboard';
import ThemeSelector from './ThemeSelector';
import PlayerNamesEditor from './PlayerNamesEditor';
import { MoveHistoryItem, SortToggleButton } from './MoveHistory';
import { calculateWinner } from '../utils/gameLogic';

// Main Game Component - Manages entire game state
export default function Game() {
  const [history, setHistory] = useState([{ squares: Array(9).fill(null), location: null }]);
  const [currentMove, setCurrentMove] = useState(0);
  const [isAscending, setIsAscending] = useState(true);
  const [stats, setStats] = useState({ X: 0, O: 0, draws: 0 });
  const [theme, setTheme] = useState('classic');
  const [playerNames, setPlayerNames] = useState({ X: 'Player X', O: 'Player O' });
  const [showConfetti, setShowConfetti] = useState(false);
  
  // Calculated values - memoized
  const xIsNext = useMemo(() => currentMove % 2 === 0, [currentMove]);
  const currentSquares = useMemo(() => history[currentMove].squares, [history, currentMove]);
  const lastMoveIndex = useMemo(() => 
    currentMove > 0 ? history[currentMove].lastSquare : null, 
    [currentMove, history]
  );
  const winnerInfo = useMemo(() => calculateWinner(currentSquares), [currentSquares]);
  const isDraw = useMemo(() => 
    !winnerInfo && currentSquares.every(square => square !== null), 
    [winnerInfo, currentSquares]
  );
  const isGameOver = useMemo(() => winnerInfo || isDraw, [winnerInfo, isDraw]);

  // Check for game end and update stats
  useEffect(() => {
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
  }, [winnerInfo, isDraw, currentMove, history.length]);

  // Handle new move - memoized
  const handlePlay = useCallback((nextSquares, squareIndex) => {
    const row = Math.floor(squareIndex / 3);
    const col = squareIndex % 3;
    const location = `(${row}, ${col})`;
    
    const nextHistory = [
      ...history.slice(0, currentMove + 1), 
      { squares: nextSquares, location, lastSquare: squareIndex }
    ];
    setHistory(nextHistory);
    setCurrentMove(nextHistory.length - 1);
  }, [history, currentMove]);

  // Jump to specific move - memoized
  const jumpTo = useCallback((nextMove) => {
    setCurrentMove(nextMove);
  }, []);

  // Toggle sort order - memoized
  const toggleSort = useCallback(() => {
    setIsAscending(prev => !prev);
  }, []);

  // Reset game - memoized
  const resetGame = useCallback(() => {
    if (window.confirm('Start a new game? Current game will be lost.')) {
      setHistory([{ squares: Array(9).fill(null), location: null }]);
      setCurrentMove(0);
    }
  }, []);

  // Reset statistics - memoized
  const resetStats = useCallback(() => {
    if (window.confirm('Reset all statistics? This cannot be undone.')) {
      setStats({ X: 0, O: 0, draws: 0 });
    }
  }, []);

  // Undo last move - memoized
  const undoMove = useCallback(() => {
    if (currentMove > 0) {
      setCurrentMove(currentMove - 1);
    }
  }, [currentMove]);

  // Set player names - memoized
  const handlePlayerNamesChange = useCallback((newNames) => {
    setPlayerNames(newNames);
  }, []);

  // Set theme - memoized
  const handleThemeChange = useCallback((newTheme) => {
    setTheme(newTheme);
  }, []);

  // Generate move history - memoized
  const moves = useMemo(() => {
    let moveList = history.map((step, move) => (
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
      moveList = moveList.reverse();
    }

    return moveList;
  }, [history, currentMove, isAscending, jumpTo]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black py-12 px-4 flex items-center justify-center">
      {showConfetti && <Confetti />}
      
      <div className="max-w-7xl mx-auto w-full">
        {/* Header */}
        <div className="text-center mb-12 animate-bounce-gentle">
          <h1 className="text-6xl sm:text-7xl lg:text-8xl font-bold mb-6 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent animate-gradient drop-shadow-2xl">
            ✨ Tic-Tac-Toe Master ✨
          </h1>
          <p className="text-gray-400 text-xl sm:text-2xl font-semibold animate-pulse-slow">The Ultimate Gaming Experience</p>
        </div>

        {/* Theme Selector */}
        <div className="mb-12">
          <ThemeSelector currentTheme={theme} onThemeChange={handleThemeChange} />
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr] gap-8 lg:gap-10 xl:gap-12 items-start">
          {/* Left Panel - Stats & Controls */}
          <div className="space-y-6">
            <PlayerNamesEditor 
              playerNames={playerNames} 
              onPlayerNamesChange={handlePlayerNamesChange} 
            />
            
            <StatsDashboard stats={stats} onReset={resetStats} />
            
            {/* Game Controls */}
            <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl shadow-2xl p-6 border-2 border-gray-700 transform hover:scale-105 transition-all duration-500">
              <h2 className="text-2xl font-bold text-gray-100 mb-5 flex items-center gap-2">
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
          <div className="flex flex-col gap-6 items-center">
            <GameStatus 
              winner={winnerInfo?.winner}
              xIsNext={xIsNext}
              currentSquares={currentSquares}
              playerNames={playerNames}
            />
            
            <div className="transform hover:scale-102 transition-transform duration-300">
              <Board 
                xIsNext={xIsNext} 
                squares={currentSquares} 
                onPlay={handlePlay}
                theme={theme}
                lastMove={lastMoveIndex}
              />
            </div>
          </div>
          
          {/* Right Panel - Move History */}
          <div className="space-y-8">
            <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl shadow-2xl p-6 border-2 border-gray-700 transform hover:scale-102 transition-all duration-500">
              <div className="flex items-center justify-between mb-5 flex-wrap gap-3">
                <h2 className="text-2xl font-bold text-gray-100 flex items-center gap-2">
                  📜 History
                </h2>
                <SortToggleButton isAscending={isAscending} onToggle={toggleSort} />
              </div>
              
              <ol className="space-y-0 max-h-[500px] overflow-y-auto pr-2 custom-scrollbar">
                {moves}
              </ol>
              
              {history.length > 1 && (
                <div className="mt-5 pt-5 border-t-2 border-gray-700 text-center text-gray-400 text-lg font-semibold">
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
