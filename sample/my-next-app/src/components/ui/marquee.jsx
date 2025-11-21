'use client';

import React, { useRef } from 'react';

export function Marquee({
  className = '',
  reverse = false,
  pauseOnHover = false,
  children,
  vertical = false,
  repeat = 4,
  ariaLabel,
  ariaLive = 'off',
  ariaRole = 'marquee',
  ...props
}) {
  const marqueeRef = useRef(null);

  return (
    <div
      {...props}
      ref={marqueeRef}
      className={`group flex overflow-hidden p-2 ${vertical ? 'flex-col' : 'flex-row'} ${className}`}
      style={{
        '--duration': '40s',
        '--gap': '1rem',
      }}
      tabIndex={0}
    >
      {Array.from({ length: repeat }, (_, i) => (
        <div
          key={i}
          className={`flex shrink-0 ${vertical ? 'flex-col' : 'flex-row'} gap-4 justify-around`}
          style={{
            animation: vertical
              ? reverse
                ? 'scroll-up 40s linear infinite'
                : 'scroll-down 40s linear infinite'
              : reverse
              ? 'scroll-left 40s linear infinite'
              : 'scroll-right 40s linear infinite',
            animationPlayState: pauseOnHover ? 'running' : 'running',
          }}
          onMouseEnter={(e) => pauseOnHover && (e.currentTarget.style.animationPlayState = 'paused')}
          onMouseLeave={(e) => pauseOnHover && (e.currentTarget.style.animationPlayState = 'running')}
        >
          {children}
        </div>
      ))}
      
      <style>{`
        @keyframes scroll-down {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(0); }
        }
        @keyframes scroll-up {
          0% { transform: translateY(0); }
          100% { transform: translateY(-100%); }
        }
        @keyframes scroll-right {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(0); }
        }
        @keyframes scroll-left {
          0% { transform: translateX(0); }
          100% { transform: translateX(-100%); }
        }
      `}</style>
    </div>
  );
}
