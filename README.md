# REBORN — 30 DAYS

A Vietnamese, dark, mobile-first Progressive Web App for a 30-day personal reset journey.

## Included
- Vite + TypeScript
- 30 daily prompts and actions
- Progress tracking, mood check-ins, private journal (localStorage)
- PWA manifest, icon, service worker and offline app-shell caching
- Notification permission request UI
- Vercel-ready static build

## Run locally
```bash
npm install
npm run dev
```

## Build
```bash
npm run build
```
Vite outputs the production site to `dist`.

## Deploy to Vercel
1. Import this GitHub repository into Vercel.
2. Framework preset: **Vite**
3. Build command: `npm run build`
4. Output directory: `dist`

## Install on iPhone
1. Open the deployed HTTPS URL in Safari.
2. Tap Share → Add to Home Screen.
3. Launch REBORN from the Home Screen.

## Important notification limitation
The app can request notification permission and includes a service worker capable of displaying incoming Web Push notifications. It does **not** currently schedule a reliable 06:00 notification by itself. iOS web push requires the app to be added to the Home Screen, permission granted, and a real push backend with VAPID keys, saved push subscriptions, and a scheduled job. A static Vercel site alone cannot send notifications while the app is closed.

## Privacy
Journal entries and progress are stored locally in this browser on this device. Clearing browser/site data or resetting the journey removes them. No account or cloud sync is included.
