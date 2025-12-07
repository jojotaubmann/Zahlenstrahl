import React, { useState, useEffect, useRef, useCallback } from 'react';
import { StepSize } from './types';
import TickMark from './components/TickMark';
import ControlPanel from './components/ControlPanel';
import ManualNavigation from './components/ManualNavigation';
import CatCharacter from './components/CatCharacter';
import MovingBackground from './components/MovingBackground';

const MAX_VALUE = 1000000;
const MIN_VALUE = 0;
const PIXELS_PER_MAJOR_STEP = 220; 
// Shift the focal point back to the center (50% of screen width)
const CENTER_PCT = 50; 

const App = () => {
  const [currentValue, setCurrentValue] = useState(50); 
  const [stepSize, setStepSize] = useState(StepSize.One);
  const [showCenterValue, setShowCenterValue] = useState(false);
  
  // Animation states for the cat
  const [isCatMoving, setIsCatMoving] = useState(false);
  const [catDirection, setCatDirection] = useState<'left' | 'right'>('right');
  const catTimeoutRef = useRef<number | null>(null);
  
  const scrollIntervalRef = useRef<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [containerWidth, setContainerWidth] = useState(0);

  useEffect(() => {
    const handleResize = () => {
      if (containerRef.current) {
        setContainerWidth(containerRef.current.offsetWidth);
      }
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const updateValue = useCallback((newValue: number) => {
    setCurrentValue(Math.max(MIN_VALUE, Math.min(MAX_VALUE, Math.round(newValue))));
  }, []);

  const startScrolling = (direction: 'left' | 'right') => {
    if (scrollIntervalRef.current) return;

    // Cat Animation
    setCatDirection(direction === 'left' ? 'left' : 'right');
    setIsCatMoving(true);

    const delta = direction === 'left' ? -stepSize : stepSize;
    updateValue(currentValue + delta);

    // Determine speed based on step size
    // Increased intervals to slow down the animation as requested
    let intervalTime = 200; 
    if (stepSize === StepSize.Thousand) {
      intervalTime = 500; 
    } else if (stepSize === StepSize.TenThousand) {
      intervalTime = 1000; 
    } else if (stepSize === StepSize.HundredThousand) {
      intervalTime = 2000; 
    }

    scrollIntervalRef.current = window.setInterval(() => {
      setCurrentValue((prev) => {
        const next = prev + delta;
        if (next < MIN_VALUE || next > MAX_VALUE) {
          stopScrolling();
          return Math.max(MIN_VALUE, Math.min(MAX_VALUE, next));
        }
        return next;
      });
    }, intervalTime); 
  };

  const stopScrolling = () => {
    if (scrollIntervalRef.current) {
      clearInterval(scrollIntervalRef.current);
      scrollIntervalRef.current = null;
    }
    setIsCatMoving(false);
  };

  const handleWheel = (e: React.WheelEvent) => {
    const delta = e.deltaY > 0 ? stepSize : -stepSize;
    updateValue(currentValue + delta);
  };

  const handleManualNavigate = (amount: number) => {
    // Determine direction
    const direction = amount > 0 ? 'right' : 'left';
    setCatDirection(direction);
    
    // Trigger animation
    setIsCatMoving(true);
    
    // Clear existing timeout if user clicks rapidly
    if (catTimeoutRef.current) {
      window.clearTimeout(catTimeoutRef.current);
    }
    
    // Stop animation after a short walk
    catTimeoutRef.current = window.setTimeout(() => {
      setIsCatMoving(false);
    }, 400);

    updateValue(currentValue + amount);
  };

  const visibleTicks = [];

  if (containerWidth > 0) {
    let renderInterval = 1;
    if (stepSize === StepSize.One) renderInterval = 1;
    else if (stepSize === StepSize.Ten) renderInterval = 1;
    else if (stepSize === StepSize.Hundred) renderInterval = 10;
    else if (stepSize === StepSize.Thousand) renderInterval = 100;
    else if (stepSize === StepSize.TenThousand) renderInterval = 1000;
    else if (stepSize === StepSize.HundredThousand) renderInterval = 10000;

    // Calculate view bounds relative to the new off-center focus point
    const pixelsPerUnit = PIXELS_PER_MAJOR_STEP / stepSize;
    
    // How many pixels visible to the left and right of the pointer
    const leftViewPixels = containerWidth * (CENTER_PCT / 100);
    const rightViewPixels = containerWidth * ((100 - CENTER_PCT) / 100);
    
    const bufferPixels = 200;
    
    const maxValDistLeft = (leftViewPixels + bufferPixels) / pixelsPerUnit;
    const maxValDistRight = (rightViewPixels + bufferPixels) / pixelsPerUnit;

    const startValRaw = currentValue - maxValDistLeft;
    const endValRaw = currentValue + maxValDistRight;

    const startTick = Math.floor(startValRaw / renderInterval) * renderInterval;
    const endTick = Math.ceil(endValRaw / renderInterval) * renderInterval;

    for (let val = startTick; val <= endTick; val += renderInterval) {
      if (val < MIN_VALUE || val > MAX_VALUE) continue;
      
      const distanceVal = val - currentValue;
      const pxOffset = distanceVal * pixelsPerUnit;
      const opacity = 1;

      const isMajor = (val % stepSize === 0);
      const isHundred = (val % 100 === 0);
      const isThousand = (val % 1000 === 0);

      let isMedium = false;
      if (stepSize === StepSize.One) {
        isMedium = val % 5 === 0;
      } else if (stepSize === StepSize.Ten) {
        isMedium = val % 5 === 0;
      } else if (stepSize === StepSize.Hundred) {
        isMedium = val % 50 === 0;
      } else if (stepSize === StepSize.Thousand) {
        isMedium = val % 500 === 0;
      } else if (stepSize === StepSize.TenThousand) {
        isMedium = val % 5000 === 0;
      } else if (stepSize === StepSize.HundredThousand) {
        isMedium = val % 50000 === 0;
      }

      visibleTicks.push({
        val: Math.round(val),
        offset: pxOffset,
        opacity,
        isMajor,
        isMedium,
        isHundred,
        isThousand
      });
    }
  }

  return (
    <div className="h-screen w-full flex flex-col bg-sky-100 overflow-hidden select-none font-sans relative">
      <header className="absolute top-0 left-0 w-full p-6 z-10 pointer-events-none">
        <h1 className="text-4xl font-extrabold text-blue-600 tracking-tight drop-shadow-sm">Zahlen-Entdecker</h1>
        <p className="text-sky-700 font-medium text-lg">Reise von 0 bis 1.000.000!</p>
      </header>

      {/* Rabbit Logo Top Right (Head Only) */}
      <div className="absolute top-4 right-4 w-32 h-32 z-50 pointer-events-none drop-shadow-md">
        <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
            {/* Inner Ears (Pink) */}
            <path d="M70 60 Q40 10 20 50 Q60 50 70 60" fill="#fbcfe8" />
            <path d="M130 60 Q160 10 180 50 Q140 50 130 60" fill="#fbcfe8" />

            {/* Ears Outline */}
            <path d="M70 60 Q40 10 20 50 Q60 50 70 60" fill="none" stroke="#0ea5e9" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M130 60 Q160 10 180 50 Q140 50 130 60" fill="none" stroke="#0ea5e9" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"/>

            {/* Hair Tuft */}
            <path d="M90 45 L95 15 L100 40 L105 20 L110 45" stroke="#0ea5e9" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />

            {/* Head Shape */}
            <circle cx="100" cy="100" r="50" fill="#0ea5e9" />
            
            {/* Eyes */}
            <ellipse cx="80" cy="90" rx="14" ry="18" fill="white" />
            <ellipse cx="120" cy="90" rx="14" ry="18" fill="white" />
            
            {/* Pupils */}
            <ellipse cx="82" cy="90" rx="6" ry="10" fill="black" />
            <circle cx="84" cy="86" r="2" fill="white" /> {/* Glint */}
            <ellipse cx="118" cy="90" rx="6" ry="10" fill="black" />
            <circle cx="120" cy="86" r="2" fill="white" /> {/* Glint */}

            {/* Eyebrows */}
            <path d="M70 65 Q80 60 90 65" stroke="#0284c7" strokeWidth="3" fill="none" />
            <path d="M110 65 Q120 60 130 65" stroke="#0284c7" strokeWidth="3" fill="none" />

            {/* Muzzle (Large Cream Area) */}
            <path d="M50 110 Q50 100 100 100 Q150 100 150 110 Q150 145 100 145 Q50 145 50 110" fill="#f3f4f6" />
            
            {/* Nose */}
            <path d="M90 115 Q100 125 110 115" fill="#f472b6" stroke="#db2777" strokeWidth="1" />

            {/* Mouth */}
            <path d="M100 120 L100 130" stroke="#9ca3af" strokeWidth="2" />
            <path d="M100 130 Q90 135 85 125" stroke="#9ca3af" strokeWidth="2" fill="none" />
            <path d="M100 130 Q110 135 115 125" stroke="#9ca3af" strokeWidth="2" fill="none" />

            {/* Teeth */}
            <rect x="94" y="130" width="6" height="10" fill="white" stroke="#d1d5db" strokeWidth="1" rx="1" />
            <rect x="100" y="130" width="6" height="10" fill="white" stroke="#d1d5db" strokeWidth="1" rx="1" />
        </svg>
      </div>

      {/* Manual Navigation Controls - Positioned Bottom Left, above Control Panel */}
      <div className="absolute bottom-36 left-6 z-30 hidden md:block">
        <ManualNavigation onNavigate={handleManualNavigate} />
      </div>

      <div 
        ref={containerRef}
        className="flex-1 relative overflow-hidden cursor-ew-resize bg-gradient-to-b from-sky-100 to-sky-50"
        onWheel={handleWheel}
      >
        {/* Moving Background Layer (z-0) */}
        <MovingBackground currentValue={currentValue} />

        {/* Main Line (z-10) */}
        <div className="absolute top-1/2 left-0 w-full h-1.5 bg-sky-300 -translate-y-1/2 z-10 rounded-full" />
        
        {/* Center Pointer and Character (z-20) */}
        {/* Reset to left-1/2 (50%) to center the focus */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-full z-20 flex flex-col items-center pointer-events-none -mt-4">
          
          {/* Animated Cat Character */}
          <div className="mb-2 relative z-30">
            <CatCharacter isMoving={isCatMoving} direction={catDirection} />
          </div>

          {showCenterValue && (
            <div className="mb-2 text-5xl font-bold text-orange-500 font-mono bg-white px-8 py-3 rounded-2xl border-4 border-orange-200 shadow-xl transform hover:scale-110 transition-transform">
              {currentValue.toLocaleString('de-DE')}
            </div>
          )}
          
          {/* Triangle Pointer */}
          <div className="w-0 h-0 border-l-[24px] border-l-transparent border-r-[24px] border-r-transparent border-t-[32px] border-t-orange-500 drop-shadow-lg"></div>
        </div>

        {/* Ticks Container (z-10) */}
        <div className="absolute top-1/2 left-0 w-full h-64 -translate-y-1/2 z-10 pointer-events-none">
          {visibleTicks.map((tick) => (
             <TickMark 
               key={tick.val}
               value={tick.val}
               offsetPercentage={tick.offset}
               opacity={tick.opacity}
               isMajor={tick.isMajor}
               isMedium={tick.isMedium}
               isHundred={tick.isHundred}
               isThousand={tick.isThousand}
               currentStepSize={stepSize}
             />
          ))}
        </div>

        {/* Scroll Left Button (z-30) */}
        <button
          className="absolute left-4 top-1/2 -translate-y-1/2 p-4 bg-yellow-400 hover:bg-yellow-300 border-4 border-yellow-200 rounded-full text-orange-800 transition-all shadow-[0_8px_0_rgb(234,179,8)] active:shadow-none active:translate-y-2 z-30 group"
          onMouseDown={() => startScrolling('left')}
          onMouseUp={stopScrolling}
          onMouseLeave={stopScrolling}
          onTouchStart={() => startScrolling('left')}
          onTouchEnd={stopScrolling}
        >
           <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor" className="w-8 h-8 group-hover:-translate-x-1 transition-transform">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
          </svg>
        </button>

        {/* Scroll Right Button (z-30) */}
        <button
          className="absolute right-4 top-1/2 -translate-y-1/2 p-4 bg-yellow-400 hover:bg-yellow-300 border-4 border-yellow-200 rounded-full text-orange-800 transition-all shadow-[0_8px_0_rgb(234,179,8)] active:shadow-none active:translate-y-2 z-30 group"
          onMouseDown={() => startScrolling('right')}
          onMouseUp={stopScrolling}
          onMouseLeave={stopScrolling}
          onTouchStart={() => startScrolling('right')}
          onTouchEnd={stopScrolling}
        >
           <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor" className="w-8 h-8 group-hover:translate-x-1 transition-transform">
            <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
          </svg>
        </button>

      </div>

      <ControlPanel 
        currentStep={stepSize}
        currentValue={currentValue}
        onStepChange={setStepSize}
        onJumpTo={(val) => updateValue(val)}
        showCenterValue={showCenterValue}
        onToggleCenterValue={() => setShowCenterValue(!showCenterValue)}
      />
    </div>
  );
};

export default App;