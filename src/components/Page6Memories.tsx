import React, { useState } from 'react';
import { playPop, playHeartChime } from '../utils/soundEffects';

interface Page6MemoriesProps {
  onBackToHub: () => void;
  soundEnabled: boolean;
}

interface PhotoItem {
  id: number;
  url: string;
  caption: string;
  tag: string;
  rotation: string;
}

const DEFAULT_PHOTOS: PhotoItem[] = [
  {
    id: 1,
    url: 'https://images.unsplash.com/photo-1543807535-eceef0bc6599?w=500&auto=format&fit=crop&q=80',
    caption: 'Cute childhood laughs',
    tag: 'Little us 🐣',
    rotation: '-rotate-2',
  },
  {
    id: 2,
    url: 'https://images.unsplash.com/photo-1516627145497-ae6968895b74?w=500&auto=format&fit=crop&q=80',
    caption: 'Best prank partner',
    tag: 'Big Smile 😄',
    rotation: 'rotate-2',
  },
  {
    id: 3,
    url: 'https://images.unsplash.com/photo-1485546246426-74dc88dec4d9?w=500&auto=format&fit=crop&q=80',
    caption: 'Superhero dress-up day',
    tag: 'Captains 🦸‍♂️',
    rotation: '-rotate-1',
  },
  {
    id: 4,
    url: 'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?w=500&auto=format&fit=crop&q=80',
    caption: 'Random silly candid moments',
    tag: 'Forever Duo ✨',
    rotation: 'rotate-3',
  },
];

export const Page6Memories: React.FC<Page6MemoriesProps> = ({ onBackToHub, soundEnabled }) => {
  const [photos] = useState<PhotoItem[]>(DEFAULT_PHOTOS);
  const [selectedPhoto, setSelectedPhoto] = useState<PhotoItem | null>(null);

  const handleNext = () => {
    playPop(soundEnabled);
    onBackToHub();
  };

  const handlePhotoClick = (photo: PhotoItem) => {
    playHeartChime(soundEnabled);
    setSelectedPhoto(photo);
  };

  // Letter tiles for bunting "MEMORIES" matching design
  const letters = [
    { char: 'M', bg: 'bg-[#D32F2F] text-white -rotate-6' },
    { char: 'E', bg: 'bg-[#FF9800] text-white rotate-3' },
    { char: 'M', bg: 'bg-[#FBC02D] text-white -rotate-3' },
    { char: 'O', bg: 'bg-[#4CAF50] text-white rotate-6' },
    { char: 'R', bg: 'bg-[#2196F3] text-white -rotate-12' },
    { char: 'I', bg: 'bg-[#9C27B0] text-white rotate-2' },
    { char: 'E', bg: 'bg-[#D32F2F] text-white -rotate-6' },
    { char: 'S', bg: 'bg-[#FF5722] text-white rotate-12' },
  ];

  return (
    <div id="page-6" className="relative flex flex-col justify-between min-h-[470px] py-3 px-2 sm:px-4 select-none">
      {/* Top Scrapbook Bunting Banner "MEMORIES" */}
      <div className="flex flex-col items-center pt-1 pb-3">
        <div className="flex items-center justify-center gap-1 sm:gap-2">
          {letters.map((item, idx) => (
            <div
              key={idx}
              className={`px-3 py-1.5 sm:px-4 sm:py-2 rounded-lg shadow-sm font-bold text-lg sm:text-2xl font-comic transform ${item.bg}`}
            >
              {item.char}
            </div>
          ))}
          <span className="text-xl animate-pulse ml-1">✨</span>
        </div>
      </div>

      {/* Clothesline Graphic & 4 Hanging Polaroids */}
      <div className="relative my-auto py-4">
        {/* Clothesline wire from design */}
        <div className="absolute top-5 left-2 right-2 h-[2px] bg-[#8D6E63]/40 shadow-xs" />
        
        {/* Photos Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-5 relative z-10 px-2">
          {photos.map((photo) => (
            <div
              key={photo.id}
              onClick={() => handlePhotoClick(photo)}
              className={`relative flex flex-col items-center group cursor-pointer transition-all duration-300 hover:scale-105 hover:z-20 ${photo.rotation}`}
            >
              {/* Clothespin & Red Ribbon */}
              <div className="relative -top-2.5 z-20 flex flex-col items-center">
                <div className="clothes-peg" />
                <div className="text-red-500 text-xs -mt-1 font-bold">🎀</div>
              </div>

              {/* Polaroid Frame matching design */}
              <div
                className="w-full bg-white p-2.5 pb-6 rounded-xl shadow-md border-2 border-red-200 flex flex-col items-center"
              >
                {/* Image Container */}
                <div className="w-full aspect-[4/3] rounded-lg overflow-hidden relative bg-amber-50 shadow-inner">
                  <img
                    src={photo.url}
                    alt={photo.caption}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-1 right-1 bg-black/50 text-[10px] text-white px-1.5 py-0.5 rounded font-mono">
                    {photo.tag}
                  </div>
                </div>

                <p className="font-comic text-[#5D4037] text-xs sm:text-sm font-bold text-center mt-2 leading-tight">
                  {photo.caption}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Navigation Footer */}
      <div className="flex items-center justify-between px-3 pt-2">
        <span className="text-xs font-mono text-[#8D6E63] uppercase tracking-wider">
          Gift #2: The Golden Childhood Album
        </span>
        <button
          id="btn-memories-next"
          onClick={handleNext}
          className="text-4xl sm:text-5xl text-[#E65100] hover:text-[#D32F2F] hover:translate-x-1 transition-transform cursor-pointer font-bold"
          title="Return to Gifts Hub"
        >
          ➜
        </button>
      </div>

      {/* Lightbox Modal for Full View */}
      {selectedPhoto && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setSelectedPhoto(null)}
        >
          <div
            className="bg-white p-4 pb-8 rounded-2xl max-w-md w-full shadow-2xl border-4 border-amber-200 animate-scale-up"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden shadow-md">
              <img
                src={selectedPhoto.url}
                alt={selectedPhoto.caption}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="mt-4 text-center space-y-1">
              <h3 className="text-2xl font-caveat font-bold text-[#b92b27]">
                {selectedPhoto.caption}
              </h3>
              <p className="text-xs font-comic text-slate-600">
                A treasured memory with my sister 💕
              </p>
            </div>
            <div className="mt-4 text-center">
              <button
                onClick={() => setSelectedPhoto(null)}
                className="px-6 py-1.5 bg-amber-100 hover:bg-amber-200 text-amber-900 rounded-full font-fredoka text-sm font-semibold cursor-pointer"
              >
                Close ✕
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
