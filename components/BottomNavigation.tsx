'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTranslations } from 'next-intl';

// Icons as SVG components
const HomeIcon = ({ active }: { active: boolean }) => (
  <svg
    className={`w-6 h-6 ${active ? 'text-primary-400' : 'text-gray-400'}`}
    fill={active ? 'currentColor' : 'none'}
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
    />
  </svg>
);

const ChatsIcon = ({ active }: { active: boolean }) => (
  <svg
    className={`w-6 h-6 ${active ? 'text-primary-400' : 'text-gray-400'}`}
    fill={active ? 'currentColor' : 'none'}
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
    />
  </svg>
);

const SettingsIcon = ({ active }: { active: boolean }) => (
  <svg
    className={`w-6 h-6 ${active ? 'text-primary-400' : 'text-gray-400'}`}
    fill={active ? 'currentColor' : 'none'}
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
    />
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
    />
  </svg>
);

interface BottomNavigationProps {
  locale: string;
}

export default function BottomNavigation({ locale }: BottomNavigationProps) {
  const pathname = usePathname();
  const t = useTranslations('navigation');

  const tabs = [
    {
      name: t('home'),
      href: `/${locale}`,
      icon: HomeIcon,
      active: pathname === `/${locale}` || pathname === `/${locale}/home`,
    },
    {
      name: t('chats'),
      href: `/${locale}/chats`,
      icon: ChatsIcon,
      active: pathname.includes('/chats'),
    },
    {
      name: t('settings'),
      href: `/${locale}/settings`,
      icon: SettingsIcon,
      active: pathname.includes('/settings'),
    },
  ];

  return (
    <nav className="absolute bottom-0 left-0 right-0 bg-zinc-800/95 backdrop-blur-sm border-t border-zinc-700">
      <div className="flex items-center justify-around h-16 px-4">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <Link
              key={tab.name}
              href={tab.href}
              className={`flex flex-col items-center justify-center space-y-1 py-2 px-3 rounded-lg transition-all duration-200 btn-touch ${
                tab.active
                  ? 'bg-primary-500/20 text-primary-400'
                  : 'text-gray-400 hover:text-gray-300 hover:bg-zinc-700/50'
              }`}
            >
              <Icon active={tab.active} />
              <span className={`text-xs font-medium ${tab.active ? 'text-primary-400' : 'text-gray-400'}`}>
                {tab.name}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}