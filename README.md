# SABI frontend — VS Code migration

This folder is a structural migration of the uploaded Snack `App.js` into a maintainable Expo/React Native project. The screen behavior is intentionally kept close to the uploaded code while moving screens, components, constants, mock data, utilities, styles, and future services into `src/`.

## 1. Copy your image assets

Open `src/assets/README.md` and copy every listed PNG from Snack into `src/assets/`. The uploaded text contained code only, so the image binaries could not be bundled here.

## 2. Install dependencies

From this project folder:

```bash
npm install
npx expo install expo-image-picker @react-native-community/datetimepicker expo-contacts expo-media-library expo-document-picker expo-audio
```

Using `npx expo install` lets Expo select package versions compatible with the SDK used by the project.

## 3. Start

```bash
npx expo start
```

Scan the QR code with Expo Go, or press `a` for an Android emulator.

## Folder roles

- `src/screens/` — full app screens grouped by feature.
- `src/components/` — reusable UI used by multiple screens.
- `src/constants/` — countries, screen copy, emojis.
- `src/data/` — temporary mock contacts/invites.
- `src/utils/` — formatters and shared image helpers.
- `src/styles/` — the existing Snack styles centralized during phase 1 of migration.
- `src/services/` — future backend/API and Socket.IO integration.
- `src/navigation/` — future navigation migration.

## Important migration decision

The app still uses `currentScreen` in `src/App.jsx`. That is deliberate: first move the code without simultaneously changing navigation architecture. Once this version runs in VS Code, migrate the screen switching to React Navigation/Expo Router as a separate step.

## Not in the uploaded file

The uploaded `App.js` still uses an Alert for **New contact**. The later New Contact / QR Code code discussed in chat was not present in the uploaded source, so this migration does not silently invent a different version. Add that feature after this baseline is running.
