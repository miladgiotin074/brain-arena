'use client';

import React, { useState, useEffect } from 'react';
import { useTranslations } from 'next-intl';
import BottomNavigation from '@/components/BottomNavigation';
import LoadingScreen from '@/components/LoadingScreen';
import { MobileContent } from '@/components/MobileFrame';

interface PageProps {
  params: Promise<{
    locale: string;
  }>;
}

export default async function HomePage({ params }: PageProps) {
  const { locale } = await params;
  const [isLoading, setIsLoading] = useState(true);
  const t = useTranslations('home');

  useEffect(() => {
    // Simulate loading time
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return <LoadingScreen />;
  }

  return (
    <MobileContent className="bg-gradient-to-br from-zinc-900 via-zinc-800 to-zinc-900">
      {/* Main Content */}
      <div className="flex flex-col h-full pb-16">
        {/* Header */}
        <header className="px-6 pt-12 pb-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-white mb-2 fade-in">
              {t('title')}
            </h1>
            <p className="text-gray-400 text-lg fade-in" style={{ animationDelay: '0.2s' }}>
              {t('subtitle')}
            </p>
          </div>
        </header>

        {/* Quick Actions */}
        <div className="flex-1 px-6">
          <div className="space-y-4">
            {/* Join Quiz Button */}
            <button className="w-full bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 text-white font-semibold py-4 px-6 rounded-xl transition-all duration-200 transform hover:scale-105 active:scale-95 btn-touch slide-up">
              <div className="flex items-center justify-center space-x-3">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                <span className="text-lg">{t('joinQuiz')}</span>
              </div>
            </button>

            {/* Create Quiz Button */}
            <button className="w-full bg-zinc-700 hover:bg-zinc-600 text-white font-semibold py-4 px-6 rounded-xl transition-all duration-200 transform hover:scale-105 active:scale-95 btn-touch slide-up" style={{ animationDelay: '0.1s' }}>
              <div className="flex items-center justify-center space-x-3">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                </svg>
                <span className="text-lg">{t('createQuiz')}</span>
              </div>
            </button>

            {/* Leaderboard Button */}
            <button className="w-full bg-zinc-700 hover:bg-zinc-600 text-white font-semibold py-4 px-6 rounded-xl transition-all duration-200 transform hover:scale-105 active:scale-95 btn-touch slide-up" style={{ animationDelay: '0.2s' }}>
              <div className="flex items-center justify-center space-x-3">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
                <span className="text-lg">{t('leaderboard')}</span>
              </div>
            </button>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-2 gap-4 mt-8">
            <div className="bg-zinc-800/50 backdrop-blur-sm rounded-xl p-4 text-center slide-up" style={{ animationDelay: '0.3s' }}>
              <div className="text-2xl font-bold text-primary-400 mb-1">0</div>
              <div className="text-sm text-gray-400">Games Played</div>
            </div>
            <div className="bg-zinc-800/50 backdrop-blur-sm rounded-xl p-4 text-center slide-up" style={{ animationDelay: '0.4s' }}>
              <div className="text-2xl font-bold text-primary-400 mb-1">0</div>
              <div className="text-sm text-gray-400">Best Score</div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Navigation */}
      <BottomNavigation locale={locale} />
    </MobileContent>
  );
}