# VoiceShift Native Roadmap

## Product target
Build a native iOS and Android app for real-time voice conversion in VoiceShift-owned calls, plus audio-only file conversion and consent-based voice profiles. Keep the existing Safari PWA as a companion/demo.

## Critical platform constraints (do not misrepresent)
- iOS 18.2+ provides the accessibility feature "Add Audio in Calls". Apple's documented API injects app-generated spoken audio alongside the call microphone. It does not document replacing/muting the live microphone with an app-processed stream. It requires the user to enable Settings > Accessibility > Audio & Visual > Add Audio in Calls and grant the app's microphone-injection permission. Do not claim this produces a clean voice replacement in WhatsApp, Phone, FaceTime, or other apps.
- Android audio input sharing is priority-based. Two ordinary apps cannot both receive the same microphone stream; during a voice call, the call retains the audio input. Privileged/preinstalled/OEM capabilities are not available to an ordinary Play Store app. Do not use root, hidden APIs, or accessibility-service workarounds to claim universal external-call routing.
- Therefore, third-party call voice replacement (WhatsApp, Instagram, Messenger, cellular calls) is not a supported baseline feature on stock devices. Mark it "not supported / device or OEM dependent" unless a documented public API and physical-device test proves otherwise.

## Supported product scope
1. Native in-app calling: WebRTC call audio pipeline where microphone capture -> voice conversion -> output audio track -> remote caller. The unprocessed microphone must never be sent in parallel when a transformed voice is selected.
2. Voice profiles: consent-verified recordings belonging to the user or a speaker who explicitly authorized cloning. Distinguish actual voice conversion from EQ, pitch shift, and modulation presets.
3. Audio-only upload: MP3, WAV, M4A, AAC import; preview, trim, convert, export. Reject video files.
4. PWA remains available for local effects and file processing that browsers support.

## Proposed architecture
- React Native app with TypeScript UI and native modules; keep web PWA in its existing root or move only after verifying deployment.
- iOS: Swift audio engine / AVAudioEngine for microphone capture and playback; WebRTC audio device integration for VoiceShift in-app calls. Investigate AVAudioSession microphone injection only as an optional accessibility experiment, never as a microphone replacement claim.
- Android: Kotlin + Oboe/AAudio or WebRTC audio device integration for in-app calls; respect AudioRecord/AudioManager capture policy. No privileged telephony capture.
- Calling: WebRTC with authenticated signaling, TURN support, encrypted transport, call lifecycle, mute/end controls, and audio route handling. Never send raw microphone audio to the remote peer when voice conversion is enabled.
- Voice conversion: separate DSP effects (low latency, on-device) from neural voice conversion (model-dependent). Benchmark model latency and compute before promising real-time cloned speech. A free model does not mean free GPU hosting.
- Backend: only if needed for signaling, account/profile sync, or GPU conversion. Keep secrets server-side. Require explicit consent and deletion controls for voice recordings and derived profiles.

## Milestones and acceptance criteria
### M0 — Native foundation
- Create an Expo/React Native native project alongside the existing PWA.
- Add EAS cloud build profiles for Android preview and iOS development.
- Confirm app launches on physical Android and iPhone before audio work.
### M1 — Audio-only processing
- Import MP3/WAV/M4A/AAC, preview, trim, apply DSP, export.
- Test file-size limits, interruption, cancellation, and malformed files.
### M2 — In-app calls
- WebRTC call between two devices.
- Verify remote participant hears only processed audio when an effect/profile is active.
- Verify mute, Bluetooth/headset routing, interruption recovery, echo and latency.
### M3 — Voice profiles
- Consent flow, sample-quality checks, profile creation, selection, deletion.
- First ship a clearly labelled non-neural voice-effects mode; add neural conversion only after latency/quality benchmarks.
### M4 — External call research
- iOS Add Audio in Calls proof-of-concept may add generated audio alongside mic; test and document exact behavior, but do not call it voice replacement.
- Android OEM-specific research only; no universal third-party call support claim.

## Device test matrix
Test on real devices, not only browser preview:
- iPhone: exact model, iOS version, built-in mic, wired/Bluetooth headset, Phone/FaceTime where supported by Apple's feature, background/lock interruptions.
- Android: model, Android version, built-in mic, wired/Bluetooth headset, VoiceShift in-app WebRTC call, WhatsApp attempted only to confirm documented limitation.
- Two-device test: caller and receiver on separate devices; receiver records what they actually hear with consent.
Record latency, dropouts, clipping, echo, battery/heat, route changes, and whether any raw voice leaks through.

## Build and signing constraints
- Cloud builds can avoid owning a Mac/PC, but iOS device installation requires Apple signing credentials and an enrolled Apple Developer Program account for a development build. Expo EAS can build from GitHub in the cloud.
- Android preview APKs can be built in the cloud and installed on a compatible Android device.
- A browser-only PWA is not a native build and cannot provide native audio modules.
