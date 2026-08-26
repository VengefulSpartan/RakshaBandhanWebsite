import React, { useState } from 'react';
import { ShinchanGuitarSVG, RakhiMandalaSVG } from '../utils/shinchanAssets';
import { playPop } from '../utils/soundEffects';

interface Page4Gift1IntroProps {
  recipientTitle: string;
  onNext: () => void;
  soundEnabled: boolean;
}

const DEFAULT_INTRO_PHOTO = 'https://images.unsplash.com/photo-1543807535-eceef0bc6599?w=500&auto=format&fit=crop&q=80';

export const Page4Gift1Intro: React.FC<Page4Gift1IntroProps> = ({
  recipientTitle,
  onNext,
  soundEnabled,
}) => {
  const [photoUrl] = useState<string>(() => {
    return localStorage.getItem('rakhi_polaroid_photo') || DEFAULT_INTRO_PHOTO;
  });

  const handleNext = () => {
    playPop(soundEnabled);
    onNext();
  };

  return (
    <div id="page-4" className="relative flex flex-col justify-between min-h-[460px] py-4 px-2 sm:px-6 select-none overflow-hidden">
      {/* Decorative Rakhi Mandala */}
      <div className="absolute top-2 left-4 z-10">
        <RakhiMandalaSVG className="w-14 h-14 sm:w-16 sm:h-16 drop-shadow-sm" />
      </div>

      {/* Main Content Layout */}
      <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-14 my-auto pt-6 pb-2">
        {/* Left Side: Typography and Greeting */}
        <div className="w-full md:w-1/2 flex flex-col gap-4 text-left">
          <h2 className="text-4xl sm:text-5xl font-black text-[#D32F2F] tracking-tight font-comic">
            HAPPY Rakshabandhan
          </h2>
          
          <p className="text-xl sm:text-2xl leading-relaxed text-[#5D4037] font-comic">
            Here&apos;s to more laughs, random fights, inside jokes, and all the sibling chaos!{' '}
            <span className="text-[#D32F2F] font-bold bg-[#FFEBEE] px-2 py-0.5 rounded-lg border border-[#FFCDD2]">
              {recipientTitle || 'Nanii♥️'}
            </span>
          </p>

          <button
            id="btn-gift1-next"
            onClick={handleNext}
            className="self-start px-8 py-3 btn-3d-red text-white font-bold rounded-xl flex items-center gap-2 cursor-pointer active:scale-95 transition-all text-lg font-comic mt-2"
          >
            <span>Next →</span>
          </button>
        </div>

        {/* Right Side: Polaroid + Shinchan Guitar */}
        <div className="w-full md:w-1/2 flex flex-col items-center gap-4 relative">
          <div className="bg-white p-4 shadow-xl border border-red-200 transform -rotate-3 hover:rotate-0 transition-transform rounded-xl max-w-[240px] sm:max-w-[260px] relative">
            {/* Washi tape on top */}
            <div className="washi-tape absolute -top-3 left-1/2 -translate-x-1/2 w-16 h-5 rotate-[-2deg] rounded-xs border border-amber-300/40" />
            
            <div className="w-full aspect-[3/4] sm:aspect-[4/5] bg-amber-50 rounded-lg overflow-hidden relative shadow-inner flex items-center justify-center">
              <img
                src={photoUrl}
                alt="Siblings celebrating"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-1 right-1 bg-black/50 text-[10px] text-white px-1.5 rounded font-mono">
                #BestSister
              </div>
            </div>

            <p className="text-center font-comic text-[#8D6E63] text-sm font-bold mt-2">
              Partners in Crime ✌️
            </p>
          </div>

          {/* Shinchan playing guitar */}
          <div className="w-36 h-36 sm:w-44 sm:h-44 pointer-events-none drop-shadow-md">
            <ShinchanGuitarSVG className="w-full h-full" />
          </div>
        </div>
      </div>
    </div>
  );
};
