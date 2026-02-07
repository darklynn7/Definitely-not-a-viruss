
import React, { useEffect, useState } from 'react';
import { PartyPopper } from 'lucide-react';

export const SuccessScreen: React.FC = () => {
  const [showConfetti, setShowConfetti] = useState(false);

  useEffect(() => {
    setShowConfetti(true);
  }, []);

  return (
    <div className="bg-white/90 backdrop-blur-md p-10 md:p-16 rounded-[2.5rem] shadow-2xl border-4 border-rose-300 max-w-lg w-full text-center relative z-20 animate-in zoom-in spin-in-1 duration-700">
      {showConfetti && <ConfettiOverlay />}
      
      <div className="mb-8 flex justify-center">
        <div className="bg-rose-100 p-6 rounded-full">
          <PartyPopper className="w-20 h-20 text-rose-600 animate-bounce" />
        </div>
      </div>

      <h1 className="text-5xl md:text-6xl font-bold text-rose-600 mb-6 cursive">
        YAY!! 🎉
      </h1>
      
      <h2 className="text-2xl md:text-3xl font-semibold text-rose-500 mb-6">
        Bedste valg nogensinde 🥰💘
      </h2>

      <div className="flex justify-center mb-8">
        <img 
          src="https://media1.giphy.com/media/v1.Y2lkPTc5MGI3NjExM2Zic3B1Y3F3Y3ZxbzJ6N216bmZyejZ6Y3d0eHR1Y3F3Y3ZxbzJ6JmVwPXYxX2ludGVybmFsX2dpZl9ieV9pZCZjdD1n/MDJ9IbxxvDUQM/giphy.gif" 
          alt="Happy cat" 
          className="rounded-2xl shadow-lg border-4 border-rose-100 w-64 h-auto"
        />
      </div>

      <p className="text-rose-400 text-lg font-medium italic">
        Jeg vidste, du ikke kunne sige nej! 😉 Vi ses den 14. februar! 🌹
      </p>

      {/* Floating Mini Hearts in Card */}
      <div className="absolute top-10 left-10 text-2xl animate-pulse">💕</div>
      <div className="absolute bottom-10 right-10 text-2xl animate-pulse delay-75">💞</div>
      <div className="absolute top-20 right-20 text-2xl animate-pulse delay-150">✨</div>
    </div>
  );
};

const ConfettiOverlay: React.FC = () => {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-[2.5rem]">
      {Array.from({ length: 50 }).map((_, i) => (
        <div
          key={i}
          className="absolute w-2 h-2 rounded-full animate-confetti"
          style={{
            left: `${Math.random() * 100}%`,
            top: `-5%`,
            backgroundColor: ['#fb7185', '#fda4af', '#fff1f2', '#f43f5e', '#ffdada'][Math.floor(Math.random() * 5)],
            animationDelay: `${Math.random() * 3}s`,
            animationDuration: `${2 + Math.random() * 2}s`,
          }}
        />
      ))}
      <style>{`
        @keyframes confetti {
          0% { transform: translateY(0) rotate(0deg); }
          100% { transform: translateY(600px) rotate(720deg); opacity: 0; }
        }
        .animate-confetti {
          animation-name: confetti;
          animation-timing-function: cubic-bezier(.37,0,.63,1);
          animation-iteration-count: infinite;
        }
      `}</style>
    </div>
  );
};
