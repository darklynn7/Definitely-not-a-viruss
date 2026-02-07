
import React from 'react';

interface BackgroundHeartsProps {
  count: number;
}

export const BackgroundHearts: React.FC<BackgroundHeartsProps> = ({ count }) => {
  const hearts = Array.from({ length: count }).map((_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    delay: `${Math.random() * 5}s`,
    duration: `${10 + Math.random() * 10}s`,
    size: `${15 + Math.random() * 25}px`,
  }));

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden select-none">
      {hearts.map((heart) => (
        <div
          key={heart.id}
          className="absolute text-rose-200/40 animate-float"
          style={{
            left: heart.left,
            bottom: '-10%',
            fontSize: heart.size,
            animationDelay: heart.delay,
            animationDuration: heart.duration,
          }}
        >
          ❤️
        </div>
      ))}
      <style>{`
        @keyframes float {
          0% {
            transform: translateY(0) rotate(0deg);
            opacity: 0;
          }
          10% {
            opacity: 1;
          }
          90% {
            opacity: 1;
          }
          100% {
            transform: translateY(-120vh) rotate(360deg);
            opacity: 0;
          }
        }
        .animate-float {
          animation-name: float;
          animation-timing-function: linear;
          animation-iteration-count: infinite;
        }
      `}</style>
    </div>
  );
};
