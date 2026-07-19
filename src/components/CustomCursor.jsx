import React, { useState, useEffect } from 'react';

export const CustomCursor = () => {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [isHovered, setIsHovered] = useState(false);
  const [clickPhase, setClickPhase] = useState(0); // 0: idle/hover, 1: drop/inject, 2: mold close, 3: eject piece
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Disable custom cursor on touch/mobile devices or if user prefers reduced motion
    const isMobile = window.matchMedia('(pointer: coarse)').matches;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (isMobile || prefersReducedMotion) {
      return;
    }

    setVisible(true);
    document.body.classList.add('custom-cursor-enabled');

    const handleMouseMove = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    const handleMouseOver = (e) => {
      // Check if mouse is over an interactive element
      const target = e.target;
      if (!target) return;

      const isInteractive = 
        target.tagName === 'A' || 
        target.tagName === 'BUTTON' || 
        target.tagName === 'SELECT' || 
        target.tagName === 'INPUT' || 
        target.tagName === 'TEXTAREA' || 
        target.tagName === 'SUMMARY' ||
        target.closest('a') ||
        target.closest('button') ||
        target.closest('[role="button"]') ||
        target.closest('[role="tab"]') ||
        target.closest('.node'); // Process journey nodes

      setIsHovered(!!isInteractive);
    };

    const handleMouseDown = () => {
      if (clickPhase !== 0) return; // Don't interrupt running cycle
      
      // Start injection animation sequence
      setClickPhase(1); // 1: droplet drops into mold
      
      // Timeline triggers
      setTimeout(() => {
        setClickPhase(2); // 2: mold halves close
      }, 70);

      setTimeout(() => {
        setClickPhase(3); // 3: mold opens & tiny piece is ejected
      }, 220);

      setTimeout(() => {
        setClickPhase(0); // Reset
      }, 500);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseover', handleMouseOver);
    window.addEventListener('mousedown', handleMouseDown);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
      window.removeEventListener('mousedown', handleMouseDown);
      document.body.classList.remove('custom-cursor-enabled');
    };
  }, [clickPhase]);

  if (!visible) return null;

  return (
    <div 
      className="fixed pointer-events-none z-[9999] select-none"
      style={{
        left: 0,
        top: 0,
        transform: `translate3d(${position.x}px, ${position.y}px, 0)`,
        willChange: 'transform'
      }}
    >
      {/* SVG Container for Cursor graphics */}
      <svg 
        width="80" 
        height="80" 
        viewBox="-20 -20 80 80" 
        className="overflow-visible"
        aria-hidden="true"
      >
        {/* State 1: Ejected tiny plastic part (Golden hexagon) */}
        {clickPhase === 3 && (
          <polygon
            points="15,22 23,26 23,34 15,38 7,34 7,26"
            fill="#F5A623"
            stroke="#ffffff"
            strokeWidth="1"
            className="animate-ping"
            style={{
              transformOrigin: '15px 30px',
              animationDuration: '400ms'
            }}
          />
        )}

        {/* State 2: Miniature Mold Halves */}
        {/* Left Half */}
        <rect
          x={clickPhase === 2 ? "3" : "-3"}
          y="22"
          width="10"
          height="16"
          rx="1"
          fill="#0B2E5C"
          stroke="#1B9CD9"
          strokeWidth="1.2"
          className="transition-all duration-[80ms] ease-out"
        />
        {/* Right Half */}
        <rect
          x={clickPhase === 2 ? "17" : "23"}
          y="22"
          width="10"
          height="16"
          rx="1"
          fill="#0B2E5C"
          stroke="#1B9CD9"
          strokeWidth="1.2"
          className="transition-all duration-[80ms] ease-out"
        />

        {/* State 3: Drop of plastic (Cian droplet) */}
        {/* Rendered when hovered (starts at nozzle) or during phase 1 (travels down) */}
        {(isHovered || clickPhase === 1) && (
          <path
            d="M15,8 C12,14 12,18 15,20 C18,18 18,14 15,8 Z"
            fill="#1B9CD9"
            className="transition-all duration-100 ease-in-out"
            style={{
              transform: clickPhase === 1 ? 'translateY(16px) scale(0.8)' : 'translateY(0) scale(1)',
              opacity: clickPhase === 2 || clickPhase === 3 ? 0 : 1,
              transformOrigin: '15px 14px'
            }}
          />
        )}

        {/* State 4: Injection Nozzle (Boquilla) - Pointing to hotspot at (15, 0) */}
        {/* The hotspot of the cursor is aligned to the nozzle tip at 15, 0 */}
        <g transform="translate(15, 0) rotate(90)">
          {/* Nozzle body cylinder */}
          <rect x="-8" y="-18" width="16" height="12" fill="#0B2E5C" stroke="#1B9CD9" strokeWidth="1.2" />
          {/* Nozzle cone pointing down (which is pointing to mouse tip) */}
          <path d="M-8,-6 L0,2 L8,-6 Z" fill="#0B4FA0" stroke="#1B9CD9" strokeWidth="1.2" />
          {/* Central feed tip */}
          <circle cx="0" cy="1" r="1.5" fill="#F5A623" />
        </g>
      </svg>
    </div>
  );
};
