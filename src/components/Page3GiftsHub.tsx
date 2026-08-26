import React from 'react';
import { GiftBox3D } from '../utils/shinchanAssets';
import { playPop } from '../utils/soundEffects';

interface Page3GiftsHubProps {
  onOpenGift1: () => void;
  onOpenGift2: () => void;
  onOpenGift3: () => void;
  openedGifts: { gift1: boolean; gift2: boolean; gift3: boolean };
  soundEnabled: boolean;
}

export const Page3GiftsHub: React.FC<Page3GiftsHubProps> = ({
  onOpenGift1,
  onOpenGift2,
  onOpenGift3,
  openedGifts,
  soundEnabled,
}) => {
  const handleGiftClick = (callback: () => void) => {
    playPop(soundEnabled);
    callback();
  };

  return (
    <div id="page-3" className="flex flex-col items-center justify-between text-center min-h-[460px] py-4 px-2 select-none">
      {/* Header */}
      <div className="space-y-1">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#E65100] tracking-tight font-comic">
          Each gift has something for you...
        </h2>
        <p className="text-xs sm:text-sm text-[#8D6E63] font-mono uppercase tracking-wider">
          Click on any gift to open and explore the surprise ✨
        </p>
      </div>

      {/* 3 Distinct Gift Boxes matching Design */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-10 my-6 w-full max-w-2xl px-2">
        {/* Gift 1: Chaos & Love */}
        <div className="w-full sm:w-1/3">
          <GiftBox3D
            number={1}
            title="Sibling Chaos & Award"
            subtitle="Intro & Sister Trophy 🏆"
            emojiIcon="🎁"
            accentColor="rose"
            opened={openedGifts.gift1}
            onClick={() => handleGiftClick(onOpenGift1)}
          />
        </div>

        {/* Gift 2: Memories */}
        <div className="w-full sm:w-1/3">
          <GiftBox3D
            number={2}
            title="Memories & Polaroids"
            subtitle="Polaroids & Nostalgia 📸"
            emojiIcon="🍰"
            accentColor="green"
            opened={openedGifts.gift2}
            onClick={() => handleGiftClick(onOpenGift2)}
          />
        </div>

        {/* Gift 3: You Are My... */}
        <div className="w-full sm:w-1/3">
          <GiftBox3D
            number={3}
            title="You Are My... & Letter"
            subtitle="Cheeky Truth & Letter 💌"
            emojiIcon="🧸"
            accentColor="blue"
            opened={openedGifts.gift3}
            onClick={() => handleGiftClick(onOpenGift3)}
          />
        </div>
      </div>

      {/* Footer Prompt */}
      <div className="pt-2 text-xs sm:text-sm font-mono text-[#8D6E63] flex items-center gap-2">
        <span>✨ Dedicated with love for Raksha Bandhan ❤️</span>
      </div>
    </div>
  );
};
