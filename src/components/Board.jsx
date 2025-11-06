import { memo, useCallback, useMemo } from 'react';
import Square from './Square';
import { calculateWinner } from '../utils/gameLogic';

// Board Component - Main game board with 3x3 grid
const Board = memo(({ xIsNext, squares, onPlay, theme, lastMove }) => {
  // Handle square click - memoized callback
  const handleSquareClick = useCallback((i) => {
    if (squares[i] || calculateWinner(squares)) {
      return;
    }
    const nextSquares = squares.slice();
    nextSquares[i] = xIsNext ? 'X' : 'O';
    onPlay(nextSquares, i);
  }, [squares, xIsNext, onPlay]);

  // Calculate winning squares - memoized
  const winningSquares = useMemo(() => {
    const result = calculateWinner(squares);
    return result ? result.line : [];
  }, [squares]);

  // Render board using loops (not hardcoded)
  const renderBoard = () => {
    const board = [];
    for (let row = 0; row < 3; row++) {
      const boardRow = [];
      for (let col = 0; col < 3; col++) {
        const index = row * 3 + col;
        boardRow.push(
          <Square
            key={index}
            value={squares[index]}
            onSquareClick={() => handleSquareClick(index)}
            isWinning={winningSquares.includes(index)}
            theme={theme}
            isLastMove={index === lastMove}
          />
        );
      }
      board.push(
        <div key={row} className="flex gap-3 sm:gap-4 justify-center">
          {boardRow}
        </div>
      );
    }
    return board;
  };

  return (
    <div className="inline-block bg-gradient-to-br from-gray-800 to-gray-900 p-8 sm:p-10 rounded-3xl shadow-2xl border-4 border-gray-700 hover:border-gray-600 transform hover:scale-102 transition-all duration-500 hover:shadow-blue-500/20">
      <div className="space-y-3 sm:space-y-4">
        {renderBoard()}
      </div>
    </div>
  );
});
Board.displayName = 'Board';

export default Board;
