'use client';

import React from 'react';
import { useTranslations } from 'next-intl';

interface LoadingScreenProps {
  message?: string;
}

export default function LoadingScreen({ message }: LoadingScreenProps) {
  const t = useTranslations('loading');

  return (
    <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-zinc-900 via-zinc-800 to-zinc-900">
      {/* Animated Brain Icon */}
      <div className="relative mb-8">
        <div className="w-20 h-20 rounded-full bg-gradient-to-r from-primary-400 to-primary-600 animate-pulse-slow flex items-center justify-center">
          <svg
            className="w-12 h-12 text-white animate-bounce-slow"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10c1.19 0 2.34-.21 3.41-.6.3-.11.49-.4.49-.72 0-.43-.35-.78-.78-.78-.22 0-.42.09-.56.24-.83.29-1.72.44-2.64.44-3.31 0-6-2.69-6-6s2.69-6 6-6 6 2.69 6 6c0 .92-.15 1.81-.44 2.64-.15.14-.24.34-.24.56 0 .43.35.78.78.78.32 0 .61-.19.72-.49.39-1.07.6-2.22.6-3.41C22 6.48 17.52 2 12 2z" />
            <circle cx="9" cy="9" r="1.5" />
            <circle cx="15" cy="9" r="1.5" />
            <path d="M12 17.5c2.33 0 4.31-1.46 5.11-3.5H6.89c.8 2.04 2.78 3.5 5.11 3.5z" />
          </svg>
        </div>
        
        {/* Pulsing rings */}
        <div className="absolute inset-0 rounded-full border-2 border-primary-400/30 animate-ping" />
        <div className="absolute inset-0 rounded-full border border-primary-400/20 animate-pulse" style={{ animationDelay: '0.5s' }} />
      </div>

      {/* App Title */}
      <div className="text-center mb-6">
        <h1 className="text-3xl font-bold text-white mb-2 fade-in">
          {t('title')}
        </h1>
        <p className="text-gray-400 text-lg fade-in" style={{ animationDelay: '0.2s' }}>
          {message || t('subtitle')}
        </p>
      </div>

      {/* Loading Dots */}
      <div className="flex space-x-2">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="w-3 h-3 bg-primary-400 rounded-full animate-bounce"
            style={{
              animationDelay: `${i * 0.2}s`,
              animationDuration: '1.4s'
            }}
          />
        ))}
      </div>

      {/* Progress Bar */}
      <div className="w-48 h-1 bg-zinc-700 rounded-full mt-8 overflow-hidden">
        <div className="h-full bg-gradient-to-r from-primary-400 to-primary-600 rounded-full animate-pulse" />
      </div>
    </div>
  );
}

// Minimal loading spinner for smaller components
export function LoadingSpinner({ size = 'md', className = '' }: { size?: 'sm' | 'md' | 'lg'; className?: string }) {
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-6 h-6',
    lg: 'w-8 h-8'
  };

  return (
    <div className={`${sizeClasses[size]} ${className}`}>
      <div className="w-full h-full border-2 border-primary-400/30 border-t-primary-400 rounded-full animate-spin" />
    </div>
  );
}