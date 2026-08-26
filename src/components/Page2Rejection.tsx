import React from 'react';
import { ShinchanCryingSVG } from '../utils/shinchanAssets';
import { playBoing } from '../utils/soundEffects';

interface Page2RejectionProps {
  onTryAgain: () => void;
  soundEnabled: boolean;
}

export const Page2Rejection: React.FC<Page2RejectionProps> = ({ onTryAgain, soundEnabled }) => {
  const handleTryAgain = () => {
    playBoing(soundEnabled);
    onTryAgain();
  };

  return (
    <div id="page-2" className="flex flex-col items-center justify-between text-center min-h-[460px] py-4 px-2 select-none">
      {/* Shocked Drama Heading */}
      <div className="space-y-1">
        <h1 className="text-5xl sm:text-7xl font-black text-[#D32F2F] tracking-tighter font-comic uppercase">
          HOW DARE Y!
        </h1>
        <p className="text-sm font-mono uppercase tracking-widest text-[#8D6E63]">
          (Did you really just click NO?! 😭)
        </p>
      </div>

      {/* Endless Spinning Crying Shinchan in border frame */}
      <div className="relative my-4 flex items-center justify-center">
        {/* Animated tear drops */}
        <div className="absolute -top-4 -left-8 text-3xl animate-bounce">💧</div>
        <div className="absolute -top-4 -right-8 text-3xl animate-bounce delay-150">💧</div>
        <div className="absolute -bottom-3 text-2xl animate-pulse">💔</div>

        {/* Static white box with thick #F44336 border */}
        <div className="w-48 h-48 sm:w-56 sm:h-56 bg-white border-8 border-[#F44336] rounded-2xl flex items-center justify-center p-3 shadow-xl">
          <ShinchanCryingSVG className="w-full h-full" />
        </div>
      </div>

      {/* Try Again CTA */}
      <div className="space-y-3 w-full max-w-sm flex flex-col items-center">
        <button
          id="btn-rejection-try-again"
          onClick={handleTryAgain}
          className="px-10 py-4 btn-3d-orange text-white text-xl font-bold rounded-2xl cursor-pointer active:scale-95 transition-all font-comic"
        >
          <span className="flex items-center justify-center gap-2">
            TRY AGAIN... 🔄
          </span>
        </button>
      </div>
    </div>
  );
};
