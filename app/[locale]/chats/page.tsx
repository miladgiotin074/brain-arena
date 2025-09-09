'use client';

import React from 'react';
import { useTranslations } from 'next-intl';
import BottomNavigation from '@/components/BottomNavigation';
import { MobileContent } from '@/components/MobileFrame';

interface ChatsPageProps {
  params: Promise<{
    locale: string;
  }>;
}

export default async function ChatsPage({ params }: ChatsPageProps) {
  const { locale } = await params;
  const t = useTranslations('chats');

  return (
    <MobileContent className="bg-gradient-to-br from-zinc-900 via-zinc-800 to-zinc-900">
      <div className="flex flex-col h-full pb-16">
        {/* Header */}
        <header className="px-6 pt-12 pb-6 border-b border-zinc-700/50">
          <h1 className="text-2xl font-bold text-white">{t('title')}</h1>
        </header>

        {/* Content */}
        <div className="flex-1 flex flex-col items-center justify-center px-6">
          {/* Empty State */}
          <div className="text-center">
            <div className="w-20 h-20 bg-zinc-700/50 rounded-full flex items-center justify-center mb-6 mx-auto">
              <svg className="w-10 h-10 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
            </div>
            <h2 className="text-xl font-semibold text-white mb-2">{t('noChats')}</h2>
            <p className="text-gray-400 mb-8">{t('startChat')}</p>
            
            <button className="bg-primary-500 hover:bg-primary-600 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-200 transform hover:scale-105 active:scale-95 btn-touch">
              <div className="flex items-center space-x-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                </svg>
                <span>New Chat</span>
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Navigation */}
      <BottomNavigation locale={locale} />
    </MobileContent>
  );
}