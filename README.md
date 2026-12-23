# VoiceShift Safari PWA

A free browser-first prototype for iPhone Safari. It uses the Web Audio API to apply local filter and modulation effects to microphone audio. It does not upload audio or require paid API keys.

## Publish from iPhone Safari
1. Open GitHub in Safari and create a **new public repository** named `voiceshift-safari` (do not add a README or other starter files).
2. Open the empty repository, tap **Add file → Upload files**.
3. Upload all six files in this folder (`index.html`, `styles.css`, `app.js`, `manifest.json`, `sw.js`, `README.md`) and commit to `main`.
4. Open **Settings → Pages**, choose **Deploy from a branch**, select `main` and `/ (root)`, then Save.
5. Wait for the Pages deployment. Your app URL will be `https://YOUR-USERNAME.github.io/voiceshift-safari/`.
6. Open the URL in Safari, allow microphone access, then use Share → Add to Home Screen.

## Prototype limits
- Effects are browser-based EQ/filter and ring modulation. Deep/Bright are tonal colour presets, not true pitch shifting.
- This cannot inject processed audio into WhatsApp or other third-party calls.
- Use headphones; microphone monitoring through speakers can create feedback.
- Microphone access requires HTTPS and user permission.
- Test on the actual iPhone/Safari version. Browser audio can pause when the page is backgrounded or the phone locks.