# ManaCampus — Monorepo Setup

## Structure

```
project/
├── app/                    # Next.js web app (runs at root)
├── apps/
│   └── mobile/            # Expo React Native app
├── lib/                   # Shared web libraries
├── middleware.ts          # CORS middleware for API routes
└── package.json           # Root workspace config
```

## Running the Web Backend

```bash
npm run dev
```

The Next.js server starts on `http://localhost:3000`. This serves both the web app and the JSON API endpoints that the mobile app consumes.

## Running the Expo Mobile App

### First-time setup

```bash
# Install mobile dependencies
cd apps/mobile
npm install

# (optional) Install EAS CLI globally
npm install -g eas-cli
```

### Start both servers

Terminal 1 — Web backend:
```bash
npm run dev          # starts Next.js on :3000
```

Terminal 2 — Expo dev server:
```bash
npm run mobile:dev   # starts Expo on :8081 (from root)
# or: cd apps/mobile && npx expo start
```

Scan the QR code with Expo Go (Android) or press `a` to launch on an Android emulator.

### How the mobile app connects

The Expo app fetches data from `http://localhost:3000/api/feeds` and `http://localhost:3000/api/profile`. The CORS middleware in `middleware.ts` allows requests from `localhost:8081` and other Expo dev origins.

If your physical device can't reach `localhost`, update `apps/mobile/app.json` under `extra.apiBaseUrl` to your computer's LAN IP (e.g. `http://192.168.1.100:3000`).

## Building an Android APK with EAS

1. Log in to Expo:
   ```bash
   eas login
   ```

2. Configure the project:
   ```bash
   cd apps/mobile
   eas build:configure
   ```

3. Build a preview APK (for testing):
   ```bash
   npm run mobile:build:apk
   # or: eas build -p android --profile preview
   ```

4. Build a production app bundle (for Play Store):
   ```bash
   cd apps/mobile
   eas build -p android --profile production
   ```

The APK is built on Expo's cloud servers and a download link is provided when complete.

## API Endpoints

| Method | Path                        | Description                          |
|--------|-----------------------------|--------------------------------------|
| GET    | `/api/feeds`                | Fetch feed posts (JSON)              |
| GET    | `/api/profile?mobile=...`   | Fetch user profile by mobile number  |

All API responses include CORS headers allowing requests from the Expo dev server and production app.

## Security Notes

- Database queries in `/api/*` routes run server-side using the Supabase service role key — never exposed to the client.
- The mobile app uses `expo-secure-store` for encrypted session/token storage on the device.
- The CORS allowlist is explicit — only known Expo origins are permitted.
