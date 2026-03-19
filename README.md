# Simplify Money – Metal Prices App

This is a React Native (Expo) assignment app that displays live-like prices for:

- Gold
- Silver
- Platinum
- Palladium

## What this app includes

- Home screen with a card for each metal
- Independent loading state for each card
- Error handling with retry on each card
- Details screen on card tap
- Details screen fields:
  - Metal name
  - Current price
  - Previous open price
  - Previous close price
  - Current date
  - Current time

## Tech stack

- Expo
- React Native
- React Navigation (Native Stack)

## Project structure

```
src/
  components/
    MetalCard.js
  screens/
    HomeScreen.js
    DetailsScreen.js
  services/
    api.js
```

## How to run

1. Install dependencies:

   ```bash
   npm install
   ```

2. Start the Expo development server:

   ```bash
   npm start
   ```

3. Open on device/emulator:

- Press `a` for Android emulator
- Press `w` for web
- Scan QR in Expo Go for physical device

## Notes

- Data is mocked in `src/services/api.js`.
- Each metal is fetched separately with different delays to demonstrate independent loading.