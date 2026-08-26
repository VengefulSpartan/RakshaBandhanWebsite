import React from 'react';

// Shinchan asset URLs with reliable animated GIF links and fallback vector illustrations
export const SHINCHAN_GIFS = {
  // Page 1: Dancing / Butt dance
  dancing: 'https://media.giphy.com/media/132pnhRx4EM7ni/giphy.gif',
  dancingAlt: 'https://media1.tenor.com/m/qE5i_n3kL00AAAAC/shinchan-dance.gif',
  
  // Page 2: Crying / dramatic
  crying: 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExdTZ2YW9jb2h3Y2dlNzNlcmFia2lkOHNwZXJveGd4Mmo1ampmajE4byZlcD12MV9naWZzX3NlYXJjaCZjdD1n/mrD3MQrWRopjqJkZyk/giphy.gif',
  cryingAlt: 'https://media.giphy.com/media/mrD3MQrWRopjqJkZyk/giphy.gif',
  
  // Page 4: Playing Guitar / Rocking out
  guitar: 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExNHV1MmF6cTlvaDloYWNxcDF5ZjlxdXR2cjMydHgyNWtuemtjZGZzZCZlcD12MV9naWZzX3NlYXJjaCZjdD1n/XaikVL6qbrJSJoQmCR/giphy.gif',
  guitarAlt: 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExNHV1MmF6cTlvaDloYWNxcDF5ZjlxdXR2cjMydHgyNWtuemtjZGZzZCZlcD12MV9naWZzX3NlYXJjaCZjdD1n/XaikVL6qbrJSJoQmCR/giphy.gif',
  
  // Page 5: Heart hands / loving / shy
  heartHands: 'https://media.giphy.com/media/v1.Y2lkPWVjZjA1ZTQ3ZnJlc3hwa2hidHQ1YzgxcGlpNWM4MXh0NXpkanNtMGRtczhuNjl5eiZlcD12MV9naWZzX3NlYXJjaCZjdD1n/yNrO4XhUNf0zK/giphy.gif',
  heartHandsAlt: 'https://media.giphy.com/media/v1.Y2lkPWVjZjA1ZTQ3ZnJlc3hwa2hidHQ1YzgxcGlpNWM4MXh0NXpkanNtMGRtczhuNjl5eiZlcD12MV9naWZzX3NlYXJjaCZjdD1n/yNrO4XhUNf0zK/giphy.gif',
  
  // Page 7: Cheeky / Cute / Silly smile
  cheeky: 'https://media.giphy.com/media/xT0xeJpnrWC4XWblEk/giphy.gif',
  cheekyAlt: 'https://media.tenor.com/qFp4sK1bXkQAAAAM/shinchan-wink.gif',
  
  // Page 8: Heart eyes / In love
  heartEyes: 'https://media.giphy.com/media/l4pTdcifPZLpDjL1e/giphy.gif',
  heartEyesAlt: 'https://media.tenor.com/2Xy-gNnO_ZgAAAAM/shinchan-heart-eyes.gif',

  // Tulip bouquet
  tulips: 'https://images.unsplash.com/photo-1526047932273-341f2a7631f9?w=400&auto=format&fit=crop&q=80',
  tulipArt: 'https://images.unsplash.com/photo-1582794543139-8ac9cb0f7b11?w=400&auto=format&fit=crop&q=80',
};

// Cute high-detail SVG Characters for reliable instant rendering
export const ShinchanDancingSVG: React.FC<{ className?: string }> = ({ className = "w-48 h-48" }) => (
  <div className={`relative flex items-center justify-center ${className}`}>
    <img 
      src={SHINCHAN_GIFS.dancing}
      alt="Dancing Shinchan" 
      referrerPolicy="no-referrer"
      className="max-h-full max-w-full object-contain rounded-2xl drop-shadow-md"
      onError={(e) => {
        // Fallback to alternate gif
        const target = e.currentTarget;
        if (target.src !== SHINCHAN_GIFS.dancingAlt) {
          target.src = SHINCHAN_GIFS.dancingAlt;
        }
      }}
    />
  </div>
);

export const ShinchanCryingSVG: React.FC<{ className?: string }> = ({ className = "w-48 h-48" }) => (
  <div className={`relative flex items-center justify-center ${className}`}>
    <img 
      src={SHINCHAN_GIFS.crying}
      alt="Crying Shinchan" 
      referrerPolicy="no-referrer"
      className="max-h-full max-w-full object-contain rounded-2xl drop-shadow-lg"
      onError={(e) => {
        const target = e.currentTarget;
        if (target.src !== SHINCHAN_GIFS.cryingAlt) {
          target.src = SHINCHAN_GIFS.cryingAlt;
        }
      }}
    />
  </div>
);

export const ShinchanGuitarSVG: React.FC<{ className?: string }> = ({ className = "w-44 h-44" }) => (
  <div className={`relative flex items-center justify-center ${className}`}>
    <img 
      src={SHINCHAN_GIFS.guitar}
      alt="Shinchan with guitar" 
      referrerPolicy="no-referrer"
      className="max-h-full max-w-full object-contain rounded-2xl drop-shadow-md"
      onError={(e) => {
        const target = e.currentTarget;
        if (target.src !== SHINCHAN_GIFS.guitarAlt) {
          target.src = SHINCHAN_GIFS.guitarAlt;
        }
      }}
    />
  </div>
);

export const ShinchanHeartHandsSVG: React.FC<{ className?: string }> = ({ className = "w-44 h-44" }) => (
  <div className={`relative flex items-center justify-center ${className}`}>
    <img 
      src={SHINCHAN_GIFS.heartHands}
      alt="Shinchan Heart Hands" 
      referrerPolicy="no-referrer"
      className="max-h-full max-w-full object-contain rounded-2xl drop-shadow-md"
      onError={(e) => {
        const target = e.currentTarget;
        if (target.src !== SHINCHAN_GIFS.heartHandsAlt) {
          target.src = SHINCHAN_GIFS.heartHandsAlt;
        }
      }}
    />
  </div>
);

export const ShinchanCheekySVG: React.FC<{ className?: string }> = ({ className = "w-52 h-52" }) => (
  <div className={`relative flex items-center justify-center ${className}`}>
    <img 
      src={SHINCHAN_GIFS.cheeky}
      alt="Cheeky Shinchan" 
      referrerPolicy="no-referrer"
      className="max-h-full max-w-full object-contain rounded-2xl drop-shadow-md"
      onError={(e) => {
        const target = e.currentTarget;
        if (target.src !== SHINCHAN_GIFS.cheekyAlt) {
          target.src = SHINCHAN_GIFS.cheekyAlt;
        }
      }}
    />
  </div>
);

export const ShinchanHeartEyesSVG: React.FC<{ className?: string }> = ({ className = "w-44 h-44" }) => (
  <div className={`relative flex items-center justify-center ${className}`}>
    <img 
      src={SHINCHAN_GIFS.heartEyes}
      alt="Shinchan Heart Eyes" 
      referrerPolicy="no-referrer"
      className="max-h-full max-w-full object-contain rounded-2xl drop-shadow-md"
      onError={(e) => {
        const target = e.currentTarget;
        if (target.src !== SHINCHAN_GIFS.heartEyesAlt) {
          target.src = SHINCHAN_GIFS.heartEyesAlt;
        }
      }}
    />
  </div>
);

// Rakhi Mandala Art Ornament
export const RakhiMandalaSVG: React.FC<{ className?: string }> = ({ className = "w-20 h-20" }) => (
  <svg viewBox="0 0 100 100" className={className}>
    {/* Rakhi Sacred Thread */}
    <path d="M 0 50 Q 25 45 50 50 Q 75 55 100 50" stroke="#f59e0b" strokeWidth="4" strokeDasharray="3,3" fill="none" />
    <path d="M 0 50 Q 25 55 50 50 Q 75 45 100 50" stroke="#ef4444" strokeWidth="3" fill="none" />
    
    {/* Outer Floral Petals */}
    <circle cx="50" cy="50" r="32" fill="#fed7aa" stroke="#ea580c" strokeWidth="2" strokeDasharray="4,2" />
    
    {/* Petals */}
    {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
      <circle
        key={deg}
        cx={50 + 26 * Math.cos((deg * Math.PI) / 180)}
        cy={50 + 26 * Math.sin((deg * Math.PI) / 180)}
        r="5"
        fill="#f97316"
        stroke="#fff"
        strokeWidth="1"
      />
    ))}
    
    {/* Inner circle */}
    <circle cx="50" cy="50" r="20" fill="#dc2626" stroke="#fde047" strokeWidth="3" />
    <circle cx="50" cy="50" r="14" fill="#fbbf24" />
    <circle cx="50" cy="50" r="8" fill="#ffffff" />
    <circle cx="50" cy="50" r="4" fill="#ea580c" />
    
    {/* Sparkles */}
    <path d="M 50 32 L 50 26 M 50 68 L 50 74 M 32 50 L 26 50 M 68 50 L 74 50" stroke="#fde047" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

// Gold Ribbon Medal Badge
export const RibbonMedalSVG: React.FC<{ className?: string }> = ({ className = "w-20 h-24" }) => (
  <svg viewBox="0 0 100 120" className={className}>
    {/* Ribbons */}
    <path d="M 35 60 L 25 110 L 40 98 L 50 110 L 45 60 Z" fill="#ef4444" stroke="#b91c1c" strokeWidth="1.5" />
    <path d="M 65 60 L 75 110 L 60 98 L 50 110 L 55 60 Z" fill="#dc2626" stroke="#991b1b" strokeWidth="1.5" />
    
    {/* Medal Outer Rosette */}
    <circle cx="50" cy="45" r="32" fill="#fbbf24" stroke="#d97706" strokeWidth="3" />
    <circle cx="50" cy="45" r="26" fill="#f59e0b" />
    <circle cx="50" cy="45" r="22" fill="#fef3c7" stroke="#b45309" strokeWidth="1.5" strokeDasharray="3,2" />
    
    {/* Inner Star */}
    <polygon
      points="50,28 54,39 65,39 56,47 60,58 50,51 40,58 44,47 35,39 46,39"
      fill="#d97706"
    />
    <circle cx="50" cy="45" r="5" fill="#fef08a" />
  </svg>
);

// 3D Gift Box Component
export const GiftBox3D: React.FC<{
  number: number;
  title: string;
  subtitle: string;
  emojiIcon?: string;
  onClick: () => void;
  accentColor: 'rose' | 'green' | 'blue';
  opened?: boolean;
}> = ({ number, title, subtitle, emojiIcon = '🎁', onClick, accentColor, opened }) => {
  const colorMap = {
    rose: {
      cardBg: 'bg-[#FFCDD2]',
      border: 'border-[#D32F2F]',
      textColor: 'text-[#D32F2F]',
      lid: 'bg-[#EF9A9A]',
      ribbon: 'bg-[#D32F2F]',
      badge: 'bg-[#FFEBEE] text-[#D32F2F] border-[#FFCDD2]',
    },
    green: {
      cardBg: 'bg-[#C8E6C9]',
      border: 'border-[#388E3C]',
      textColor: 'text-[#388E3C]',
      lid: 'bg-[#A5D6A7]',
      ribbon: 'bg-[#388E3C]',
      badge: 'bg-[#E8F5E9] text-[#2E7D32] border-[#C8E6C9]',
    },
    blue: {
      cardBg: 'bg-[#BBDEFB]',
      border: 'border-[#1976D2]',
      textColor: 'text-[#1976D2]',
      lid: 'bg-[#90CAF9]',
      ribbon: 'bg-[#1976D2]',
      badge: 'bg-[#E3F2FD] text-[#1565C0] border-[#BBDEFB]',
    },
  }[accentColor];

  return (
    <button
      id={`gift-box-btn-${number}`}
      onClick={onClick}
      className="gift-box group relative flex flex-col items-center p-3 sm:p-4 focus:outline-none transition-transform duration-300 hover:scale-105 active:scale-95 cursor-pointer w-full"
    >
      {/* Gift Card Float Indicator */}
      <div className={`mb-3 px-3 py-0.5 rounded-full text-xs font-bold border ${colorMap.badge} shadow-xs flex items-center gap-1.5 font-mono uppercase tracking-wider`}>
        <span>Gift #{number}</span>
        {opened && <span className="text-[#2E7D32]">✓ Opened</span>}
      </div>

      {/* 3D Isometric / Shaded Gift Box */}
      <div className="gift-box-inner relative w-28 h-28 sm:w-32 sm:h-32 flex items-center justify-center">
        {/* Soft shadow */}
        <div className="absolute -bottom-2 w-24 h-6 bg-black/10 rounded-full blur-sm" />

        {/* Gift Box Container matching Design */}
        <div className={`relative w-28 h-28 sm:w-32 sm:h-32 ${colorMap.cardBg} border-4 ${colorMap.border} rounded-2xl shadow-md overflow-hidden flex items-center justify-center text-4xl sm:text-5xl group-hover:scale-105 transition-transform duration-300`}>
          <span>{emojiIcon}</span>
        </div>

        {/* Floating Sparkles on hover */}
        <div className="absolute -top-3 -right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-[#FF9800] font-bold text-lg animate-bounce">
          ✨
        </div>
      </div>

      {/* Title & Subtitle from Design */}
      <div className="mt-3 text-center">
        <p className={`font-comic font-bold text-lg ${colorMap.textColor}`}>
          Gift {number}
        </p>
        <p className="text-xs text-[#8D6E63] font-mono">
          {title}
        </p>
      </div>
    </button>
  );
};
