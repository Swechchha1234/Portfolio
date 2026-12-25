"use client";

import { useEffect, useState } from "react";

export type CharacterState =
  | "idle"
  | "waving"
  | "walking"
  | "standing"
  | "pointing"
  | "presenting"
  | "sitting"
  | "eating"
  | "working"
  | "certificate"
  | "goodbye";

interface CharacterProps {
  state: CharacterState;
  facing?: "left" | "right";
  size?: "sm" | "md" | "lg" | "hero";
  showLabel?: boolean;
  className?: string;
}

const STATE_LABELS: Record<CharacterState, string> = {
  idle: "Ready to explore",
  waving: "Hi, I'm Swechchha!",
  walking: "Walking with you",
  standing: "Meet Swechchha",
  pointing: "Skills & Stack",
  presenting: "Full-Stack Craft",
  sitting: "Taking a breather",
  eating: "Snack break while reading",
  working: "Shipping products",
  certificate: "Academic milestone",
  goodbye: "Let's build together!",
};

const SIZE_CLASSES: Record<NonNullable<CharacterProps["size"]>, string> = {
  sm: "w-[140px] h-[190px]",
  md: "w-[180px] h-[245px]",
  lg: "w-[220px] h-[295px]",
  hero: "w-[270px] h-[360px] sm:w-[320px] sm:h-[420px] lg:w-[350px] lg:h-[455px]",
};

export function Character({
  state,
  facing = "right",
  size = "md",
  showLabel = true,
  className = "",
}: CharacterProps) {
  const [tabHidden, setTabHidden] = useState(false);

  useEffect(() => {
    const onVisibility = () => setTabHidden(document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  const isSeated = state === "sitting" || state === "eating" || state === "working";
  const isWalking = state === "walking";
  const isWaving = state === "waving" || state === "goodbye";
  const isPointing = state === "pointing";
  const isPresenting = state === "presenting";
  const isEating = state === "eating";
  const isWorking = state === "working";
  const isCertificate = state === "certificate";

  // Flip inner character nicely when facing left
  const flipTransform = facing === "left" ? "scale(-1, 1) translate(-220, 0)" : undefined;

  return (
    <div
      className={`relative inline-flex flex-col items-center select-none ${
        tabHidden ? "char-pause" : ""
      } ${className}`}
      role="img"
      aria-label={`Futuristic female android companion currently ${STATE_LABELS[state].toLowerCase()}`}
    >
      {/* Subtle warm radial aura matching terracotta/peach design system */}
      <div
        className="pointer-events-none absolute inset-x-6 bottom-6 top-8 rounded-full opacity-55 blur-2xl transition-colors duration-500"
        style={{
          background:
            state === "eating"
              ? "radial-gradient(circle, rgba(212,149,95,0.45) 0%, rgba(242,197,174,0.22) 55%, transparent 75%)"
              : state === "working"
                ? "radial-gradient(circle, rgba(183,101,77,0.38) 0%, rgba(212,149,95,0.2) 55%, transparent 75%)"
                : "radial-gradient(circle, rgba(242,197,174,0.58) 0%, rgba(183,101,77,0.18) 55%, transparent 78%)",
        }}
      />

      <svg
        viewBox="0 0 220 300"
        className={`relative z-10 overflow-visible drop-shadow-[0_18px_32px_rgba(52,43,41,0.14)] ${SIZE_CLASSES[size]}`}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="suitGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FFF8EF" />
            <stop offset="55%" stopColor="#F4E2D3" />
            <stop offset="100%" stopColor="#E4C1AD" />
          </linearGradient>
          <linearGradient id="armorDark" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#463835" />
            <stop offset="100%" stopColor="#2B2220" />
          </linearGradient>
          <linearGradient id="hairGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#3B2D2A" />
            <stop offset="60%" stopColor="#251C1A" />
            <stop offset="100%" stopColor="#1B1413" />
          </linearGradient>
          <linearGradient id="skinGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FADBC9" />
            <stop offset="100%" stopColor="#EAB89E" />
          </linearGradient>
          <linearGradient id="glowTerra" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#F2A97B" />
            <stop offset="50%" stopColor="#B7654D" />
            <stop offset="100%" stopColor="#D4955F" />
          </linearGradient>
          <linearGradient id="screenGlow" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#F7CCA8" />
            <stop offset="100%" stopColor="#DFA58D" />
          </linearGradient>
        </defs>

        {/* Ground shadow */}
        <ellipse
          cx="110"
          cy="274"
          rx={isSeated ? 52 : isWalking ? 44 : 42}
          ry="9"
          fill="#342B29"
          fillOpacity="0.12"
        />

        <g transform={flipTransform}>
          {/* Minimalist studio stool when seated */}
          {isSeated && (
            <g className="transition-opacity duration-500">
              <ellipse cx="104" cy="212" rx="34" ry="8" fill="#DFA58D" stroke="#B7654D" strokeWidth="1.5" />
              <rect x="74" y="212" width="60" height="8" rx="4" fill="#B7654D" />
              <path d="M84 220 L74 268" stroke="#342B29" strokeWidth="4" strokeLinecap="round" />
              <path d="M124 220 L134 268" stroke="#342B29" strokeWidth="4" strokeLinecap="round" />
              <path d="M104 220 L104 264" stroke="#594B47" strokeWidth="3.2" strokeLinecap="round" />
              <path d="M78 248 H130" stroke="#B7654D" strokeWidth="2.5" strokeLinecap="round" />
            </g>
          )}

          {/* Holographic presentation ring behind character */}
          {(isPresenting || isPointing || state === "waving") && (
            <g className="char-present-halo">
              <circle
                cx="110"
                cy="118"
                r="74"
                stroke="#B7654D"
                strokeOpacity="0.22"
                strokeWidth="1.2"
                strokeDasharray="6 6"
              />
              <circle
                cx="110"
                cy="118"
                r="58"
                stroke="#D4955F"
                strokeOpacity="0.25"
                strokeWidth="1"
              />
            </g>
          )}

          {/* Main animated body root */}
          <g
            className={
              isWalking
                ? "char-walk-bob"
                : !isSeated
                  ? "char-float"
                  : ""
            }
            transform={isSeated ? "translate(0, 18)" : undefined}
          >
            {/* Flowing Back Hair */}
            <g className="char-hair-sway">
              <path
                d="M78 58 C60 80, 56 125, 64 166 C70 156, 75 144, 80 130 C81 110, 82 88, 86 72 Z"
                fill="url(#hairGrad)"
              />
              <path
                d="M142 58 C160 82, 166 124, 158 168 C151 156, 145 144, 140 128 C139 108, 138 86, 134 72 Z"
                fill="url(#hairGrad)"
              />
              {/* Soft peach technological rim highlight in hair */}
              <path
                d="M74 86 C68 110, 68 134, 72 152"
                stroke="#DFA58D"
                strokeOpacity="0.45"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
              <path
                d="M146 86 C153 112, 153 136, 149 152"
                stroke="#B7654D"
                strokeOpacity="0.5"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </g>

            {/* LEGS */}
            {isSeated ? (
              <g>
                {/* Seated thighs going forward */}
                <path
                  d="M90 184 L124 192 C132 194, 135 204, 132 212 L94 206 C86 204, 84 192, 90 184 Z"
                  fill="url(#armorDark)"
                />
                {/* Shins down */}
                <rect x="112" y="200" width="16" height="44" rx="8" fill="url(#armorDark)" />
                <rect x="128" y="200" width="16" height="42" rx="8" fill="#342B29" />
                {/* Glowing knee nodes */}
                <circle cx="122" cy="204" r="3" fill="#F2A97B" className="char-circuit" />
                <circle cx="136" cy="204" r="3" fill="#D4955F" className="char-circuit" />
                {/* Boots */}
                <path d="M110 242 H132 C138 242 140 250 134 252 H110 Z" fill="#B7654D" />
                <path d="M126 240 H148 C154 240 156 248 150 250 H126 Z" fill="#9A4F39" />
              </g>
            ) : (
              <g>
                {/* Left leg */}
                <g className={isWalking ? "char-walk-leg-a" : ""}>
                  <rect x="91" y="182" width="18" height="68" rx="9" fill="url(#armorDark)" />
                  <path d="M100 198 V238" stroke="#DFA58D" strokeWidth="1.5" strokeLinecap="round" className="char-circuit" />
                  {/* Knee joint */}
                  <rect x="90" y="210" width="20" height="7" rx="3.5" fill="#B7654D" />
                  {/* Boot */}
                  <path d="M89 246 H112 C118 246 121 255 113 257 H89 Z" fill="#FFF8EF" stroke="#B7654D" strokeWidth="1.6" />
                  <path d="M90 253 H117" stroke="#B7654D" strokeWidth="2.4" strokeLinecap="round" />
                </g>

                {/* Right leg */}
                <g className={isWalking ? "char-walk-leg-b" : ""}>
                  <rect x="113" y="182" width="18" height="68" rx="9" fill="url(#armorDark)" />
                  <path d="M122 198 V238" stroke="#F2A97B" strokeWidth="1.5" strokeLinecap="round" className="char-circuit" />
                  <rect x="112" y="210" width="20" height="7" rx="3.5" fill="#B7654D" />
                  <path d="M111 246 H134 C140 246 143 255 135 257 H111 Z" fill="#FFF8EF" stroke="#B7654D" strokeWidth="1.6" />
                  <path d="M112 253 H139" stroke="#B7654D" strokeWidth="2.4" strokeLinecap="round" />
                </g>
              </g>
            )}

            {/* LEFT ARM (behind/side) */}
            <g
              className={isWalking ? "char-walk-arm-a" : ""}
              transform={
                isPresenting
                  ? "rotate(-28, 84, 128)"
                  : isCertificate
                    ? "rotate(-20, 84, 128)"
                    : isWorking
                      ? "rotate(-32, 84, 128)"
                      : undefined
              }
            >
              <rect x="73" y="122" width="14" height="36" rx="7" fill="url(#suitGrad)" stroke="#342B29" strokeWidth="1.1" />
              <circle cx="80" cy="126" r="6" fill="url(#armorDark)" />
              <circle cx="80" cy="126" r="2.2" fill="#F2A97B" className="char-circuit" />
              <g className={isWorking ? "char-type-l" : ""}>
                <rect x="73" y="152" width="13" height="28" rx="6.5" fill="url(#armorDark)" />
                <circle cx="79.5" cy="182" r="5.5" fill="url(#skinGrad)" />
              </g>
            </g>

            {/* TORSO / FUTURISTIC EDITORIAL JACKET */}
            <g>
              {/* Waist cyber-core belt */}
              <path
                d="M84 166 L136 166 L140 190 C124 196, 96 196, 80 190 Z"
                fill="url(#armorDark)"
              />
              {/* Main fitted futuristic cream-and-peach jacket */}
              <path
                d="M82 118 C88 110, 132 110, 138 118 L142 162 C126 170, 94 170, 78 162 Z"
                fill="url(#suitGrad)"
                stroke="#342B29"
                strokeWidth="1.2"
              />
              {/* Diagonal terracotta editorial lapel */}
              <path
                d="M95 113 L110 144 L125 113"
                fill="none"
                stroke="#B7654D"
                strokeWidth="3.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {/* Inner charcoal core plate */}
              <path d="M98 115 L110 140 L122 115 Z" fill="#342B29" />
              {/* Glowing terracotta-amber chest core emblem */}
              <polygon
                points="110,121 116,129 110,137 104,129"
                fill="url(#glowTerra)"
                className="char-circuit"
              />
              {/* Fine glowing circuit lines */}
              <path
                d="M88 134 H96 L101 146 V164"
                stroke="#B7654D"
                strokeWidth="1.4"
                strokeLinecap="round"
                className="char-circuit"
              />
              <path
                d="M132 134 H124 L119 146 V164"
                stroke="#D4955F"
                strokeWidth="1.4"
                strokeLinecap="round"
                className="char-circuit"
              />
              {/* Waist glowing clasp */}
              <rect x="102" y="164" width="16" height="6" rx="3" fill="#B7654D" />
              <circle cx="110" cy="167" r="1.8" fill="#FFF8EF" className="char-circuit" />
            </g>

            {/* NECK & COLLAR */}
            <g>
              <rect x="102" y="96" width="16" height="19" rx="5" fill="url(#skinGrad)" />
              <path
                d="M96 112 C102 117, 118 117, 124 112"
                stroke="#B7654D"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
              <circle cx="110" cy="107" r="2" fill="#D4955F" className="char-circuit" />
            </g>

            {/* HEAD & FACE */}
            <g>
              {/* Soft sculpted face */}
              <path
                d="M83 68 C83 45, 137 45, 137 68 C137 89, 126 101, 110 101 C94 101, 83 89, 83 68 Z"
                fill="url(#skinGrad)"
                stroke="#C9947A"
                strokeWidth="0.9"
              />

              {/* Subtle warm blush */}
              <ellipse cx="93" cy="80" rx="5.5" ry="2.8" fill="#DFA58D" fillOpacity="0.45" />
              <ellipse cx="127" cy="80" rx="5.5" ry="2.8" fill="#DFA58D" fillOpacity="0.45" />

              {/* Futuristic amber-terracotta cheek micro-circuit */}
              <path
                d="M85 77 L90 77 L92 79"
                stroke="#B7654D"
                strokeWidth="0.9"
                strokeOpacity="0.65"
                strokeLinecap="round"
              />
              <path
                d="M135 77 L130 77 L128 79"
                stroke="#B7654D"
                strokeWidth="0.9"
                strokeOpacity="0.65"
                strokeLinecap="round"
              />

              {/* Eyebrows */}
              <path
                d="M91 65 Q97 62 103 65"
                stroke="#2E2320"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <path
                d="M117 65 Q123 62 129 65"
                stroke="#2E2320"
                strokeWidth="2"
                strokeLinecap="round"
              />

              {/* Expressive glowing terracotta-amber android eyes */}
              <g className="char-eye-lid">
                <ellipse cx="97" cy="72" rx="5.2" ry="5.5" fill="#FFF8EF" />
                <circle cx="98" cy="72.5" r="3.6" fill="#B7654D" />
                <circle cx="98" cy="72.5" r="1.8" fill="#2A1F1D" />
                <circle cx="99.6" cy="70.8" r="1.2" fill="#FFF8EF" />

                <ellipse cx="123" cy="72" rx="5.2" ry="5.5" fill="#FFF8EF" />
                <circle cx="124" cy="72.5" r="3.6" fill="#B7654D" />
                <circle cx="124" cy="72.5" r="1.8" fill="#2A1F1D" />
                <circle cx="125.6" cy="70.8" r="1.2" fill="#FFF8EF" />
              </g>

              {/* Soft nose */}
              <path
                d="M110 74 L108.5 80.5 L111.5 81"
                stroke="#C38A6E"
                strokeWidth="1.2"
                strokeLinecap="round"
                fill="none"
              />

              {/* Expressive mouth */}
              {isEating ? (
                <ellipse
                  cx="110"
                  cy="88"
                  rx="4.2"
                  ry="2.6"
                  fill="#B7654D"
                  className="char-chew"
                />
              ) : (
                <path
                  d={
                    isWaving || state === "certificate"
                      ? "M102 86 Q110 93.5 118 86"
                      : isWorking
                        ? "M104 87.5 Q110 89.5 116 87.5"
                        : "M103 86.5 Q110 91.5 117 86.5"
                  }
                  stroke="#9A4F39"
                  strokeWidth="2"
                  strokeLinecap="round"
                  fill="none"
                />
              )}

              {/* Front flowing sculpted bangs & side locks */}
              <path
                d="M80 68 C78 44, 96 34, 112 34 C129 34, 142 46, 140 69 C134 55, 126 50, 116 49 C104 49, 98 56, 90 61 C85 64, 82 66, 80 68 Z"
                fill="url(#hairGrad)"
              />
              <path
                d="M81 62 C78 80, 77 95, 82 108 C84 96, 86 84, 87 72 Z"
                fill="url(#hairGrad)"
              />
              <path
                d="M139 62 C142 80, 143 96, 138 109 C135 96, 134 84, 133 72 Z"
                fill="url(#hairGrad)"
              />

              {/* Subtle cyber headband & glowing temple earpiece */}
              <path
                d="M84 52 C98 42, 122 42, 136 52"
                stroke="#B7654D"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <circle cx="139" cy="74" r="5" fill="#342B29" stroke="#DFA58D" strokeWidth="1.2" />
              <circle cx="139" cy="74" r="2.2" fill="#F2A97B" className="char-circuit" />
              <circle cx="81" cy="74" r="4.5" fill="#342B29" stroke="#DFA58D" strokeWidth="1.1" />
              <circle cx="81" cy="74" r="1.8" fill="#D4955F" className="char-circuit" />
            </g>

            {/* Optional subtle graduation mortarboard during Education */}
            {isCertificate && (
              <g transform="translate(0, -14)">
                <polygon points="110,28 144,40 110,50 76,40" fill="#342B29" stroke="#B7654D" strokeWidth="1.4" />
                <path d="M94 45 V54 C104 59, 116 59, 126 54 V45" fill="#2A211F" />
                <path d="M138 42 V58" stroke="#D4955F" strokeWidth="2" strokeLinecap="round" />
                <circle cx="138" cy="60" r="3" fill="#B7654D" />
              </g>
            )}

            {/* RIGHT ARM — Context-aware pose & animation */}
            {isWaving ? (
              <g>
                <path
                  d="M137 126 L154 118"
                  stroke="url(#suitGrad)"
                  strokeWidth="13"
                  strokeLinecap="round"
                />
                <circle cx="137" cy="126" r="6" fill="url(#armorDark)" />
                <circle cx="137" cy="126" r="2.2" fill="#F2A97B" className="char-circuit" />
                <g className="char-wave-forearm">
                  <path
                    d="M153 118 L166 86"
                    stroke="url(#armorDark)"
                    strokeWidth="11"
                    strokeLinecap="round"
                  />
                  <circle cx="168" cy="80" r="7.5" fill="url(#skinGrad)" />
                  {/* Greeting sparkle */}
                  <path
                    d="M181 66 L183 71 L188 73 L183 75 L181 80 L179 75 L174 73 L179 71 Z"
                    fill="#D4955F"
                    className="char-circuit"
                  />
                </g>
              </g>
            ) : isPointing ? (
              <g>
                <circle cx="137" cy="126" r="6" fill="url(#armorDark)" />
                <path
                  d="M137 126 L168 118"
                  stroke="url(#suitGrad)"
                  strokeWidth="12"
                  strokeLinecap="round"
                />
                <path
                  d="M168 118 L194 108"
                  stroke="url(#armorDark)"
                  strokeWidth="10"
                  strokeLinecap="round"
                />
                <circle cx="197" cy="107" r="6" fill="url(#skinGrad)" />
                <path d="M201 105 L212 100" stroke="#F2A97B" strokeWidth="3.5" strokeLinecap="round" />
                <circle cx="215" cy="99" r="3" fill="#B7654D" className="char-circuit" />
              </g>
            ) : isPresenting ? (
              <g>
                <circle cx="137" cy="126" r="6" fill="url(#armorDark)" />
                <path
                  d="M137 126 L164 134 L182 114"
                  stroke="url(#armorDark)"
                  strokeWidth="11"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx="185" cy="111" r="6.5" fill="url(#skinGrad)" />
                {/* Subtle floating UI card hologram */}
                <g className="char-present-halo">
                  <rect x="168" y="68" width="38" height="28" rx="6" fill="#FFF8EF" fillOpacity="0.92" stroke="#B7654D" strokeWidth="1.5" />
                  <path d="M175 78 H198 M175 85 H191" stroke="#B7654D" strokeWidth="2" strokeLinecap="round" />
                </g>
              </g>
            ) : isEating ? (
              <g className="char-eat-arm">
                <circle cx="137" cy="126" r="6" fill="url(#armorDark)" />
                <path
                  d="M137 126 L154 140 L124 96"
                  stroke="url(#armorDark)"
                  strokeWidth="10.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx="122" cy="94" r="6" fill="url(#skinGrad)" />
                {/* Cute warm macaron / biscuit snack */}
                <ellipse cx="117" cy="92" rx="7" ry="4.5" fill="#D4955F" stroke="#9A4F39" strokeWidth="1" />
                <rect x="111" y="91" width="12" height="2.2" rx="1" fill="#FFF8EF" />
                {/* Tiny joy sparkle */}
                <circle cx="156" cy="76" r="2.2" fill="#D4955F" className="char-circuit" />
                <circle cx="163" cy="84" r="1.5" fill="#B7654D" className="char-circuit" />
              </g>
            ) : isWorking ? (
              <g>
                <circle cx="137" cy="126" r="6" fill="url(#armorDark)" />
                <g className="char-type-r">
                  <path
                    d="M137 126 L154 156 L138 178"
                    stroke="url(#armorDark)"
                    strokeWidth="10"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <circle cx="136" cy="179" r="5.5" fill="url(#skinGrad)" />
                </g>
                {/* Sleek glowing laptop perched neatly on lap */}
                <g transform="translate(86, 168)">
                  {/* Screen */}
                  <polygon points="10,0 64,2 72,30 16,28" fill="#342B29" stroke="#B7654D" strokeWidth="1.2" />
                  <polygon points="14,4 60,6 66,26 19,24" fill="url(#screenGlow)" fillOpacity="0.88" />
                  <path d="M22 11 H48 M23 16 H54 M24 21 H42" stroke="#9A4F39" strokeWidth="1.6" strokeLinecap="round" />
                  {/* Keyboard base */}
                  <polygon points="16,28 72,30 82,36 24,35" fill="#4E403D" />
                </g>
              </g>
            ) : isCertificate ? (
              <g>
                <circle cx="137" cy="126" r="6" fill="url(#armorDark)" />
                <path
                  d="M137 126 L152 146 L136 164"
                  stroke="url(#armorDark)"
                  strokeWidth="10.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {/* Cream certificate scroll with terracotta ribbon */}
                <g transform="rotate(-12, 128, 166)">
                  <rect x="86" y="154" width="62" height="16" rx="8" fill="#FFF8EF" stroke="#B7654D" strokeWidth="1.5" />
                  <rect x="113" y="153" width="8" height="18" rx="2" fill="#B7654D" />
                  <circle cx="117" cy="162" r="3" fill="#D4955F" />
                </g>
                <circle cx="137" cy="164" r="5.5" fill="url(#skinGrad)" />
                <circle cx="84" cy="166" r="5.5" fill="url(#skinGrad)" />
              </g>
            ) : (
              <g className={isWalking ? "char-walk-arm-b" : ""}>
                <rect x="133" y="122" width="14" height="36" rx="7" fill="url(#suitGrad)" stroke="#342B29" strokeWidth="1.1" />
                <circle cx="140" cy="126" r="6" fill="url(#armorDark)" />
                <circle cx="140" cy="126" r="2.2" fill="#F2A97B" className="char-circuit" />
                <rect x="134" y="152" width="13" height="28" rx="6.5" fill="url(#armorDark)" />
                <circle cx="140.5" cy="182" r="5.5" fill="url(#skinGrad)" />
              </g>
            )}
          </g>
        </g>
      </svg>

      {showLabel && (
        <div className="relative z-20 -mt-2 inline-flex items-center gap-2 rounded-full border border-charcoal/12 bg-cream/90 px-3.5 py-1.5 shadow-sm backdrop-blur">
          <span
            className={`h-2 w-2 rounded-full transition-colors duration-300 ${
              state === "eating"
                ? "bg-amber"
                : state === "working"
                  ? "bg-terracotta"
                  : "bg-terracotta animate-pulse"
            }`}
          />
          <span className="font-mono text-[11px] font-medium tracking-wide text-charcoal-soft">
            {STATE_LABELS[state]}
          </span>
        </div>
      )}
    </div>
  );
}
