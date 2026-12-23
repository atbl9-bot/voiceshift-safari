# AI Studio implementation brief — VoiceShift native app

Read ../NATIVE_ROADMAP.md first. Inspect all existing files and preserve the working PWA.

Create a separate native React Native / Expo TypeScript app in a clearly named folder (for example native/). Do not replace or break the existing static PWA or Express server.

Implement in milestones:
1. Native app shell, navigation tabs: Studio, Voice Profiles, Audio Files, Calls, Settings.
2. EAS configuration and GitHub-based cloud build workflow/configuration for Android preview and iOS development. Do not put credentials, tokens, signing keys, or API keys in source control.
3. Audio file import limited to MP3, WAV, M4A, AAC; preview, trim, DSP effects, export. Reject video.
4. Native audio-engine interfaces with platform-specific Swift and Kotlin implementations. If a feature cannot be implemented in the current environment, create a clearly marked interface/TODO and explain the missing native dependency; do not fake it.
5. WebRTC in-app calling architecture. Make the outbound WebRTC audio track receive the processed signal only; never send raw mic in parallel when voice conversion is active. Include signaling/TURN configuration as environment-driven server-side settings.
6. Consent-based voice profile UI and data model. Do not label pitch shifting as AI cloning. Do not upload voice samples without explicit user action and clear disclosure.
7. Add tests for file validation, UI state, call mute/end state, and audio-routing error states.
8. Document exactly how to trigger cloud builds and install on real iPhone/Android devices from Safari. Clearly state iOS signing / Apple Developer membership prerequisites.

CRITICAL:
- Do not claim that an ordinary app can replace the microphone in WhatsApp, Instagram, Messenger or cellular calls.
- iOS Add Audio in Calls is additive synthesized speech alongside microphone input, not a documented clean microphone-replacement API. It may be an optional experiment only.
- Android ordinary apps cannot freely share/replace microphone input during another app's call.
- Do not use root, hidden APIs, unauthorized capture, or accessibility workarounds.
- Do not claim physical device tests have passed. Provide a test checklist and wait for actual device results.
- Implement the first milestone fully, then report what is implemented, what builds, and what remains blocked.
