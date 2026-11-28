import React from "react";
import { AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Avatar, Viseme } from "./Avatar";
import data from "../public/lipsync.json";

type Cue = { start: number; end: number; value: string };
const cues = data.mouthCues as Cue[];

const visemeAt = (t: number): Viseme => {
  const c = cues.find((q) => t >= q.start && t < q.end);
  return (c?.value ?? "X") as Viseme;
};

// Captions: edit freely. Shown evenly across the audio duration.
const CAPTIONS = [
  "Namaste! Main aapka automation assistant",
  "Gupta Sweets ke liye order leta hoon",
  "Google Sheet mein save karta hoon",
  "WhatsApp par grahak ko bata deta hoon",
];

const Chip: React.FC<{ label: string; icon: string; active: boolean; x: number; y: number }> = ({ label, icon, active, x, y }) => (
  <div style={{
    position: "absolute", left: x, top: y, width: 150, height: 150, borderRadius: 28,
    background: "#fff", boxShadow: active ? "0 0 0 5px #8c1c3d55, 0 10px 30px #0002" : "0 10px 30px #0001",
    display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
    transform: `scale(${active ? 1.08 : 1})`, transition: "none", fontFamily: "Inter, sans-serif",
  }}>
    <div style={{ fontSize: 56 }}>{icon}</div>
    <div style={{ fontSize: 20, fontWeight: 700, color: "#333", marginTop: 6 }}>{label}</div>
  </div>
);

export const Scene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const dur = data.metadata.duration;

  const viseme = visemeAt(t);
  const blink = frame % 96 > 90;
  const bob = Math.sin(frame / 14) * 3;

  const idx = Math.min(CAPTIONS.length - 1, Math.floor((t / dur) * CAPTIONS.length));
  const step = Math.min(3, Math.floor((t / dur) * 4)); // 0..3 highlights workflow
  const capOpacity = interpolate((t / dur * CAPTIONS.length) % 1, [0, 0.08, 0.92, 1], [0, 1, 1, 0.6], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ background: "linear-gradient(160deg,#d9d2f2 0%,#f1dbe6 55%,#dcecd9 100%)", fontFamily: "Inter, system-ui, sans-serif" }}>
      <Audio src={staticFile("voice.wav")} />

      <div style={{ position: "absolute", top: 90, width: "100%", textAlign: "center", fontSize: 42, fontWeight: 800, color: "#2b1f33", padding: "0 50px", boxSizing: "border-box", opacity: capOpacity }}>
        {CAPTIONS[idx]}
      </div>

      {/* simple workflow card */}
      <div style={{ position: "absolute", top: 250, left: 40, right: 40, height: 470, borderRadius: 36, background: "#ffffffcc", boxShadow: "0 20px 60px #0002" }}>
        <div style={{ position: "absolute", top: 22, left: 30, fontSize: 18, letterSpacing: 3, color: "#8a8a99" }}>WORKFLOW · LIVE</div>
        <svg width="640" height="470" style={{ position: "absolute", inset: 0 }}>
          <path d="M165 235 H260 M385 235 C430 235 440 130 480 120" stroke="#b9a7d9" strokeWidth="4" fill="none" />
          <path d="M385 235 C430 235 440 340 480 350" stroke="#b9a7d9" strokeWidth="4" fill="none" />
        </svg>
        <Chip label="QR Order" icon="📱" active={step === 0} x={20} y={160} />
        <Chip label="n8n + AI" icon="⚙️" active={step === 1} x={245} y={160} />
        <Chip label="Sheet" icon="📊" active={step === 2} x={460} y={45} />
        <Chip label="WhatsApp" icon="💬" active={step === 3} x={460} y={275} />
      </div>

      {/* avatar */}
      <div style={{ position: "absolute", bottom: 0, left: "50%", width: 400, height: 520, marginLeft: -200 }}>
        <Avatar viseme={viseme} blink={blink} bob={bob} />
      </div>
      <div style={{ position: "absolute", bottom: 14, right: 20, fontSize: 14, color: "#555", opacity: 0.6 }}>mouth shape: {viseme}</div>
    </AbsoluteFill>
  );
};
