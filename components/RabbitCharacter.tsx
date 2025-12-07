import React from 'react';

interface RabbitCharacterProps {
  isMoving: boolean;
  direction: 'left' | 'right';
}

const RabbitCharacter: React.FC<RabbitCharacterProps> = ({ isMoving, direction }) => {
  // Flip the rabbit if moving left (assuming default SVG faces right)
  const transformScale = direction === 'left' ? 'scaleX(-1)' : 'scaleX(1)';
  
  // Apply hopping animation class if moving
  const animationClass = isMoving ? 'animate-hop' : '';

  return (
    <div 
      className={`w-24 h-24 transition-transform duration-200 ${animationClass}`}
      style={{ transform: transformScale }}
    >
      <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full drop-shadow-lg">
        {/* Ears */}
        <path d="M35 15 C30 0, 45 0, 45 20" stroke="#0ea5e9" strokeWidth="6" fill="#e0f2fe" strokeLinecap="round" />
        <path d="M35 15 C30 0, 45 0, 45 20" fill="#fbcfe8" transform="scale(0.6) translate(25, 15)" />
        <path d="M55 15 C60 0, 45 0, 45 20" stroke="#0ea5e9" strokeWidth="6" fill="#e0f2fe" strokeLinecap="round" />
        <path d="M55 15 C60 0, 45 0, 45 20" fill="#fbcfe8" transform="scale(0.6) translate(30, 15)" />

        {/* Body */}
        <ellipse cx="45" cy="65" rx="18" ry="22" fill="#0ea5e9" />
        
        {/* Head */}
        <circle cx="45" cy="40" r="20" fill="#0ea5e9" />
        <circle cx="45" cy="40" r="15" fill="#bae6fd" />

        {/* Face */}
        <ellipse cx="40" cy="35" rx="4" ry="6" fill="white" /> {/* Eye L */}
        <circle cx="41" cy="35" r="1.5" fill="black" />
        <ellipse cx="50" cy="35" rx="4" ry="6" fill="white" /> {/* Eye R */}
        <circle cx="49" cy="35" r="1.5" fill="black" />
        <path d="M42 45 Q45 48 48 45" stroke="black" strokeWidth="1.5" fill="none" /> {/* Mouth */}
        <circle cx="45" cy="42" r="2.5" fill="#f472b6" /> {/* Nose */}
        
        {/* Teeth */}
        <rect x="43" y="45" width="2" height="3" fill="white" />
        <rect x="45" y="45" width="2" height="3" fill="white" />

        {/* Arms holding carrot */}
        <path d="M30 60 Q20 50 35 55" stroke="#0ea5e9" strokeWidth="5" strokeLinecap="round" />
        
        {/* Carrot */}
        <path d="M25 45 Q35 50 30 70 Q20 50 25 45" fill="#f97316" stroke="#c2410c" strokeWidth="1" />
        <path d="M25 45 L22 35 M26 45 L26 32 M28 45 L32 35" stroke="#22c55e" strokeWidth="2" strokeLinecap="round" />

        {/* Feet */}
        <path d="M35 85 L35 88 L45 88 L45 85 Q45 80 35 85" fill="#f472b6" stroke="#0ea5e9" strokeWidth="2" />
        <path d="M55 85 L55 88 L65 88 L65 85 Q65 80 55 85" fill="#f472b6" stroke="#0ea5e9" strokeWidth="2" />
      </svg>
    </div>
  );
};

export default RabbitCharacter;