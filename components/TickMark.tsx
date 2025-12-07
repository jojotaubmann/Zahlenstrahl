import React from 'react';
import { StepSize } from '../types';

interface TickMarkProps {
  value: number;
  offsetPercentage: number;
  opacity: number;
  isMajor: boolean;
  isMedium: boolean;
  isHundred: boolean;
  isThousand: boolean;
  currentStepSize: StepSize;
}

const TickMark: React.FC<TickMarkProps> = ({ 
  value, 
  offsetPercentage, 
  opacity, 
  isMajor,
  isMedium,
  isHundred,
  isThousand,
  currentStepSize
}) => {
  // Center is at 50%
  const leftPosition = `calc(50% + ${offsetPercentage}px)`;

  // Default Minor: softer gray for light bg
  let lineClasses = 'w-1 bg-sky-300 h-4 rounded-full'; 
  let textClasses = '';
  let showText = false;

  // Medium tick styling (every 5th subdivision)
  if (isMedium) {
    lineClasses = 'w-1.5 bg-sky-400 h-8 rounded-full';
  }

  if (isMajor) {
    showText = true;
    lineClasses = 'w-2 bg-indigo-300 h-10 rounded-full';
    
    // Default font size
    let fontSizeClass = 'text-2xl';

    // Increase font size for small steps (1 and 10) to make them more readable for kids
    if (currentStepSize === StepSize.One || currentStepSize === StepSize.Ten) {
      fontSizeClass = 'text-4xl';
    }

    textClasses = `text-indigo-400 ${fontSizeClass} font-bold font-mono`;

    // Special case for StepSize.One + isMedium (every 5th)
    // Make 5, 10, 15... distinct from 1, 2, 3, 4
    if (currentStepSize === StepSize.One && isMedium) {
        lineClasses = 'w-2.5 bg-indigo-500 h-14 rounded-full';
        textClasses = `text-indigo-600 ${fontSizeClass} font-extrabold font-mono`;
    }

    if (isHundred) {
       // Grass green for hundreds
       lineClasses = 'w-2 bg-green-500 h-14 rounded-full';
       // Ensure 100s are at least as big as the base size, or bigger
       textClasses = 'text-green-600 text-4xl font-bold font-mono drop-shadow-sm';
    }
    
    if (isThousand) {
       // Berry red for thousands
       lineClasses = 'w-3 bg-red-500 h-20 rounded-full shadow-lg';
       textClasses = 'text-red-500 text-5xl font-extrabold font-mono drop-shadow-md';
    }
  } 

  return (
    <div
      className="absolute flex flex-col items-center justify-start transition-opacity duration-75 ease-linear pointer-events-none"
      style={{
        left: leftPosition,
        top: '50%', // Start exactly at the vertical center line
        opacity: opacity,
        transform: 'translateX(-50%)', // Only translate horizontally
      }}
    >
      {/* Tick Line - Starts at top (center line) and goes down */}
      <div className={`transition-all duration-300 ${lineClasses} origin-top`} />
      
      {/* Text Label - Below the tick */}
      {showText && (
        <div className={`mt-4 select-none transition-all duration-300 whitespace-nowrap ${textClasses}`}>
          {value.toLocaleString('de-DE')}
        </div>
      )}
    </div>
  );
};

export default TickMark;