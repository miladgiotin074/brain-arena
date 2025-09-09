# 📱 Telegram Mobile Web App – Development Rules

A real-time, mobile-only web app built with **Next.js**, **Tailwind CSS**, and **WebSocket**, embedded inside Telegram using `@telegram-apps/sdk-react`.

---

## 📁 Code Structure

- Use **Next.js App Router** (`app/` directory).
- Each component must be in its **own file** inside `/components`.
- Use modular folder structure:
  - `/components` – reusable UI
  - `/app/(tabs)` – for tab pages
  - `/context` – React context for language/theme
  - `/locales` – for i18n translation files
  - `/lib` – for WebSocket logic and utilities
  - `/styles` – optional Tailwind extensions
- Use **dynamic imports** (`next/dynamic`) for lazy loading components/pages.

---

## 🎨 UI & Styling

- Use **Tailwind CSS only**.
- Default and only theme: **Dark Mode**.
- Use a consistent color palette (`zinc`, `slate`, `indigo`, etc.).
- No desktop breakpoints; design exclusively for **mobile** (`max-w-sm` and smaller).
- UI must feel like a **native mobile app** (e.g., PWA style).

---

## 🖼️ Mobile Frame (Viewport Constraints)

- The entire app should be **limited to a mobile-sized frame**:
  - Suggested dimensions: `max-width: 390px`, `max-height: 844px` (iPhone 13 size).
  - Center the frame horizontally in larger screens.
  - Prevent the app from stretching on desktop.
- Wrap the app in a container that ensures these constraints.

Example:
```tsx
<div className="w-full min-h-screen flex justify-center items-center bg-black">
  <div className="w-[390px] h-[844px] bg-zinc-900 overflow-hidden">
    {/* App content */}
  </div>
</div>
