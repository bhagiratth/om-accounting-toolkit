# Remotion + Rhubarb lip-sync demo

Cartoon avatar whose mouth is driven by Rhubarb Lip Sync mouth cues.

    script.txt -> espeak-ng -> public/voice.wav -> Rhubarb -> public/lipsync.json -> Remotion -> out/demo.mp4

Setup: `./setup-rhubarb.sh && npm install` (also needs `espeak-ng`, or supply your own `public/voice.wav`).

- `npm run audio` / `npm run lipsync` regenerate audio and mouth cues
- `npm run studio` preview
- `CHROME_PATH=/opt/pw-browsers/chromium npm run render` render to `out/demo.mp4`

Hindi audio uses Rhubarb's `-r phonetic` mode; drop it for English audio.
