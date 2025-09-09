'use client';

import React from 'react';

interface MobileFrameProps {
  children: React.ReactNode;
  className?: string;
}

export default function MobileFrame({ children, className = '' }: MobileFrameProps) {
  return (
    <div className="w-full min-h-screen flex justify-center items-center bg-black">
      <div className={`w-[390px] h-[844px] bg-zinc-900 overflow-hidden relative ${className}`}>
        {children}
      </div>
    </div>
  );
}

// Alternative component for content that needs to be constrained within the mobile frame
export function MobileContent({ children, className = '' }: MobileFrameProps) {
  return (
    <div className={`w-full h-full overflow-y-auto overflow-x-hidden ${className}`}>
      {children}
    </div>
  );
}