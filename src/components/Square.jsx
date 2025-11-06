import { memo, useMemo } from 'react';

// Square Component - Individual cell in the game board
const Square = memo(({ value, onSquareClick, isWinning, theme, isLastMove }) => {
  // Theme-based color configuration - memoized
  const themeColors = useMemo(() => {
    const themes = {
      classic: {
        bg: 'bg-gradient-to-br from-gray-700 to-gray-800',
        hover: 'hover:from-gray-600 hover:to-gray-700',
        winning: 'bg-gradient-to-br from-yellow-400 via-orange-500 to-red-500',
        lastMove: 'bg-gradient-to-br from-blue-800 to-blue-900',
        border: 'border-gray-600',
        hoverBorder: 'hover:border-gray-500',
        x: 'text-blue-400',
        o: 'text-pink-400',
        shadow: 'shadow-gray-900/50'
      },
      neon: {
        bg: 'bg-gradient-to-br from-purple-900 to-indigo-900',
        hover: 'hover:from-purple-800 hover:to-indigo-800',
        winning: 'bg-gradient-to-br from-cyan-400 via-purple-500 to-pink-500',
        lastMove: 'bg-gradient-to-br from-cyan-800 to-cyan-900',
        border: 'border-purple-600',
        hoverBorder: 'hover:border-pink-500',
        x: 'text-cyan-300',
        o: 'text-pink-300',
        shadow: 'shadow-purple-900/50'
      },
      forest: {
        bg: 'bg-gradient-to-br from-green-800 to-emerald-900',
        hover: 'hover:from-green-700 hover:to-emerald-800',
        winning: 'bg-gradient-to-br from-lime-400 via-green-500 to-emerald-600',
        lastMove: 'bg-gradient-to-br from-lime-800 to-lime-900',
        border: 'border-green-700',
        hoverBorder: 'hover:border-lime-500',
        x: 'text-lime-300',
        o: 'text-emerald-300',
        shadow: 'shadow-green-900/50'
      },
      ocean: {
        bg: 'bg-gradient-to-br from-blue-800 to-cyan-900',
        hover: 'hover:from-blue-700 hover:to-cyan-800',
        winning: 'bg-gradient-to-br from-sky-400 via-blue-500 to-cyan-600',
        lastMove: 'bg-gradient-to-br from-sky-800 to-sky-900',
        border: 'border-blue-700',
        hoverBorder: 'hover:border-sky-500',
        x: 'text-sky-300',
        o: 'text-teal-300',
        shadow: 'shadow-blue-900/50'
      }
    };
    return themes[theme] || themes.classic;
  }, [theme]);

  const baseClasses = "w-32 h-32 sm:w-36 sm:h-36 md:w-40 md:h-40 lg:w-44 lg:h-44 text-6xl sm:text-7xl font-bold rounded-2xl transition-all duration-300 border-4 shadow-2xl hover:scale-110 active:scale-95";
  
  let colorClasses = `${themeColors.bg} ${themeColors.hover} ${themeColors.border} ${themeColors.hoverBorder} ${themeColors.shadow}`;
  let animationClasses = "";
  
  if (isWinning) {
    colorClasses = `${themeColors.winning} border-yellow-300 animate-bounce-spin shadow-yellow-500/50`;
    animationClasses = "animate-wiggle";
  } else if (isLastMove) {
    colorClasses = `${themeColors.lastMove} ${themeColors.border} shadow-blue-500/30`;
    animationClasses = "animate-super-pop";
  }

  const textColor = value === 'X' ? themeColors.x : value === 'O' ? themeColors.o : '';

  return (
    <button
      className={`${baseClasses} ${colorClasses} ${animationClasses} ${textColor}`}
      onClick={onSquareClick}
    >
      {value}
    </button>
  );
});
Square.displayName = 'Square';

export default Square;
