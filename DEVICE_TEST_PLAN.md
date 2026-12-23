# VoiceShift physical-device test record

Do not mark a test passed until a human has run it on the named device and observed the remote audio.

For each run record:
- Date/time:
- Device model:
- OS version:
- App build/version:
- Network:
- Audio route (built-in / wired / Bluetooth):
- Test case:
- Expected:
- Observed by remote caller:
- Latency estimate:
- Dropouts / echo / clipping:
- Pass / fail / blocked:
- Notes:

## Required tests
1. Install native app from cloud build.
2. Microphone permission granted and denied.
3. Audio upload: MP3, WAV, M4A, AAC; reject MP4/MOV.
4. Local effects: natural / deep / high / robot; verify remote/local signal distinction.
5. In-app WebRTC call between two physical devices; receiver confirms processed-only voice.
6. Mute and unmute; receiver confirms silence/resume.
7. Bluetooth connect/disconnect during call.
8. Incoming phone-call interruption and app resume.
9. Background/lock behavior.
10. iOS Add Audio in Calls experiment, if enabled; document whether natural mic remains audible. This is not a voice-replacement acceptance test.
11. WhatsApp / Instagram / Messenger attempt only to record platform behavior; do not bypass OS restrictions.
