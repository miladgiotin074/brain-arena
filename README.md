# 🧠 Brain Arena - Real-time Quiz Competition

A mobile-first Telegram Web App for real-time quiz competitions built with Next.js, Tailwind CSS, and WebSocket.

## 🚀 Features

- **Mobile-First Design**: Optimized for mobile devices with 390x844px frame constraint
- **Real-time Competition**: WebSocket-based real-time quiz gameplay
- **Multi-language Support**: English and Persian (Farsi) with RTL support
- **Telegram Integration**: Native Telegram Web App with @telegram-apps/sdk-react
- **Dark Mode**: Beautiful dark theme with consistent color palette
- **Bottom Navigation**: Native mobile app feel with bottom tab navigation
- **Animated Loading**: Smooth loading screens and transitions

## 🛠️ Tech Stack

- **Framework**: Next.js 14 with App Router
- **Styling**: Tailwind CSS
- **Language**: TypeScript
- **Internationalization**: next-intl
- **Real-time**: Socket.IO Client
- **Telegram**: @telegram-apps/sdk-react
- **State Management**: React Context

## 📱 Project Structure

```
brain-arena/
├── app/
│   ├── [locale]/
│   │   ├── page.tsx          # Home page
│   │   ├── chats/
│   │   │   └── page.tsx      # Chats page
│   │   └── settings/
│   │       └── page.tsx      # Settings page
│   ├── globals.css           # Global styles
│   └── layout.tsx            # Root layout
├── components/
│   ├── BottomNavigation.tsx  # Bottom tab navigation
│   ├── LoadingScreen.tsx     # Animated loading screen
│   ├── LanguageSwitcher.tsx  # Language selection component
│   ├── MobileFrame.tsx       # Mobile viewport container
│   └── TelegramProvider.tsx  # Telegram Web App integration
├── context/
│   └── WebSocketContext.tsx  # WebSocket connection management
├── locales/
│   ├── en.json              # English translations
│   └── fa.json              # Persian translations
├── public/
│   ├── favicon.svg          # App favicon
│   └── icon-192x192.svg     # PWA icon
├── i18n.ts                  # Internationalization config
├── middleware.ts            # Next.js middleware for i18n
└── tailwind.config.js       # Tailwind CSS configuration
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd brain-arena
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   Create a `.env.local` file:
   ```env
   NEXT_PUBLIC_WEBSOCKET_URL=ws://localhost:3001
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open in browser**
   Navigate to `http://localhost:3000`

### 📱 Testing in Telegram

1. Create a Telegram Bot using [@BotFather](https://t.me/botfather)
2. Set up a Web App URL pointing to your deployed application
3. Test the app within Telegram's mobile client

## 🌐 Deployment

### Vercel (Recommended)

1. **Deploy to Vercel**
   ```bash
   npm run build
   vercel --prod
   ```

2. **Update Telegram Bot**
   - Set the Web App URL to your Vercel deployment

### Other Platforms

The app can be deployed to any platform that supports Next.js:
- Netlify
- Railway
- DigitalOcean App Platform
- AWS Amplify

## 🎨 Customization

### Colors
Edit `tailwind.config.js` to customize the color palette:

```javascript
theme: {
  extend: {
    colors: {
      primary: {
        // Your custom colors
      }
    }
  }
}
```

### Languages
Add new languages by:
1. Creating a new JSON file in `/locales/`
2. Adding the locale to `i18n.ts`
3. Updating the `LanguageSwitcher` component

### Mobile Frame
Adjust the mobile frame dimensions in `MobileFrame.tsx` and `layout.tsx`.

## 🔧 WebSocket Events

The app supports these WebSocket events:

- `join_quiz` - Join a quiz room
- `leave_quiz` - Leave a quiz room
- `submit_answer` - Submit quiz answer
- `quiz_started` - Quiz has started
- `question_received` - New question received
- `answer_result` - Answer result received
- `quiz_ended` - Quiz has ended
- `leaderboard_update` - Leaderboard updated

## 📄 License

This project is licensed under the MIT License.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📞 Support

For support and questions, please open an issue in the repository.

---

**Built with ❤️ for the Telegram ecosystem**