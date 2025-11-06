import { memo, useMemo } from 'react';

// Single Confetti Piece Component
const ConfettiPiece = memo(({ delay, left, color }) => (
  <div
    className="absolute w-3 h-3 opacity-80"
    style={{
      left: `${left}%`,
      animationDelay: `${delay}s`,
      animation: 'confetti-fall 3s linear infinite',
      background: color
    }}
  />
));
ConfettiPiece.displayName = 'ConfettiPiece';

// Confetti Animation Component - Celebration effect when someone wins
const Confetti = memo(() => {
  // Generate confetti pieces array - memoized
  const confettiPieces = useMemo(() => 
    Array.from({ length: 50 }, (_, i) => ({
      id: i,
      delay: Math.random() * 3,
      left: Math.random() * 100,
      color: `hsl(${Math.random() * 360}, 70%, 60%)`
    })),
    []
  );

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      {confettiPieces.map(piece => (
        <ConfettiPiece 
          key={piece.id}
          delay={piece.delay}
          left={piece.left}
          color={piece.color}
        />
      ))}
    </div>
  );
});
Confetti.displayName = 'Confetti';

export default Confetti;
