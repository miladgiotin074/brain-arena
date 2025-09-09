'use client';

import React, { useEffect, useState } from 'react';
import { init, backButton, miniApp, themeParams, viewport, useLaunchParams } from '@telegram-apps/sdk-react';


interface TelegramProviderProps {
  children: React.ReactNode;
}

function TelegramAppContent({ children }: TelegramProviderProps) {
  const [isReady, setIsReady] = useState(false);
  const [isInitialized, setIsInitialized] = useState(false);

  // Use signals to get current state
  const miniAppState = miniApp.isSupported ? miniApp : null;
  const viewportState = viewport.isSupported ? viewport : null;
  const themeParamsState = themeParams.isSupported ? themeParams : null;

  useEffect(() => {
    // Initialize the SDK
    if (!isInitialized) {
      try {
        init();
        setIsInitialized(true);
      } catch (error) {
        console.error('Failed to initialize Telegram SDK:', error);
      }
    }
  }, [isInitialized]);

  useEffect(() => {
    // Initialize Telegram Mini App after SDK is initialized
    if (isInitialized && miniAppState) {
      try {
        // Mount the mini app
        miniApp.mount();
        
        // Set the app as ready
        miniApp.ready();
        
        // Set header color to match our dark theme
        miniApp.setHeaderColor('#18181b'); // zinc-900
        
        // Enable closing confirmation
        miniApp.enableClosingConfirmation();
        
        setIsReady(true);
      } catch (error) {
        console.error('Failed to setup Telegram Mini App:', error);
        setIsReady(true); // Continue anyway
      }
    }
  }, [isInitialized, miniAppState]);

  useEffect(() => {
    // Handle viewport separately to avoid hydration issues
    if (isReady && viewportState && typeof window !== 'undefined') {
      try {
        viewport.mount();
        // Use setTimeout to avoid hydration mismatch and apply styles client-side only
        setTimeout(() => {
          viewport.expand();
          
          // Apply viewport styles to html element client-side only
          const htmlElement = document.documentElement;
          if (htmlElement) {
            htmlElement.style.setProperty('--tg-viewport-height', '100vh');
            htmlElement.style.setProperty('--tg-viewport-stable-height', '100vh');
          }
        }, 100);
      } catch (error) {
        console.error('Failed to setup viewport:', error);
      }
    }
  }, [isReady, viewportState]);

  useEffect(() => {
    // Apply Telegram theme colors if available
    if (themeParamsState) {
      try {
        themeParams.mount();
        const currentTheme = themeParams.get();
        
        if (currentTheme) {
          const root = document.documentElement;
          
          // Apply theme colors as CSS variables
          root.style.setProperty('--tg-theme-bg-color', currentTheme.bgColor || '#000000');
          root.style.setProperty('--tg-theme-text-color', currentTheme.textColor || '#ffffff');
          root.style.setProperty('--tg-theme-hint-color', currentTheme.hintColor || '#708499');
          root.style.setProperty('--tg-theme-link-color', currentTheme.linkColor || '#2481cc');
          root.style.setProperty('--tg-theme-button-color', currentTheme.buttonColor || '#2481cc');
          root.style.setProperty('--tg-theme-button-text-color', currentTheme.buttonTextColor || '#ffffff');
        }
      } catch (error) {
        console.error('Failed to apply theme:', error);
      }
    }
  }, [themeParamsState]);

  // Show loading screen while initializing
  if (!isReady) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-zinc-900">
        <div className="text-center">
          <div className="w-8 h-8 border-2 border-primary-400/30 border-t-primary-400 rounded-full animate-spin mx-auto mb-4" />
          <p className="text-gray-400">Initializing Telegram App...</p>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}

export default function TelegramProvider({ children }: TelegramProviderProps) {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  // Only render on client side to avoid hydration issues
  if (!isClient) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-zinc-900">
        <div className="text-center">
          <div className="w-8 h-8 border-2 border-primary-400/30 border-t-primary-400 rounded-full animate-spin mx-auto mb-4" />
          <p className="text-gray-400">Loading...</p>
        </div>
      </div>
    );
  }

  // Check if we're running inside Telegram
  const isTelegram = typeof window !== 'undefined' && window.Telegram?.WebApp;

  if (!isTelegram) {
    // Running outside Telegram - show demo mode
    return (
      <div className="relative">
        {/* Demo Mode Banner */}
        <div className="absolute top-0 left-0 right-0 bg-yellow-600/90 text-yellow-100 text-center py-2 px-4 text-sm z-50">
          Demo Mode - This app is designed to run inside Telegram
        </div>
        <div className="pt-10">
          {children}
        </div>
      </div>
    );
  }

  return (
    <TelegramAppContent>{children}</TelegramAppContent>
  );
}

// Hook to access Telegram Web App data
export function useTelegramWebApp() {
  const [user, setUser] = useState<any>(null);
  const [isInTelegram, setIsInTelegram] = useState(false);
  const [webApp, setWebApp] = useState<any>(null);
  
  // Get launch params using the new API (outside useEffect)
  const launchParams = useLaunchParams();

  useEffect(() => {
    try {
      
      // Use launch params if available
      if (launchParams && launchParams.initData) {
        setIsInTelegram(true);
        
        // Get user data from launch params
        if (launchParams.initData.user) {
          setUser(launchParams.initData.user);
        }
      }
    } catch (error) {
      console.log('Launch params not available:', error);
    }
    
    try {
      // Check if we're running inside Telegram (fallback)
      if (typeof window !== 'undefined' && window.Telegram?.WebApp) {
        const tg = window.Telegram.WebApp;
        setWebApp(tg);
        setIsInTelegram(true);
        
        // Get user data if available (fallback)
        if (tg.initDataUnsafe?.user && !user) {
          setUser(tg.initDataUnsafe.user);
        }
      }
    } catch (error) {
      console.error('Error getting Telegram data:', error);
      
      // Fallback to window.Telegram if new API fails
      if (typeof window !== 'undefined' && window.Telegram?.WebApp) {
        const tg = window.Telegram.WebApp;
        setWebApp(tg);
        setIsInTelegram(true);
        
        if (tg.initDataUnsafe?.user) {
          setUser(tg.initDataUnsafe.user);
        }
      }
    }
  }, [launchParams, user]);

  return {
    webApp,
    user,
    isInTelegram,
  };
}