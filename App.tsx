
import React, { useState, useCallback, useEffect } from 'react';
import { Heart, Stars, PartyPopper, HeartHandshake } from 'lucide-react';
import { ValentineCard } from './components/ValentineCard';
import { BackgroundHearts } from './components/BackgroundHearts';
import { SuccessScreen } from './components/SuccessScreen';

const App: React.FC = () => {
  const [accepted, setAccepted] = useState(false);
  const [noCount, setNoCount] = useState(0);

  const handleYes = useCallback(() => {
    setAccepted(true);
  }, []);

  const handleNoClick = useCallback(() => {
    setNoCount(prev => prev + 1);
  }, []);

  return (
    <main className="min-h-screen w-full bg-[#fff5f5] flex items-center justify-center p-4 relative overflow-hidden">
      <BackgroundHearts count={20} />
      
      {!accepted ? (
        <ValentineCard 
          noCount={noCount} 
          onYes={handleYes} 
          onNo={handleNoClick} 
        />
      ) : (
        <SuccessScreen />
      )}

      {/* Footer Decoration */}
      <div className="absolute bottom-4 left-0 w-full text-center text-rose-300 text-sm select-none">
        Made with 💖 for you
      </div>
    </main>
  );
};

export default App;
