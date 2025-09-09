import {NextIntlClientProvider} from 'next-intl';
import {getMessages} from 'next-intl/server';
import TelegramProvider from '@/components/TelegramProvider';
import { WebSocketProvider } from '@/context/WebSocketContext';
import './globals.css';

export const metadata = {
  title: 'Brain Arena - Real-time Quiz Competition',
  description: 'Join real-time quiz competitions and challenge your knowledge',
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default async function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  const messages = await getMessages();
  const locale: string = 'en'; // Default locale for root layout
  const isRTL = locale === 'fa';

  return (
    <html lang={locale} dir={isRTL ? 'rtl' : 'ltr'} className="dark" suppressHydrationWarning>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no" />
        <meta name="theme-color" content="#000000" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <script src="https://telegram.org/js/telegram-web-app.js" async />
      </head>
      <body className="bg-black text-white overflow-hidden">
        <TelegramProvider>
          <WebSocketProvider>
            <NextIntlClientProvider messages={messages}>
              <div className="w-full min-h-screen flex justify-center items-center bg-black">
                <div className="w-[390px] h-screen bg-zinc-900 overflow-hidden relative">
                  {children}
                </div>
              </div>
            </NextIntlClientProvider>
          </WebSocketProvider>
        </TelegramProvider>
      </body>
    </html>
  );
}