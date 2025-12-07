import React from 'react';

interface CatCharacterProps {
  isMoving: boolean;
  direction: 'left' | 'right';
}

const CatCharacter: React.FC<CatCharacterProps> = ({ isMoving, direction }) => {
  // Flip the cat if moving left (assuming SVG faces right by default)
  const transformScale = direction === 'left' ? 'scaleX(-1)' : 'scaleX(1)';
  
  // Animation classes for alternating legs
  const legClass1 = isMoving ? 'animate-walk-1' : '';
  const legClass2 = isMoving ? 'animate-walk-2' : '';

  return (
    <div 
      className="w-24 h-24 transition-transform duration-200"
      style={{ transform: transformScale }}
    >
      <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full drop-shadow-md">
        {/* Tail */}
        <path d="M25 55 Q 10 40, 15 25" stroke="#f97316" strokeWidth="6" strokeLinecap="round" fill="none">
            {isMoving && <animateTransform attributeName="transform" type="rotate" values="0 25 55; 5 25 55; 0 25 55" dur="0.5s" repeatCount="indefinite" />}
        </path>

        {/* Back Leg Left (Far side) */}
        <g className={`leg ${legClass2}`}>
          <rect x="30" y="65" width="8" height="20" rx="4" fill="#c2410c" />
          <ellipse cx="34" cy="85" rx="5" ry="3" fill="#c2410c" />
        </g>

        {/* Front Leg Left (Far side) */}
        <g className={`leg ${legClass1}`}>
           <rect x="65" y="65" width="8" height="20" rx="4" fill="#c2410c" />
           <ellipse cx="69" cy="85" rx="5" ry="3" fill="#c2410c" />
        </g>

        {/* Body */}
        <rect x="25" y="45" width="55" height="30" rx="15" fill="#fb923c" />
        
        {/* Head */}
        <g transform="translate(70, 35)">
            <circle cx="0" cy="0" r="18" fill="#fb923c" />
            
            {/* Ears */}
            <path d="M-10 -12 L-15 -25 L-2 -16 Z" fill="#fb923c" stroke="#c2410c" strokeWidth="1" strokeLinejoin="round" />
            <path d="M10 -12 L15 -25 L2 -16 Z" fill="#fb923c" stroke="#c2410c" strokeWidth="1" strokeLinejoin="round" />

            {/* Face details (Side profile-ish) */}
            <circle cx="6" cy="-4" r="2" fill="white" /> {/* Eye */}
            <circle cx="7" cy="-4" r="1" fill="black" />
            <path d="M12 2 Q14 4 12 6" stroke="black" strokeWidth="1" fill="none" opacity="0.5"/> {/* Mouth hint */}
            <circle cx="14" cy="0" r="1.5" fill="#f472b6" /> {/* Nose */}

            {/* Whiskers */}
            <line x1="10" y1="2" x2="22" y2="0" stroke="white" strokeWidth="1" />
            <line x1="10" y1="4" x2="20" y2="6" stroke="white" strokeWidth="1" />
        </g>

        {/* Back Leg Right (Near side) */}
        <g className={`leg ${legClass1}`}>
           <rect x="35" y="68" width="8" height="20" rx="4" fill="#fb923c" stroke="#c2410c" strokeWidth="0.5" />
           <ellipse cx="39" cy="88" rx="5" ry="3" fill="white" />
        </g>

        {/* Front Leg Right (Near side) */}
        <g className={`leg ${legClass2}`}>
            <rect x="60" y="68" width="8" height="20" rx="4" fill="#fb923c" stroke="#c2410c" strokeWidth="0.5" />
            <ellipse cx="64" cy="88" rx="5" ry="3" fill="white" />
        </g>
        
        {/* Collar */}
        <path d="M72 48 Q75 55 78 48" stroke="#ef4444" strokeWidth="4" strokeLinecap="round" />
        <circle cx="75" cy="54" r="2" fill="#eab308" /> {/* Bell */}

      </svg>
    </div>
  );
};

export default CatCharacter;