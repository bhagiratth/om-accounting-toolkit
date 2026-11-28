import React from "react";

// Rhubarb mouth shapes: A B C D E F G H X (X = rest/closed)
export type Viseme = "A" | "B" | "C" | "D" | "E" | "F" | "G" | "H" | "X";

const LIP = "#8a3b2e";
const INNER = "#4a1a16";
const TEETH = "#fff";
const TONGUE = "#d9726a";

const Mouth: React.FC<{ v: Viseme }> = ({ v }) => {
  switch (v) {
    case "A": // P B M - lips pressed
      return <path d="M176 266 Q200 262 224 266 Q200 270 176 266Z" fill={LIP} stroke={INNER} strokeWidth="2.5" />;
    case "B": // K S T - slightly open, teeth
      return (
        <g>
          <path d="M172 262 Q200 258 228 262 Q222 276 200 277 Q178 276 172 262Z" fill={INNER} />
          <path d="M176 262 Q200 259 224 262 L222 268 Q200 266 178 268Z" fill={TEETH} />
        </g>
      );
    case "C": // EH AE - open
      return (
        <g>
          <path d="M170 262 Q200 254 230 262 Q226 288 200 290 Q174 288 170 262Z" fill={INNER} />
          <path d="M175 262 Q200 256 225 262 L223 269 Q200 265 177 269Z" fill={TEETH} />
          <ellipse cx="200" cy="283" rx="14" ry="5" fill={TONGUE} />
        </g>
      );
    case "D": // AA - wide open
      return (
        <g>
          <path d="M166 261 Q200 248 234 261 Q230 300 200 302 Q170 300 166 261Z" fill={INNER} />
          <path d="M172 261 Q200 251 228 261 L226 269 Q200 263 174 269Z" fill={TEETH} />
          <ellipse cx="200" cy="291" rx="17" ry="7" fill={TONGUE} />
        </g>
      );
    case "E": // AO ER - rounded mid
      return (
        <g>
          <ellipse cx="200" cy="271" rx="15" ry="13" fill={INNER} />
          <ellipse cx="200" cy="271" rx="15" ry="13" fill="none" stroke={LIP} strokeWidth="4" />
        </g>
      );
    case "F": // UW OW W - small round
      return (
        <g>
          <ellipse cx="200" cy="270" rx="8" ry="8" fill={INNER} />
          <ellipse cx="200" cy="270" rx="8" ry="8" fill="none" stroke={LIP} strokeWidth="4" />
        </g>
      );
    case "G": // F V - teeth on lip
      return (
        <g>
          <path d="M174 261 Q200 257 226 261 Q220 272 200 272 Q180 272 174 261Z" fill={INNER} />
          <path d="M178 261 Q200 258 222 261 L221 268 Q200 266 179 268Z" fill={TEETH} />
          <path d="M180 271 Q200 277 220 271" fill="none" stroke={LIP} strokeWidth="4" strokeLinecap="round" />
        </g>
      );
    case "H": // L - tongue up
      return (
        <g>
          <path d="M170 262 Q200 254 230 262 Q226 284 200 286 Q174 284 170 262Z" fill={INNER} />
          <path d="M175 262 Q200 256 225 262 L223 269 Q200 265 177 269Z" fill={TEETH} />
          <ellipse cx="200" cy="274" rx="11" ry="5" fill={TONGUE} />
        </g>
      );
    default: // X rest
      return <path d="M180 266 Q200 272 220 266" fill="none" stroke={LIP} strokeWidth="4" strokeLinecap="round" />;
  }
};

export const Avatar: React.FC<{ viseme: Viseme; blink: boolean; bob: number }> = ({ viseme, blink, bob }) => {
  const SKIN = "#c68a5e";
  const SKIN_D = "#a9704a";
  const HAIR = "#1f1b1a";
  return (
    <svg viewBox="0 0 400 520" width="100%" height="100%" style={{ overflow: "visible" }}>
      <g transform={`translate(0 ${bob})`}>
        {/* torso: black round-neck tee */}
        <path d="M20 520 Q30 372 130 338 L270 338 Q370 372 380 520Z" fill="#26232a" />
        <path d="M130 338 Q200 410 270 338" fill="none" stroke="#3b3740" strokeWidth="5" />
        {/* neck + chest */}
        <path d="M160 300 L160 346 Q200 396 240 346 L240 300Z" fill={SKIN} />
        <path d="M160 316 Q200 340 240 316 L240 300 L160 300Z" fill={SKIN_D} opacity=".55" />
        {/* braided necklace */}
        <path d="M150 330 Q200 400 250 330" fill="none" stroke="#111" strokeWidth="7" strokeLinecap="round" />
        <path d="M150 330 Q200 400 250 330" fill="none" stroke="#f1e8d6" strokeWidth="2.5" strokeDasharray="5 6" strokeLinecap="round" />
        <path d="M158 326 Q200 388 242 326" fill="none" stroke="#c9c9cf" strokeWidth="2" />
        {/* ears */}
        <ellipse cx="116" cy="200" rx="14" ry="22" fill={SKIN_D} />
        <ellipse cx="284" cy="200" rx="14" ry="22" fill={SKIN_D} />
        {/* head */}
        <path d="M118 150 Q118 60 200 58 Q282 60 282 150 L282 215 Q282 300 200 312 Q118 300 118 215Z" fill={SKIN} />
        {/* soft stubble shade on jaw */}
        <path d="M122 225 Q130 300 200 310 Q270 300 278 225 Q250 262 200 264 Q150 262 122 225Z" fill="#8f6a52" opacity=".35" />
        {/* hair: short, spiky, grey at temples */}
        <path d="M112 170 Q96 70 170 44 Q196 30 226 40 Q290 48 290 150 L284 176 Q282 110 250 96 Q206 78 160 98 Q128 112 118 176Z" fill={HAIR} />
        <path d="M150 62 L156 38 L174 56 L186 30 L204 52 L224 32 L232 56 L254 44 L252 70Z" fill={HAIR} />
        <path d="M112 176 Q108 150 116 128 L124 150 L122 190Z" fill="#6b6867" />
        <path d="M288 176 Q292 150 284 128 L276 150 L278 190Z" fill="#6b6867" />
        {/* eyebrows */}
        <path d="M138 148 Q160 134 186 146" fill="none" stroke={HAIR} strokeWidth="9" strokeLinecap="round" />
        <path d="M214 146 Q240 134 262 148" fill="none" stroke={HAIR} strokeWidth="9" strokeLinecap="round" />
        {/* eyes */}
        {blink ? (
          <>
            <path d="M146 176 Q164 182 182 176" fill="none" stroke={HAIR} strokeWidth="4" strokeLinecap="round" />
            <path d="M218 176 Q236 182 254 176" fill="none" stroke={HAIR} strokeWidth="4" strokeLinecap="round" />
          </>
        ) : (
          <>
            <ellipse cx="164" cy="174" rx="17" ry="10" fill="#fff" />
            <ellipse cx="236" cy="174" rx="17" ry="10" fill="#fff" />
            <circle cx="166" cy="174" r="8" fill="#3a2418" />
            <circle cx="238" cy="174" r="8" fill="#3a2418" />
            <circle cx="169" cy="171" r="2.5" fill="#fff" />
            <circle cx="241" cy="171" r="2.5" fill="#fff" />
            <path d="M146 168 Q164 160 182 168" fill="none" stroke={HAIR} strokeWidth="3.5" strokeLinecap="round" />
            <path d="M218 168 Q236 160 254 168" fill="none" stroke={HAIR} strokeWidth="3.5" strokeLinecap="round" />
          </>
        )}
        {/* nose */}
        <path d="M200 176 Q190 222 180 232 Q200 242 220 232 Q210 222 200 176Z" fill={SKIN_D} opacity=".6" />
        <circle cx="189" cy="234" r="3" fill="#6b432b" />
        <circle cx="211" cy="234" r="3" fill="#6b432b" />
        {/* mouth - lip synced */}
        <Mouth v={viseme} />
      </g>
    </svg>
  );
};
