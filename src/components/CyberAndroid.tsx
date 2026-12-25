"use client";

import { useEffect, useState } from "react";

export type AndroidState =
  | "waving"
  | "walking"
  | "standing"
  | "pointing"
  | "sitting"
  | "coffee"
  | "working"
  | "certificate"
  | "goodbye";

interface CyberAndroidProps {
  state: AndroidState;
  facing?: "left" | "right";
  size?: "rail" | "hero";
  showHud?: boolean;
  className?: string;
}

const HUD_STATUS: Record<AndroidState, { code: string; label: string }> = {
  waving: { code: "00", label: "ONLINE // INTRO" },
  walking: { code: "->", label: "NAVIGATING" },
  standing: { code: "01", label: "PROFILE" },
  pointing: { code: "02", label: "TECH STACK" },
  sitting: { code: "03", label: "CAREER LOG" },
  coffee: { code: "03", label: "IDLE // BREAK" },
  working: { code: "04", label: "BUILDING" },
  certificate: { code: "05", label: "CREDENTIAL" },
  goodbye: { code: "07", label: "CONNECT" },
};

const SIZE_MAP: Record<NonNullable<CyberAndroidProps["size"]>, string> = {
  hero: "w-[290px] h-[440px] sm:w-[350px] sm:h-[520px] lg:w-[380px] lg:h-[560px]",
  rail: "w-[175px] h-[270px] xl:w-[195px] xl:h-[300px]",
};

/**
 * Sleek, adult, sci-fi editorial cybernetic android inspired by the user's
 * obsidian & glowing ember-terracotta reference aesthetic.
 * Articulated multi-layer vector character with real GPU-friendly motion across 9 poses.
 */
export function CyberAndroid({
  state,
  facing = "right",
  size = "hero",
  showHud = true,
  className = "",
}: CyberAndroidProps) {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const onVis = () => setHidden(document.hidden);
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  const isSeated = state === "sitting" || state === "coffee" || state === "working";
  const isWalking = state === "walking";
  const isWaving = state === "waving" || state === "goodbye";
  const isPointing = state === "pointing";
  const isCoffee = state === "coffee";
  const isWorking = state === "working";
  const isCert = state === "certificate";

  const status = HUD_STATUS[state];
  const mirror = facing === "left" ? "translate(260, 0) scale(-1, 1)" : undefined;

  return (
    <div
      role="img"
      aria-label={`Animated futuristic cybernetic android currently in ${status.label.toLowerCase()} state`}
      className={`relative inline-flex flex-col items-center select-none ${
        hidden ? "hud-paused" : ""
      } ${className}`}
    >
      {/* Atmospheric ember backlighting matching the dark sci-fi palette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-4 bottom-8 top-10 rounded-full bg-[radial-gradient(ellipse_at_50%_42%,rgba(226,91,56,0.28),rgba(183,92,67,0.1)_48%,transparent_72%)] blur-3xl anim-ember-pulse"
      />

      <svg
        viewBox="0 0 260 400"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`relative z-10 overflow-visible drop-shadow-[0_24px_45px_rgba(0,0,0,0.75)] ${SIZE_MAP[size]}`}
      >
        <defs>
          {/* Glow filter for optic circuitry */}
          <filter id="emberGlow" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="2.6" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {/* Soft sculpted porcelain-cool skin tone with warm rim */}
          <linearGradient id="cyberSkin" x1="0.15" y1="0" x2="0.85" y2="1">
            <stop offset="0%" stopColor="#E6D2C6" />
            <stop offset="52%" stopColor="#CFAFA0" />
            <stop offset="100%" stopColor="#9A7B70" />
          </linearGradient>

          {/* Dark obsidian carbon armor */}
          <linearGradient id="carbonArmor" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#2A2222" />
            <stop offset="48%" stopColor="#171313" />
            <stop offset="100%" stopColor="#0C0A0A" />
          </linearGradient>

          {/* Metallic gunmetal plate sheen */}
          <linearGradient id="gunmetal" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#463837" />
            <stop offset="55%" stopColor="#221C1B" />
            <stop offset="100%" stopColor="#110E0E" />
          </linearGradient>

          {/* Layered deep espresso-obsidian hair */}
          <linearGradient id="hairObsidian" x1="0.2" y1="0" x2="0.8" y2="1">
            <stop offset="0%" stopColor="#322625" />
            <stop offset="45%" stopColor="#1A1414" />
            <stop offset="100%" stopColor="#0B0909" />
          </linearGradient>

          {/* Glowing ember hair strand accent */}
          <linearGradient id="emberLine" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FF9B66" />
            <stop offset="45%" stopColor="#E25B38" />
            <stop offset="100%" stopColor="#9B361F" />
          </linearGradient>

          {/* Sleek hologram display gradient */}
          <linearGradient id="holoPane" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="rgba(226,91,56,0.34)" />
            <stop offset="100%" stopColor="rgba(24,18,17,0.78)" />
          </linearGradient>
        </defs>

        {/* Ground contact glow */}
        <ellipse
          cx="130"
          cy="374"
          rx={isSeated ? 58 : 48}
          ry="8"
          fill="#000000"
          fillOpacity="0.6"
        />
        <ellipse
          cx="130"
          cy="374"
          rx={isSeated ? 42 : 34}
          ry="3.5"
          fill="#E25B38"
          fillOpacity="0.22"
          className="anim-ember-pulse"
        />

        {/* Delicate floating optic rings behind shoulder/head */}
        <g className="anim-orbit" style={{ transformOrigin: "130px 104px" }}>
          <circle
            cx="130"
            cy="104"
            r="68"
            stroke="#E25B38"
            strokeOpacity="0.22"
            strokeWidth="0.9"
            strokeDasharray="18 14 4 14"
          />
        </g>
        <circle
          cx="130"
          cy="104"
          r="54"
          stroke="#F7F1EA"
          strokeOpacity="0.09"
          strokeWidth="0.8"
        />

        <g transform={mirror}>
          {/* Minimalist obsidian floating bench when seated */}
          {isSeated && (
            <g>
              <path
                d="M78 262 H166 L174 274 H70 Z"
                fill="url(#gunmetal)"
                stroke="#E25B38"
                strokeOpacity="0.45"
                strokeWidth="1"
              />
              <path
                d="M84 268 H160"
                stroke="#FF7A45"
                strokeWidth="1.2"
                filter="url(#emberGlow)"
                className="anim-ember-pulse"
              />
              <path d="M90 274 L84 368" stroke="#1F1919" strokeWidth="4" />
              <path d="M154 274 L160 368" stroke="#1F1919" strokeWidth="4" />
            </g>
          )}

          {/* Root motion group */}
          <g
            className={
              isWalking
                ? "droid-walk-bob"
                : !isSeated
                  ? "droid-breathe"
                  : ""
            }
            transform={isSeated ? "translate(0, 14)" : undefined}
          >
            {/* === BACK LAYERED FLOWING HAIR === */}
            <g className="droid-hair-back" style={{ transformOrigin: "130px 66px" }}>
              <path
                d="M104 54 C76 74, 62 118, 68 176 C74 164, 80 146, 84 128 C82 156, 80 176, 88 198 C92 178, 96 154, 100 132 L106 72 Z"
                fill="url(#hairObsidian)"
              />
              <path
                d="M156 54 C182 78, 198 122, 188 184 C181 168, 176 148, 172 132 C174 156, 172 176, 162 200 C158 178, 155 152, 152 130 L148 72 Z"
                fill="url(#hairObsidian)"
              />
              {/* Razor-thin glowing fiber-optic strands woven through dark hair */}
              <path
                d="M98 62 C78 88, 70 124, 75 162"
                stroke="url(#emberLine)"
                strokeWidth="1.2"
                strokeLinecap="round"
                filter="url(#emberGlow)"
                className="anim-ember-pulse"
              />
              <path
                d="M160 66 C178 96, 184 134, 178 168"
                stroke="url(#emberLine)"
                strokeWidth="1.1"
                strokeLinecap="round"
                filter="url(#emberGlow)"
                className="anim-ember-pulse"
              />
            </g>

            {/* === LEGS (Sculpted adult proportions) === */}
            {isSeated ? (
              <g>
                {/* Seated thigh plates */}
                <path
                  d="M106 238 L152 248 C164 251, 168 261, 164 270 L108 262 C100 260, 99 246, 106 238 Z"
                  fill="url(#carbonArmor)"
                  stroke="#3A2E2D"
                  strokeWidth="0.9"
                />
                {/* Shins vertical */}
                <path
                  d="M138 258 L154 258 L149 348 L135 348 Z"
                  fill="url(#gunmetal)"
                />
                <path
                  d="M156 258 L172 258 L167 348 L153 348 Z"
                  fill="url(#carbonArmor)"
                />
                {/* Glowing knee joint rings */}
                <ellipse cx="147" cy="260" rx="5" ry="4" fill="#171313" stroke="#FF7A45" strokeWidth="1.2" filter="url(#emberGlow)" />
                <ellipse cx="164" cy="260" rx="5" ry="4" fill="#171313" stroke="#E25B38" strokeWidth="1.2" />
                {/* Shin ember strips */}
                <path d="M145 270 L142 338" stroke="#E25B38" strokeWidth="1" filter="url(#emberGlow)" />
                <path d="M163 270 L160 338" stroke="#FF7A45" strokeWidth="0.9" strokeOpacity="0.8" />
                {/* Sleek cyber boots */}
                <path d="M133 345 L154 345 L168 360 L132 360 Z" fill="url(#carbonArmor)" stroke="#E25B38" strokeWidth="0.8" />
                <path d="M151 345 L172 345 L186 360 L150 360 Z" fill="#120F0F" stroke="#E25B38" strokeOpacity="0.65" strokeWidth="0.8" />
              </g>
            ) : (
              <g>
                {/* Left Leg */}
                <g className={isWalking ? "droid-leg-a" : ""} style={{ transformOrigin: "118px 232px" }}>
                  <path
                    d="M107 232 L127 232 L124 300 L110 300 Z"
                    fill="url(#carbonArmor)"
                    stroke="#322827"
                    strokeWidth="0.8"
                  />
                  {/* Knee actuator */}
                  <path
                    d="M109 294 H125 L123 308 H111 Z"
                    fill="#1C1616"
                    stroke="#E25B38"
                    strokeWidth="0.9"
                  />
                  <circle cx="117" cy="301" r="2.2" fill="#FF7A45" filter="url(#emberGlow)" className="anim-ember-pulse" />
                  {/* Lower shin */}
                  <path
                    d="M110 306 L124 306 L121 356 L111 356 Z"
                    fill="url(#gunmetal)"
                  />
                  <path d="M117 312 L116 350" stroke="#E25B38" strokeWidth="1" filter="url(#emberGlow)" />
                  {/* Sculpted boot */}
                  <path
                    d="M109 354 H123 L131 369 H105 L108 358 Z"
                    fill="#120F0F"
                    stroke="#3A2D2C"
                    strokeWidth="0.9"
                  />
                  <path d="M106 368 H130" stroke="#E25B38" strokeWidth="1.4" filter="url(#emberGlow)" />
                </g>

                {/* Right Leg */}
                <g className={isWalking ? "droid-leg-b" : ""} style={{ transformOrigin: "142px 232px" }}>
                  <path
                    d="M133 232 L153 232 L150 300 L136 300 Z"
                    fill="url(#carbonArmor)"
                    stroke="#322827"
                    strokeWidth="0.8"
                  />
                  <path
                    d="M135 294 H151 L149 308 H137 Z"
                    fill="#1C1616"
                    stroke="#E25B38"
                    strokeWidth="0.9"
                  />
                  <circle cx="143" cy="301" r="2.2" fill="#E25B38" filter="url(#emberGlow)" className="anim-ember-pulse" />
                  <path
                    d="M136 306 L150 306 L147 356 L137 356 Z"
                    fill="url(#gunmetal)"
                  />
                  <path d="M143 312 L142 350" stroke="#FF7A45" strokeWidth="1" strokeOpacity="0.8" />
                  <path
                    d="M135 354 H149 L157 369 H131 L134 358 Z"
                    fill="#120F0F"
                    stroke="#3A2D2C"
                    strokeWidth="0.9"
                  />
                  <path d="M132 368 H156" stroke="#FF7A45" strokeWidth="1.4" filter="url(#emberGlow)" />
                </g>
              </g>
            )}

            {/* === LEFT ARM (Rear articulated cyber-arm) === */}
            <g
              className={isWalking ? "droid-arm-a" : ""}
              style={{ transformOrigin: "100px 146px" }}
              transform={
                isWorking
                  ? "rotate(-26, 100, 146)"
                  : isCert
                    ? "rotate(-16, 100, 146)"
                    : undefined
              }
            >
              {/* Shoulder pauldron */}
              <path
                d="M90 138 C98 130, 109 136, 108 148 L92 154 C88 150, 88 142, 90 138 Z"
                fill="url(#gunmetal)"
                stroke="#E25B38"
                strokeOpacity="0.55"
                strokeWidth="0.9"
              />
              {/* Upper arm */}
              <path
                d="M92 150 L104 150 L101 196 L91 196 Z"
                fill="url(#carbonArmor)"
              />
              <circle cx="96" cy="196" r="4" fill="#181313" stroke="#E25B38" strokeWidth="0.9" />
              {/* Forearm */}
              <g className={isWorking ? "droid-type-l" : ""}>
                <path
                  d="M91 199 L101 199 L99 238 L92 238 Z"
                  fill="url(#gunmetal)"
                />
                <path d="M96 204 L95 232" stroke="#E25B38" strokeWidth="0.9" filter="url(#emberGlow)" />
                {/* Sculpted slender hand */}
                <path d="M92 237 L100 237 L98 250 L93 248 Z" fill="url(#cyberSkin)" />
              </g>
            </g>

            {/* === TORSO (Sleek high-fashion cybernetic silhouette) === */}
            <g>
              {/* Hip/pelvis armor */}
              <path
                d="M106 204 H154 L158 238 C142 246, 118 246, 102 238 Z"
                fill="url(#carbonArmor)"
                stroke="#322827"
                strokeWidth="0.8"
              />
              {/* Tapered waist core */}
              <path
                d="M102 140 C112 132, 148 132, 158 140 L152 206 H108 Z"
                fill="url(#carbonArmor)"
                stroke="#3F3130"
                strokeWidth="0.9"
              />
              {/* Sculpted chest sternum armor plate */}
              <path
                d="M110 140 L130 176 L150 140 L144 134 L130 156 L116 134 Z"
                fill="url(#gunmetal)"
                stroke="#5A4542"
                strokeWidth="0.7"
              />
              {/* Collarbone metallic seam & skin window */}
              <path
                d="M116 135 Q130 147 144 135 L140 128 H120 Z"
                fill="url(#cyberSkin)"
              />
              {/* Core glowing ember reactor linework */}
              <polygon
                points="130,152 136,161 130,170 124,161"
                fill="#181212"
                stroke="#FF7A45"
                strokeWidth="1.2"
                filter="url(#emberGlow)"
              />
              <polygon
                points="130,156 133,161 130,166 127,161"
                fill="#FF6B3D"
                className="anim-ember-pulse"
              />
              {/* Ribcage fiber-optic seams */}
              <path
                d="M112 162 L120 176 L118 202"
                stroke="url(#emberLine)"
                strokeWidth="1.2"
                filter="url(#emberGlow)"
                className="anim-ember-pulse"
              />
              <path
                d="M148 162 L140 176 L142 202"
                stroke="url(#emberLine)"
                strokeWidth="1.2"
                filter="url(#emberGlow)"
                className="anim-ember-pulse"
              />
              {/* Belt optic bar */}
              <rect x="116" y="202" width="28" height="4" rx="2" fill="#181212" stroke="#E25B38" strokeWidth="0.8" />
              <rect x="122" y="203.2" width="16" height="1.6" rx="0.8" fill="#FF7A45" filter="url(#emberGlow)" />
            </g>

            {/* === NECK (Mechanical cybernetic collar) === */}
            <g>
              <path
                d="M122 108 H138 L140 134 H120 Z"
                fill="url(#cyberSkin)"
              />
              {/* Sleek obsidian neck plating & cables */}
              <path
                d="M120 122 Q130 128 140 122 L141 136 Q130 140 119 136 Z"
                fill="url(#gunmetal)"
                stroke="#3A2D2C"
                strokeWidth="0.7"
              />
              <path
                d="M123 118 L122 135 M137 118 L138 135"
                stroke="#E25B38"
                strokeWidth="0.9"
                filter="url(#emberGlow)"
              />
              <circle cx="130" cy="130" r="1.8" fill="#FF7A45" filter="url(#emberGlow)" className="anim-ember-pulse" />
            </g>

            {/* === SCULPTED ADULT HEAD & FACE === */}
            <g>
              {/* Sculpted oval-heart adult jawline */}
              <path
                d="M107 72 C107 52, 153 52, 153 72 C153 91, 145 110, 130 114 C115 110, 107 91, 107 72 Z"
                fill="url(#cyberSkin)"
                stroke="#8F7166"
                strokeWidth="0.6"
              />

              {/* Subtle cheekbone contour & rim highlight */}
              <path
                d="M111 86 Q116 96 126 108"
                stroke="#F7D7C6"
                strokeOpacity="0.45"
                strokeWidth="1.2"
                strokeLinecap="round"
              />

              {/* Cybernetic cheek micro-circuitry inspired directly by reference */}
              <path
                d="M150 86 L144 88 L140 94 L134 96"
                stroke="#FF6B3D"
                strokeWidth="0.9"
                strokeLinecap="round"
                filter="url(#emberGlow)"
                className="anim-ember-pulse"
              />
              <path
                d="M148 94 L142 98 L138 103"
                stroke="#E25B38"
                strokeWidth="0.7"
                strokeOpacity="0.85"
                strokeLinecap="round"
              />
              <circle cx="134" cy="96" r="1" fill="#FF9B66" />
              <circle cx="148" cy="94" r="0.9" fill="#FF6B3D" />

              {/* Sharp sculpted eyebrows */}
              <path
                d="M113 73 L125 71.5"
                stroke="#1F1716"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
              <path
                d="M135 71.5 L147 73"
                stroke="#1F1716"
                strokeWidth="1.6"
                strokeLinecap="round"
              />

              {/* Refined almond cybernetic eyes with blink */}
              <g className="droid-blink" style={{ transformOrigin: "130px 79px" }}>
                {/* Left eye */}
                <path d="M113 79 Q119.5 74.8 125.5 79 Q119.5 82.8 113 79 Z" fill="#EFE7E2" />
                <circle cx="119.8" cy="79" r="2.8" fill="#5D3E36" />
                <circle cx="119.8" cy="79" r="1.4" fill="#140F0F" />
                <circle cx="120.8" cy="77.9" r="0.8" fill="#FF9B66" />
                <path d="M112.5 78.8 Q119.5 74.2 126 78.8" stroke="#161110" strokeWidth="1.4" strokeLinecap="round" />

                {/* Right eye */}
                <path d="M134.5 79 Q140.5 74.8 147 79 Q140.5 82.8 134.5 79 Z" fill="#EFE7E2" />
                <circle cx="140.6" cy="79" r="2.8" fill="#5D3E36" />
                <circle cx="140.6" cy="79" r="1.4" fill="#140F0F" />
                <circle cx="141.6" cy="77.9" r="0.8" fill="#FF9B66" />
                <path d="M134 78.8 Q140.5 74.2 147.5 78.8" stroke="#161110" strokeWidth="1.4" strokeLinecap="round" />
                {/* Subtle glowing corner optic pixel */}
                <circle cx="148.5" cy="78" r="1.2" fill="#FF5428" filter="url(#emberGlow)" className="anim-ember-pulse" />
              </g>

              {/* Sculpted nose bridge */}
              <path
                d="M130 79 L128.4 91 L132 92"
                stroke="#9C786C"
                strokeWidth="1.1"
                strokeLinecap="round"
                fill="none"
              />

              {/* Poised subtle lips */}
              <path
                d="M124 99.5 Q130 98 136 99.5 Q130 103.5 124 99.5 Z"
                fill="#A86B61"
              />
              <path
                d="M124 99.5 Q130 100.8 136 99.5"
                stroke="#5F352E"
                strokeWidth="0.9"
                fill="none"
              />

              {/* Windswept layered dark bangs framing the face */}
              <g className="droid-hair-front" style={{ transformOrigin: "130px 56px" }}>
                <path
                  d="M104 70 C103 46, 122 38, 138 40 C152 42, 160 56, 157 78 C153 60, 144 54, 134 54 C124 54, 118 60, 114 72 C109 78, 106 86, 105 94 C102 84, 103 76, 104 70 Z"
                  fill="url(#hairObsidian)"
                />
                {/* Dynamic loose side strand */}
                <path
                  d="M116 54 C112 68, 108 82, 102 104 C109 90, 114 76, 118 62 Z"
                  fill="#171212"
                />
                {/* Iconic glowing ember neural strand curving across crown */}
                <path
                  d="M118 44 C132 42, 148 48, 157 68"
                  stroke="url(#emberLine)"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  filter="url(#emberGlow)"
                  className="anim-ember-pulse"
                />
              </g>

              {/* High-detail cybernetic temple earpiece housing */}
              <g>
                <path
                  d="M151 64 L162 66 L165 88 L153 96 L149 84 Z"
                  fill="url(#gunmetal)"
                  stroke="#5E4844"
                  strokeWidth="0.8"
                />
                <circle cx="155.5" cy="81" r="6" fill="#120E0E" stroke="#E25B38" strokeWidth="1.3" filter="url(#emberGlow)" />
                <circle cx="155.5" cy="81" r="2.4" fill="#FF6B3D" className="anim-ember-pulse" />
                <path d="M161 72 L168 74 L170 84" stroke="#E25B38" strokeWidth="0.9" strokeLinecap="round" />
              </g>
            </g>

            {/* === RIGHT ARM (Primary expressive pose actuator) === */}
            {isWaving ? (
              <g>
                <path
                  d="M152 138 C162 132, 171 140, 168 152 L152 156 Z"
                  fill="url(#gunmetal)"
                  stroke="#E25B38"
                  strokeOpacity="0.6"
                  strokeWidth="0.9"
                />
                <path d="M159 148 L178 142" stroke="url(#carbonArmor)" strokeWidth="11" strokeLinecap="round" />
                <circle cx="179" cy="142" r="4.5" fill="#181313" stroke="#FF7A45" strokeWidth="1" filter="url(#emberGlow)" />
                <g className="droid-wave-arm" style={{ transformOrigin: "179px 142px" }}>
                  <path d="M179 142 L192 98" stroke="url(#gunmetal)" strokeWidth="9" strokeLinecap="round" />
                  <path d="M181 136 L191 104" stroke="#E25B38" strokeWidth="1.1" filter="url(#emberGlow)" />
                  {/* Slender cyber hand */}
                  <path d="M188 99 L196 96 L198 83 L191 84 L189 92 Z" fill="url(#cyberSkin)" />
                  {/* Subtle hologram greeting pulse */}
                  <circle cx="204" cy="80" r="10" stroke="#FF7A45" strokeOpacity="0.4" strokeWidth="0.9" className="anim-ember-pulse" />
                  <circle cx="204" cy="80" r="2" fill="#FF7A45" filter="url(#emberGlow)" />
                </g>
              </g>
            ) : isPointing ? (
              <g>
                <path
                  d="M152 138 C162 132, 171 140, 168 152 L152 156 Z"
                  fill="url(#gunmetal)"
                  stroke="#E25B38"
                  strokeOpacity="0.6"
                  strokeWidth="0.9"
                />
                <path d="M158 148 L194 146" stroke="url(#carbonArmor)" strokeWidth="10" strokeLinecap="round" />
                <circle cx="195" cy="146" r="4.2" fill="#181313" stroke="#E25B38" strokeWidth="1" />
                <path d="M196 146 L228 138" stroke="url(#gunmetal)" strokeWidth="8" strokeLinecap="round" />
                <path d="M200 145 L226 139" stroke="#FF7A45" strokeWidth="1" filter="url(#emberGlow)" />
                {/* Extended pointing fingertip & reticle */}
                <path d="M227 137 L240 133" stroke="url(#cyberSkin)" strokeWidth="3.2" strokeLinecap="round" />
                <circle cx="246" cy="131" r="6" stroke="#E25B38" strokeWidth="1" strokeDasharray="3 2" className="anim-ember-pulse" />
                <circle cx="246" cy="131" r="1.8" fill="#FF7A45" filter="url(#emberGlow)" />
              </g>
            ) : isCoffee ? (
              <g>
                <path
                  d="M152 138 C162 132, 171 140, 168 152 L152 156 Z"
                  fill="url(#gunmetal)"
                  stroke="#E25B38"
                  strokeOpacity="0.6"
                  strokeWidth="0.9"
                />
                <g className="droid-coffee-arm" style={{ transformOrigin: "160px 148px" }}>
                  <path
                    d="M160 148 L176 174 L148 118"
                    stroke="url(#gunmetal)"
                    strokeWidth="9"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  {/* Sleek obsidian espresso vessel */}
                  <rect x="136" y="110" width="12" height="15" rx="2" fill="#1A1515" stroke="#E25B38" strokeWidth="0.9" />
                  <path d="M142 106 Q144 102 141 98" stroke="#FF9B66" strokeOpacity="0.7" strokeWidth="1" strokeLinecap="round" className="anim-ember-pulse" />
                  <circle cx="148" cy="118" r="4" fill="url(#cyberSkin)" />
                </g>
              </g>
            ) : isWorking ? (
              <g>
                <path
                  d="M152 138 C162 132, 171 140, 168 152 L152 156 Z"
                  fill="url(#gunmetal)"
                  stroke="#E25B38"
                  strokeOpacity="0.6"
                  strokeWidth="0.9"
                />
                <g className="droid-type-r">
                  <path
                    d="M160 148 L178 190 L156 218"
                    stroke="url(#gunmetal)"
                    strokeWidth="9"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <circle cx="154" cy="219" r="4" fill="url(#cyberSkin)" />
                </g>
                {/* Floating holographic ember terminal/laptop */}
                <g transform="translate(106, 200)">
                  <polygon
                    points="12,0 84,4 94,40 22,36"
                    fill="url(#holoPane)"
                    stroke="#E25B38"
                    strokeWidth="1.1"
                    filter="url(#emberGlow)"
                  />
                  <path
                    d="M26 12 H58 M28 19 H74 M30 26 H52"
                    stroke="#FF9B66"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    className="anim-ember-pulse"
                  />
                  <polygon
                    points="22,36 94,40 104,47 32,44"
                    fill="#141010"
                    stroke="#E25B38"
                    strokeOpacity="0.6"
                    strokeWidth="0.9"
                  />
                </g>
              </g>
            ) : isCert ? (
              <g>
                <path
                  d="M152 138 C162 132, 171 140, 168 152 L152 156 Z"
                  fill="url(#gunmetal)"
                  stroke="#E25B38"
                  strokeOpacity="0.6"
                  strokeWidth="0.9"
                />
                <path
                  d="M160 148 L176 184 L158 202"
                  stroke="url(#gunmetal)"
                  strokeWidth="9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {/* Holographic credential tablet */}
                <g transform="translate(114, 172) rotate(-6)">
                  <rect
                    x="0"
                    y="0"
                    width="58"
                    height="40"
                    rx="4"
                    fill="url(#holoPane)"
                    stroke="#FF7A45"
                    strokeWidth="1.2"
                    filter="url(#emberGlow)"
                  />
                  <circle cx="14" cy="14" r="5" stroke="#FF9B66" strokeWidth="1" />
                  <path d="M25 12 H48 M25 18 H44 M10 28 H48" stroke="#F7F1EA" strokeOpacity="0.7" strokeWidth="1.2" strokeLinecap="round" />
                </g>
              </g>
            ) : (
              <g className={isWalking ? "droid-arm-b" : ""} style={{ transformOrigin: "160px 146px" }}>
                <path
                  d="M152 138 C162 132, 171 140, 168 152 L152 156 Z"
                  fill="url(#gunmetal)"
                  stroke="#E25B38"
                  strokeOpacity="0.55"
                  strokeWidth="0.9"
                />
                <path
                  d="M156 150 L168 150 L165 196 L155 196 Z"
                  fill="url(#carbonArmor)"
                />
                <circle cx="160" cy="196" r="4" fill="#181313" stroke="#E25B38" strokeWidth="0.9" />
                <path
                  d="M155 199 L165 199 L163 238 L156 238 Z"
                  fill="url(#gunmetal)"
                />
                <path d="M160 204 L159 232" stroke="#FF7A45" strokeWidth="0.9" filter="url(#emberGlow)" />
                <path d="M156 237 L164 237 L162 250 L157 248 Z" fill="url(#cyberSkin)" />
              </g>
            )}
          </g>
        </g>
      </svg>

      {showHud && (
        <div className="relative z-20 -mt-1 inline-flex items-center gap-2 rounded-md border border-white/12 bg-[#121010]/88 px-3 py-1.5 backdrop-blur-md">
          <span className="h-1.5 w-1.5 rounded-full bg-ember shadow-[0_0_8px_#e25b38] anim-ember-pulse" />
          <span className="font-mono text-[10px] font-semibold tracking-[0.14em] text-ember-bright">
            {status.code}
          </span>
          <span className="h-2.5 w-px bg-white/15" />
          <span className="font-mono text-[10px] tracking-[0.16em] text-text-secondary">
            {status.label}
          </span>
        </div>
      )}
    </div>
  );
}
