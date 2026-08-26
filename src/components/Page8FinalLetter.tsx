import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';
import { ShinchanHeartEyesSVG, SHINCHAN_GIFS } from '../utils/shinchanAssets';
import { playCheer, playHeartChime } from '../utils/soundEffects';

interface Page8FinalLetterProps {
  sisterName: string;
  onRestart: () => void;
  onBackToHub: () => void;
  soundEnabled: boolean;
}

export const Page8FinalLetter: React.FC<Page8FinalLetterProps> = ({
  sisterName,
  onRestart,
  onBackToHub,
  soundEnabled,
}) => {
  useEffect(() => {
    // Fire festive celebration confetti
    const timer = setTimeout(() => {
      playHeartChime(soundEnabled);
      confetti({
        particleCount: 100,
        spread: 90,
        origin: { y: 0.5 },
        colors: ['#ff4d4d', '#ff9f43', '#ffd32a', '#ff6b81', '#f368e0']
      });
    }, 300);
    return () => clearTimeout(timer);
  }, [soundEnabled]);

  const handleCelebrateMore = () => {
    playCheer(soundEnabled);
    confetti({
      particleCount: 120,
      spread: 100,
      origin: { y: 0.6 },
    });
  };

  return (
    <div id="page-8" className="relative flex flex-col justify-between min-h-[470px] py-4 px-2 sm:px-6 select-none">
      {/* 2-Column layout matching Design */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-8 my-auto">
        {/* Left Side: Envelope / Letter Card */}
        <div className="w-full md:w-3/5 bg-[#FFF9F0] border-2 border-[#D7CCC8] p-6 sm:p-7 rounded-2xl shadow-md text-[#5D4037] relative">
          {/* Washi tape at top */}
          <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-[#FFCDD2] w-24 h-6 rotate-1 opacity-90 rounded-xs border border-red-300 shadow-xs" />

          {/* Letter text */}
          <h3 className="text-2xl sm:text-3xl font-bold mb-3 font-comic text-[#D32F2F]">
            Dearest {sisterName || 'Sissy'},
          </h3>
          
          <p className="mb-3 leading-relaxed font-comic text-sm sm:text-base text-[#5D4037]">
            Thank you for being my rock, my secret-keeper, and my lifetime best friend. Even though we fight over the TV remote and stolen snacks, I couldn&apos;t imagine life without you. You are truly irreplaceable!
          </p>

          <p className="font-bold text-right font-comic text-base sm:text-lg text-[#D32F2F] mb-4">
            Always your loving sibling ❤️
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-[#D7CCC8]/60">
            <button
              id="btn-happy-rakhi-restart"
              onClick={onRestart}
              className="px-6 sm:px-8 py-3 btn-3d-red text-white font-bold rounded-xl flex items-center gap-2 cursor-pointer active:scale-95 transition-all text-base sm:text-lg font-comic"
            >
              <span>Happy Rakhi!</span>
              <span>🎉</span>
            </button>

            <button
              id="btn-letter-confetti"
              onClick={handleCelebrateMore}
              className="px-5 py-3 btn-3d-saffron text-white font-bold rounded-xl flex items-center gap-2 cursor-pointer active:scale-95 transition-all text-sm sm:text-base font-comic"
            >
              <span>More Confetti</span>
              <span>✨</span>
            </button>
          </div>
        </div>

        {/* Right Side: Shinchan Bouquet & Tulips */}
        <div className="w-full md:w-2/5 flex flex-col items-center gap-4">
          <div className="relative w-40 h-40 sm:w-52 sm:h-52 bg-white rounded-3xl p-3 border-4 border-amber-200 shadow-lg flex items-center justify-center">
            <ShinchanHeartEyesSVG className="w-full h-full" />
          </div>

          <div className="bg-white px-5 py-2 rounded-full border-2 border-red-300 shadow-sm text-center font-bold text-base sm:text-lg text-[#D32F2F] font-comic animate-pulse">
            World&apos;s Best Sister! 💐
          </div>

          <button
            id="btn-letter-hub-return"
            onClick={onBackToHub}
            className="text-xs font-mono text-[#8D6E63] hover:text-[#D32F2F] underline cursor-pointer"
          >
            ← Return to Gifts Hub
          </button>
        </div>
      </div>
    </div>
  );
};
