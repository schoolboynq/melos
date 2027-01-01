# Building Melos for Apple iPhone & iPad (iOS)

Melos supports Apple devices in **two ways**:

## Option A — Instant Install on iPhone / iPad (Zero Mac Needed)
1. Host the built `dist/` folder on any HTTPS static host (GitHub Pages, Cloudflare Pages, Netlify, etc.).
2. Open the URL in **Safari** on your iPhone or iPad.
3. Tap **Share → Add to Home Screen**.
4. Melos installs as a standalone fullscreen app with offline Service Worker caching (`sw.js`), Web Audio Ison synthesis, and on-device microphone pitch tracking (`AudioContext` + `AudioWorklet`).

## Option B — Native iOS App (App Store / TestFlight via Xcode)
A ready-to-archive native Capacitor 6 Xcode project is committed under `ios/App/`. On a macOS machine with Xcode 15+ and CocoaPods installed:

```sh
npm ci
npm run build
npx cap sync ios
npx cap open ios
```

Inside Xcode:
1. Select your **Apple Developer Team** under *Signing & Capabilities* for target **App** (`io.melos.chanter`).
2. Verify `NSMicrophoneUsageDescription` in `ios/App/App/Info.plist` (pre-configured).
3. Verify `AVAudioSession` speaker-safe `.playAndRecord` + `.defaultToSpeaker` + `.allowBluetoothA2DP` configuration in `ios/App/App/AppDelegate.swift` (pre-configured).
4. Choose **Product → Archive** to upload to TestFlight or distribute directly to your iPhone/iPad.

> Note: On Windows, `npx cap add ios` creates the full `ios/App/` project structure and skips `pod install`, which completes automatically on macOS or the GitHub Actions macOS workflow in `.github/workflows/ci.yml`.
