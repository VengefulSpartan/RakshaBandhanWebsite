import React from 'react';
import { ShinchanCheekySVG } from '../utils/shinchanAssets';
import { playPop, playBoing } from '../utils/soundEffects';

interface Page7YouAreMyProps {
  onNext: () => void;
  soundEnabled: boolean;
}

export const Page7YouAreMy: React.FC<Page7YouAreMyProps> = ({ onNext, soundEnabled }) => {
  const handleNext = () => {
    playPop(soundEnabled);
    onNext();
  };

  const handlePillClick = () => {
    playBoing(soundEnabled);
  };

  return (
    <div id="page-7" className="relative flex flex-col items-center justify-center min-h-[470px] py-4 px-2 sm:px-4 select-none">
      {/* Title */}
      <div className="text-center mb-4">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#D32F2F] tracking-tight font-comic">
          YOU ARE MY...
        </h2>
        <p className="text-xs sm:text-sm font-mono text-[#8D6E63] uppercase tracking-wider">
          (All the chaotic roles you play in my life)
        </p>
      </div>

      {/* Centerpiece Container with Shinchan and Surrounding Labels */}
      <div className="relative w-full max-w-xl mx-auto min-h-[290px] sm:min-h-[320px] flex items-center justify-center">
        {/* Central Shinchan in orange border circle from design */}
        <div className="w-48 h-48 sm:w-60 sm:h-60 bg-white rounded-full border-4 border-orange-400 flex items-center justify-center p-3 shadow-md">
          <ShinchanCheekySVG className="w-full h-full" />
        </div>

        {/* --- Label 1: Top Left - "✨ My Lifeline" --- */}
        <div 
          onClick={handlePillClick}
          className="absolute top-2 left-2 sm:left-4 z-20 bg-white p-2.5 sm:p-3 rounded-xl border-2 border-red-400 shadow-sm font-comic font-bold text-xs sm:text-sm text-[#D32F2F] cursor-pointer hover:scale-110 transition-transform"
        >
          ✨ My Lifeline
        </div>

        {/* --- Label 2: Top Right - "🗺️ Google Maps" --- */}
        <div 
          onClick={handlePillClick}
          className="absolute top-2 right-2 sm:right-4 z-20 bg-white p-2.5 sm:p-3 rounded-xl border-2 border-blue-400 shadow-sm font-comic font-bold text-xs sm:text-sm text-[#1976D2] cursor-pointer hover:scale-110 transition-transform"
        >
          🗺️ Google Maps
        </div>

        {/* --- Label 3: Bottom Left - "🍕 Food Stealer" --- */}
        <div 
          onClick={handlePillClick}
          className="absolute bottom-2 left-2 sm:left-4 z-20 bg-white p-2.5 sm:p-3 rounded-xl border-2 border-green-400 shadow-sm font-comic font-bold text-xs sm:text-sm text-[#388E3C] cursor-pointer hover:scale-110 transition-transform"
        >
          🍕 Food Stealer
        </div>

        {/* --- Label 4: Bottom Right - "💳 Bank Account" --- */}
        <div 
          onClick={handlePillClick}
          className="absolute bottom-2 right-2 sm:right-4 z-20 bg-white p-2.5 sm:p-3 rounded-xl border-2 border-yellow-500 shadow-sm font-comic font-bold text-xs sm:text-sm text-[#F57F17] cursor-pointer hover:scale-110 transition-transform"
        >
          💳 Bank Account
        </div>

        {/* --- Label 5: Middle Right - "😭 Crybaby" --- */}
        <div 
          onClick={handlePillClick}
          className="absolute top-1/2 -translate-y-1/2 -right-1 sm:right-0 z-20 bg-white p-2 sm:p-2.5 rounded-xl border-2 border-purple-400 shadow-sm font-comic font-bold text-xs sm:text-sm text-[#7B1FA2] cursor-pointer hover:scale-110 transition-transform"
        >
          😭 Crybaby
        </div>

        {/* --- Label 6: Middle Left - "🎭 Entertainment" --- */}
        <div 
          onClick={handlePillClick}
          className="absolute top-1/2 -translate-y-1/2 -left-1 sm:left-0 z-20 bg-white p-2 sm:p-2.5 rounded-xl border-2 border-orange-400 shadow-sm font-comic font-bold text-xs sm:text-sm text-[#E65100] cursor-pointer hover:scale-110 transition-transform"
        >
          🍿 24/7 Fun
        </div>
      </div>

      {/* Big Circular Next Button from design */}
      <button
        id="btn-you-are-my-next"
        onClick={handleNext}
        className="mt-6 sm:mt-8 text-3xl sm:text-4xl btn-3d-saffron text-white w-14 h-14 sm:w-18 sm:h-18 rounded-full flex items-center justify-center cursor-pointer active:scale-95 transition-all"
        title="Open Final Letter"
      >
        ➜
      </button>
    </div>
  );
};
