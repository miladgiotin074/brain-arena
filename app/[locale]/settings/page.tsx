'use client';

import React from 'react';
import { useTranslations } from 'next-intl';
import BottomNavigation from '@/components/BottomNavigation';
import LanguageSwitcher from '@/components/LanguageSwitcher';
import { MobileContent } from '@/components/MobileFrame';

interface SettingsPageProps {
  params: Promise<{
    locale: string;
  }>;
}

export default async function SettingsPage({ params }: SettingsPageProps) {
  const { locale } = await params;
  const t = useTranslations('settings');

  const settingsItems = [
    {
      id: 'language',
      title: t('language'),
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" />
        </svg>
      ),
      component: <LanguageSwitcher currentLocale={locale} />,
    },
    {
      id: 'notifications',
      title: t('notifications'),
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-5 5v-5zM11 19H6.5A2.5 2.5 0 014 16.5v-9A2.5 2.5 0 016.5 5h11A2.5 2.5 0 0120 7.5v3.5" />
        </svg>
      ),
      action: () => console.log('Notifications clicked'),
    },
    {
      id: 'about',
      title: t('about'),
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      action: () => console.log('About clicked'),
    },
  ];

  return (
    <MobileContent className="bg-gradient-to-br from-zinc-900 via-zinc-800 to-zinc-900">
      <div className="flex flex-col h-full pb-16">
        {/* Header */}
        <header className="px-6 pt-12 pb-6 border-b border-zinc-700/50">
          <h1 className="text-2xl font-bold text-white">{t('title')}</h1>
        </header>

        {/* Settings List */}
        <div className="flex-1 px-6 py-6">
          <div className="space-y-4">
            {settingsItems.map((item, index) => (
              <div key={item.id} className="slide-up" style={{ animationDelay: `${index * 0.1}s` }}>
                {/* Settings Item Header */}
                <div className="flex items-center space-x-3 mb-3">
                  <div className="text-gray-400">{item.icon}</div>
                  <h3 className="text-white font-medium">{item.title}</h3>
                </div>

                {/* Settings Item Content */}
                {item.component ? (
                  item.component
                ) : (
                  <button
                    onClick={item.action}
                    className="w-full flex items-center justify-between p-4 bg-zinc-800/50 hover:bg-zinc-700/50 rounded-xl transition-all duration-200 btn-touch"
                  >
                    <span className="text-white">Configure {item.title}</span>
                    <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                )}
              </div>
            ))}
          </div>

          {/* App Info */}
          <div className="mt-12 pt-6 border-t border-zinc-700/50">
            <div className="text-center space-y-2">
              <div className="w-16 h-16 bg-gradient-to-r from-primary-400 to-primary-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10c1.19 0 2.34-.21 3.41-.6.3-.11.49-.4.49-.72 0-.43-.35-.78-.78-.78-.22 0-.42.09-.56.24-.83.29-1.72.44-2.64.44-3.31 0-6-2.69-6-6s2.69-6 6-6 6 2.69 6 6c0 .92-.15 1.81-.44 2.64-.15.14-.24.34-.24.56 0 .43.35.78.78.78.32 0 .61-.19.72-.49.39-1.07.6-2.22.6-3.41C22 6.48 17.52 2 12 2z" />
                  <circle cx="9" cy="9" r="1.5" />
                  <circle cx="15" cy="9" r="1.5" />
                  <path d="M12 17.5c2.33 0 4.31-1.46 5.11-3.5H6.89c.8 2.04 2.78 3.5 5.11 3.5z" />
                </svg>
              </div>
              <h3 className="text-white font-semibold text-lg">Brain Arena</h3>
              <p className="text-gray-400 text-sm">Version 1.0.0</p>
              <p className="text-gray-500 text-xs">Real-time Quiz Competition Platform</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Navigation */}
      <BottomNavigation locale={locale} />
    </MobileContent>
  );
}