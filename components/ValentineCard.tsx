
import React, { useState, useMemo } from 'react';
import { Heart } from 'lucide-react';

interface ValentineCardProps {
  noCount: number;
  onYes: () => void;
  onNo: () => void;
}

const NO_PHRASES = [
  "Nej 😢",
  "Er du sikker? 🤨",
  "Helt sikker? 🥺",
  "Tænk igen! 💭",
  "Sidste chance! ⚠️",
  "Siger du virkelig nej? 😱",
  "Du knuser mit arbejde... 💔",
  "Don't do this to me! 😭",
  "I'm gonna cry... 🥺",
  "Nu er du ond! 😤",
  "Okay stop! 🛑",
  "Forkert knap 😏",
  "Er det dit endelige svar? 🤔",
  "Pllleeeeaaassseee? 🙏",
  "No way! 🙅‍♂️",
  "Error: Option disabled 🤖",
];

export const ValentineCard: React.FC<ValentineCardProps> = ({ noCount, onYes, onNo }) => {
  const [noPosition, setNoPosition] = useState({ x: 0, y: 0 });

  const currentNoPhrase = useMemo(() => {
    return NO_PHRASES[Math.min(noCount, NO_PHRASES.length - 1)];
  }, [noCount]);

  // The "Yes" button gets progressively bigger
  const yesButtonSize = noCount * 20 + 16; 
  
  // The "No" button gets progressively smaller until it's tiny
  const noButtonScale = Math.max(0.3, 1 - noCount * 0.1);

  const handleNoMouseEnter = () => {
    // Only teleport if they haven't "clicked" too many times
    // or randomly after a few tries to be extra annoying
    if (noCount > 2) {
      const randomX = (Math.random() - 0.5) * 300;
      const randomY = (Math.random() - 0.5) * 300;
      setNoPosition({ x: randomX, y: randomY });
    }
  };

  return (
    <div className="bg-white/80 backdrop-blur-md p-8 md:p-12 rounded-[2.5rem] shadow-2xl border-4 border-rose-100 max-w-lg w-full text-center relative z-10 animate-in fade-in zoom-in duration-500">
      <div className="mb-8 flex justify-center">
        <div className="relative">
          <Heart className="w-24 h-24 text-rose-500 fill-rose-500 animate-pulse" />
          <div className="absolute top-0 -right-2 text-3xl">💖</div>
        </div>
      </div>

      <h1 className="text-4xl md:text-5xl font-bold text-rose-600 mb-4 cursive leading-tight">
        Vil du være min Valentine? 💌
      </h1>
      
      <p className="text-rose-400 mb-10 text-lg font-medium">
        (Der er virkelig kun ét rigtigt svar... 😉)
      </p>

      <div className="flex flex-col md:flex-row items-center justify-center gap-6 min-h-[120px]">
        {/* Yes Button */}
        <button
          onClick={onYes}
          style={{ fontSize: `${yesButtonSize}px`, padding: `${yesButtonSize/2}px ${yesButtonSize}px` }}
          className="bg-rose-500 hover:bg-rose-600 text-white font-bold rounded-full shadow-lg hover:shadow-rose-200 transition-all duration-300 transform hover:scale-105 active:scale-95 flex items-center justify-center gap-2 whitespace-nowrap order-1 md:order-none"
        >
          Ja 😍
        </button>

        {/* No Button */}
        {noCount < 15 && (
          <button
            onClick={onNo}
            onMouseEnter={handleNoMouseEnter}
            style={{ 
              transform: `translate(${noPosition.x}px, ${noPosition.y}px) scale(${noButtonScale})`,
              transition: 'all 0.2s ease-out'
            }}
            className="bg-gray-100 hover:bg-gray-200 text-gray-500 font-bold py-4 px-8 rounded-full shadow-sm hover:shadow-md transition-all duration-300 whitespace-nowrap"
          >
            {currentNoPhrase}
          </button>
        )}
      </div>

      {noCount > 5 && (
        <p className="mt-8 text-rose-300 italic animate-bounce">
          "Ja"-knappen ser ret indbydende ud lige nu...
        </p>
      )}
    </div>
  );
};
