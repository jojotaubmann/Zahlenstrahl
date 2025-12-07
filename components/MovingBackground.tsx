import React from 'react';

interface MovingBackgroundProps {
  currentValue: number;
}

const MovingBackground: React.FC<MovingBackgroundProps> = ({ currentValue }) => {
  // Speed factors
  const cloudSpeed = 0.2;
  const hillSpeed = 0.5;
  const treeSpeed = 1.2;

  const cloudPos = -(currentValue * cloudSpeed);
  const hillPos = -(currentValue * hillSpeed);
  const treePos = -(currentValue * treeSpeed);

  // Simple SVG patterns as Data URIs
  
  // Clouds: White with higher opacity for visibility against sky-100
  const cloudsPattern = `data:image/svg+xml,%3Csvg width='200' height='100' viewBox='0 0 200 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fill-opacity='0.8'%3E%3Ccircle cx='40' cy='60' r='25'/%3E%3Ccircle cx='70' cy='50' r='30'/%3E%3Ccircle cx='100' cy='60' r='20'/%3E%3Ccircle cx='150' cy='40' r='15'/%3E%3Ccircle cx='170' cy='50' r='20'/%3E%3C/g%3E%3C/svg%3E`;

  // Mountains: Slate Blue jagged peaks with Snow Caps - SMALLER VERSION
  // Peaks moved down (y=200 and y=280 instead of 50 and 150)
  const mountainsPattern = `data:image/svg+xml,%3Csvg width='1200' height='400' viewBox='0 0 1200 400' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'%3E%3C!-- Mountain Body --%3E%3Cpath d='M0,400 L100,400 L450,200 L800,400 L950,280 L1150,400 L1200,400 Z' fill='%2364748b'/%3E%3C!-- Snow Caps --%3E%3Cpath d='M420,240 L450,200 L480,240 Z' fill='white' opacity='0.9'/%3E%3Cpath d='M930,310 L950,280 L970,310 Z' fill='white' opacity='0.9'/%3E%3C/svg%3E`;

  // Trees: Detailed with textures, layers and fruits + IMPROVED BUSHES
  const treesPattern = `data:image/svg+xml,%3Csvg width='400' height='200' viewBox='0 0 400 200' xmlns='http://www.w3.org/2000/svg'%3E%3C!-- Ground --%3E%3Crect x='0' y='180' width='400' height='20' fill='%2315803d'/%3E%3C!-- Grass Tufts --%3E%3Cpath d='M20,180 L25,170 L30,180 M25,180 L25,175' stroke='%234ade80' stroke-width='2' fill='none'/%3E%3Cpath d='M220,180 L225,170 L230,180' stroke='%234ade80' stroke-width='2' fill='none'/%3E%3Cpath d='M380,180 L385,170 L390,180' stroke='%234ade80' stroke-width='2' fill='none'/%3E%3C!-- Tree 1: Oak with layered foliage and apples --%3E%3Crect x='50' y='140' width='12' height='45' fill='%2378350f'/%3E%3Ccircle cx='45' cy='135' r='20' fill='%23166534'/%3E%3Ccircle cx='70' cy='135' r='20' fill='%23166534'/%3E%3Ccircle cx='58' cy='115' r='25' fill='%2315803d'/%3E%3Ccircle cx='50' cy='120' r='3' fill='%23ef4444'/%3E%3Ccircle cx='65' cy='130' r='3' fill='%23ef4444'/%3E%3C!-- New Detailed Bushes --%3E%3Cg%3E%3C!-- Shadow/Back foliage --%3E%3Ccircle cx='145' cy='185' r='15' fill='%23166534'/%3E%3Ccircle cx='175' cy='185' r='16' fill='%23166534'/%3E%3C!-- Mid tone leaves --%3E%3Ccircle cx='160' cy='175' r='18' fill='%2315803d'/%3E%3Ccircle cx='135' cy='180' r='12' fill='%2315803d'/%3E%3Ccircle cx='185' cy='180' r='12' fill='%2315803d'/%3E%3C!-- Highlights --%3E%3Ccircle cx='150' cy='170' r='10' fill='%2322c55e'/%3E%3Ccircle cx='170' cy='170' r='10' fill='%234ade80'/%3E%3C!-- Flowers --%3E%3Ccircle cx='150' cy='170' r='2' fill='%23fbcfe8'/%3E%3Ccircle cx='170' cy='170' r='2' fill='%23fbcfe8'/%3E%3Ccircle cx='160' cy='180' r='2' fill='%23f472b6'/%3E%3Ccircle cx='140' cy='182' r='2' fill='%23f472b6'/%3E%3Ccircle cx='180' cy='182' r='2' fill='%23f472b6'/%3E%3C/g%3E%3C!-- Tree 2: Detailed Pine with 3 tiers --%3E%3Crect x='310' y='140' width='14' height='45' fill='%2378350f'/%3E%3Cpath d='M290,150 L317,110 L344,150 Z' fill='%23065f46'/%3E%3Cpath d='M295,125 L317,90 L339,125 Z' fill='%23047857'/%3E%3Cpath d='M300,100 L317,70 L334,100 Z' fill='%23059669'/%3E%3C/svg%3E`;

  return (
    <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none w-full h-full">
      
      {/* Layer 2: Clouds (Top) */}
      <div 
        className="absolute top-8 left-0 right-0 h-48 bg-repeat-x transition-all duration-75 ease-linear will-change-transform"
        style={{
          backgroundImage: `url("${cloudsPattern}")`,
          backgroundPositionX: `${cloudPos}px`,
          backgroundSize: '400px 200px'
        }}
      />

      {/* Layer 3: Mountains (Bottom, Behind trees) */}
      <div 
        className="absolute bottom-36 left-0 right-0 h-64 bg-repeat-x transition-all duration-75 ease-linear will-change-transform"
        style={{
          backgroundImage: `url("${mountainsPattern}")`,
          backgroundPositionX: `${hillPos}px`,
          backgroundSize: '1200px 400px' 
        }}
      />

      {/* Layer 4: Trees (Bottom, Front) */}
      <div 
        className="absolute bottom-36 left-0 right-0 h-48 bg-repeat-x transition-all duration-75 ease-linear will-change-transform"
        style={{
          backgroundImage: `url("${treesPattern}")`,
          backgroundPositionX: `${treePos}px`,
          backgroundSize: '400px 200px'
        }}
      />
    </div>
  );
};

export default MovingBackground;