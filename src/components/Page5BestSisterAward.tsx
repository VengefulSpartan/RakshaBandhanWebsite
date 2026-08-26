import React from 'react';
import confetti from 'canvas-confetti';
import { ShinchanHeartHandsSVG } from '../utils/shinchanAssets';
import { playHeartChime } from '../utils/soundEffects';

interface Page5BestSisterAwardProps {
  sisterName: string;
  onBackToHub: () => void;
  soundEnabled: boolean;
}

export const Page5BestSisterAward: React.FC<Page5BestSisterAwardProps> = ({
  sisterName,
  onBackToHub,
  soundEnabled,
}) => {
  const handleClaim = () => {
    playHeartChime(soundEnabled);
    confetti({
      particleCount: 70,
      spread: 60,
      origin: { y: 0.5 },
      colors: ['#ffd700', '#ff6b6b', '#ffa502', '#ffffff']
    });
    setTimeout(() => {
      onBackToHub();
    }, 400);
  };

  return (
    <div id="page-5" className="relative flex flex-col items-center justify-center min-h-[460px] py-2 px-2 select-none">
      {/* Certificate Frame with double gold border from design */}
      <div className="w-full max-w-[760px] border-[8px] sm:border-[12px] border-double border-[#FFC107] bg-white p-6 sm:p-10 flex flex-col items-center justify-center text-center shadow-inner relative rounded-2xl">
        {/* Top Right Medal from design */}
        <div className="absolute top-3 right-3 sm:top-4 sm:right-4 text-4xl sm:text-6xl animate-float">
          🎖️
        </div>

        {/* Certificate Header */}
        <h2 className="text-3xl sm:text-5xl lg:text-6xl font-serif text-[#E65100] mb-2 sm:mb-3 font-bold tracking-tight">
          Best Sister Award
        </h2>

        {/* Gold Divider Line from design */}
        <div className="w-1/2 h-1 bg-[#FFC107] mb-4 sm:mb-6 rounded-full" />

        {/* Subtitle */}
        <p className="text-sm sm:text-lg text-gray-500 mb-2 italic font-serif">
          this award is presented to:
        </p>
        
        {/* Recipient Name with underline from design */}
        <p className="text-2xl sm:text-4xl font-bold text-black border-b-2 border-black px-8 sm:px-12 mb-4 sm:mb-5 font-comic">
          {sisterName || 'Lara Jean'}
        </p>

        {/* Citation text */}
        <p className="max-w-md text-gray-700 leading-relaxed text-xs sm:text-base font-comic mb-4">
          For listening to all my endless rants, keeping my secrets (mostly), and being the person I can always steal snacks from. You truly are the goat! 🐐✨
        </p>

        {/* Graphic: Shinchan Heart Hands */}
        <div className="flex items-center gap-2 mb-2">
          <div className="w-20 h-20 sm:w-24 sm:h-24">
            <ShinchanHeartHandsSVG className="w-full h-full" />
          </div>
          <span className="text-xs sm:text-sm font-comic text-[#E65100] font-bold">
            Certified #1 Sister in the Universe! ❤️
          </span>
        </div>

        {/* Action Button from design */}
        <button
          id="btn-award-back"
          onClick={handleClaim}
          className="mt-2 sm:mt-4 px-8 sm:px-12 py-3 btn-3d-saffron text-white rounded-full font-bold text-base sm:text-lg cursor-pointer active:scale-95 transition-all font-comic"
        >
          CLICK ME TO GO BACK ➜
        </button>
      </div>
    </div>
  );
};
