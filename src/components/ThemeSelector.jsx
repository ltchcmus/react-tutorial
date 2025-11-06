import { memo, useMemo } from 'react';

// Theme Button Component - Individual theme selector button
const ThemeButton = memo(({ theme, isActive, onClick }) => (
  <button
    onClick={onClick}
    className={`px-6 py-4 rounded-xl font-bold text-lg transition-all duration-300 
                transform hover:scale-110 active:scale-95 shadow-xl border-2
                ${isActive 
                  ? 'bg-gradient-to-r ' + theme.gradient + ' border-white scale-110 shadow-2xl' 
                  : 'bg-gray-700 hover:bg-gray-600 border-gray-500'
                }`}
  >
    {theme.icon} {theme.name}
  </button>
));
ThemeButton.displayName = 'ThemeButton';

// Theme Selector Component - Switch between visual themes
const ThemeSelector = memo(({ currentTheme, onThemeChange }) => {
  // Available themes configuration - memoized
  const themes = useMemo(() => [
    { id: 'classic', name: 'Classic', icon: '🎨', gradient: 'from-gray-600 to-gray-700' },
    { id: 'neon', name: 'Neon', icon: '⚡', gradient: 'from-purple-600 to-pink-600' },
    { id: 'forest', name: 'Forest', icon: '🌲', gradient: 'from-green-600 to-emerald-600' },
    { id: 'ocean', name: 'Ocean', icon: '🌊', gradient: 'from-blue-600 to-cyan-600' },
  ], []);

  return (
    <div className="flex flex-wrap gap-4 justify-center">
      {themes.map(theme => (
        <ThemeButton
          key={theme.id}
          theme={theme}
          isActive={currentTheme === theme.id}
          onClick={() => onThemeChange(theme.id)}
        />
      ))}
    </div>
  );
});
ThemeSelector.displayName = 'ThemeSelector';

export default ThemeSelector;
