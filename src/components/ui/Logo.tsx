import React from 'react';

export function Logo({ className = "w-8 h-8" }: { className?: string }) {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      {/* Static Back Glow */}
      <div className="absolute inset-0 bg-gradient-to-tr from-accent-cyan to-accent-violet rounded-full filter blur-md opacity-35" />
      
      {/* SVG Icon */}
      <svg
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full relative z-10"
      >
        <defs>
          <linearGradient id="logo-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#06b6d4" />
            <stop offset="50%" stopColor="#3b82f6" />
            <stop offset="100%" stopColor="#8b5cf6" />
          </linearGradient>
          <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* Outer Premium Shield/Infinite Hexagon Path */}
        <path
          d="M50 12 L82 30 V68 L50 86 L18 68 V30 Z"
          stroke="url(#logo-grad)"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="opacity-90"
          filter="url(#glow)"
        />

        {/* Dynamic Connected Inner Tech Cross Grid */}
        <path
          d="M50 28 V72 M28 50 H72"
          stroke="url(#logo-grad)"
          strokeWidth="6"
          strokeLinecap="round"
          className="opacity-80"
        />

        {/* Glowing Center Core */}
        <circle cx="50" cy="50" r="8" fill="url(#logo-grad)" />

        {/* Orbital tech node points */}
        <circle cx="50" cy="28" r="3" fill="#ffffff" />
        <circle cx="50" cy="72" r="3" fill="#ffffff" />
        <circle cx="28" cy="50" r="3" fill="#ffffff" />
        <circle cx="72" cy="50" r="3" fill="#ffffff" />
      </svg>
    </div>
  );
}
