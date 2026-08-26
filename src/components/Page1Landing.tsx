import React from 'react';
import confetti from 'canvas-confetti';
import { ShinchanDancingSVG } from '../utils/shinchanAssets';
import { playCheer, playDohSilly } from '../utils/soundEffects';

interface Page1LandingProps {
  onYes: () => void;
  onNo: () => void;
  soundEnabled: boolean;
}

export const Page1Landing: React.FC<Page1LandingProps> = ({ onYes, onNo, soundEnabled }) => {
  const handleYes = () => {
    playCheer(soundEnabled);
    // Fire confetti cannons
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#ff4d4d', '#ff9f43', '#ffd32a', '#ff3838', '#ff7979']
    });
    setTimeout(() => {
      onYes();
    }, 450);
  };

  const handleNo = () => {
    playDohSilly(soundEnabled);
    onNo();
  };

  return (
    <div id="page-1" className="flex flex-col items-center justify-between text-center min-h-[460px] py-2 px-2 select-none">
      {/* Warm Cultural Heading */}
      <div className="space-y-1 max-w-2xl mx-auto">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#D32F2F] tracking-tight leading-tight font-comic">
          I have made something for you. Do you wanna see it? 🎁
        </h1>
        <p className="text-xs sm:text-sm text-[#8D6E63] font-mono uppercase tracking-wider">
          (Made with love for Raksha Bandhan)
        </p>
      </div>

      {/* Dancing Shinchan Centerpiece in dashed orange circle */}
      <div className="relative my-4 flex items-center justify-center">
        <div className="absolute -top-3 -left-4 text-2xl animate-pulse">✨</div>
        <div className="absolute -bottom-2 -right-4 text-2xl animate-bounce">💖</div>
        
        <div className="w-56 h-56 sm:w-64 sm:h-64 bg-[#FFE0B2] rounded-full flex items-center justify-center border-4 border-dashed border-[#FF9800] shadow-inner p-3">
          <ShinchanDancingSVG className="w-48 h-48 sm:w-56 sm:h-56" />
        </div>
      </div>

      {/* 3D Action Buttons from Design */}
      <div className="flex items-center justify-center gap-6 sm:gap-12 pt-2">
        {/* YES Button */}
        <button
          id="btn-landing-yes"
          onClick={handleYes}
          className="w-36 sm:w-44 h-14 sm:h-16 btn-3d-green text-white text-2xl font-bold rounded-full flex items-center justify-center cursor-pointer active:scale-95 transition-all font-comic"
        >
          <span className="flex items-center gap-2">
            YES! <span className="text-xl">🎉</span>
          </span>
        </button>

        {/* NO Button */}
        <button
          id="btn-landing-no"
          onClick={handleNo}
          className="w-36 sm:w-44 h-14 sm:h-16 btn-3d-red text-white text-2xl font-bold rounded-full flex items-center justify-center cursor-pointer active:scale-95 transition-all font-comic"
        >
          <span className="flex items-center gap-2">
            NO <span className="text-xl">👀</span>
          </span>
        </button>
      </div>
    </div>
  );
};
