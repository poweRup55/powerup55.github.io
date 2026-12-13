// Placeholder clay head (SVG). Lumpy edges + fingerprint texture come from
// SVG turbulence filters; the parts with ids are animated by <Intro />.
export default function ClayHead() {
  return (
    <svg viewBox="0 0 400 480" className="h-full w-full overflow-visible" aria-hidden>
      <defs>
        <radialGradient id="skin" cx="42%" cy="35%" r="70%">
          <stop offset="0" stopColor="#f2c39b" />
          <stop offset="0.55" stopColor="#d8946a" />
          <stop offset="1" stopColor="#8f4f31" />
        </radialGradient>
        <radialGradient id="hair" cx="40%" cy="30%" r="80%">
          <stop offset="0" stopColor="#4a2d1e" />
          <stop offset="1" stopColor="#1a0e08" />
        </radialGradient>
        <filter id="clay" x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.018" numOctaves="2" seed="3" result="warp" />
          <feDisplacementMap in="SourceGraphic" in2="warp" scale="9" result="lumpy" />
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="7" result="grain" />
          <feDiffuseLighting in="grain" surfaceScale="1.4" lightingColor="#fff" result="light">
            <feDistantLight azimuth="235" elevation="55" />
          </feDiffuseLighting>
          <feComposite in="light" in2="lumpy" operator="in" result="lightIn" />
          <feBlend in="lumpy" in2="lightIn" mode="multiply" />
        </filter>
        <clipPath id="eyeL"><ellipse cx="148" cy="222" rx="30" ry="24" /></clipPath>
        <clipPath id="eyeR"><ellipse cx="252" cy="222" rx="30" ry="24" /></clipPath>
      </defs>

      <g filter="url(#clay)">
        {/* ears */}
        <ellipse cx="52" cy="250" rx="26" ry="40" fill="#c98059" />
        <ellipse cx="348" cy="250" rx="26" ry="40" fill="#c98059" />
        {/* head */}
        <ellipse cx="200" cy="245" rx="152" ry="190" fill="url(#skin)" />
        {/* hair */}
        <path d="M58 200 C40 80 150 20 230 40 C320 50 370 120 345 205 C320 150 270 120 200 130 C140 120 90 150 58 200Z" fill="url(#hair)" />
        {/* brows */}
        <path d="M112 182 q36 -18 70 -2" stroke="#2a170d" strokeWidth="11" strokeLinecap="round" fill="none" />
        <path d="M218 180 q36 -16 70 2" stroke="#2a170d" strokeWidth="11" strokeLinecap="round" fill="none" />
        {/* eyes */}
        {(["L", "R"] as const).map((s) => {
          const cx = s === "L" ? 148 : 252;
          return (
            <g key={s} clipPath={`url(#eye${s})`}>
              <ellipse cx={cx} cy="222" rx="30" ry="24" fill="#f4efe6" />
              <circle className="pupil" cx={cx + 3} cy="224" r="12" fill="#120b08" />
              <circle cx={cx + 7} cy="219" r="3.5" fill="#fff" />
              <rect id={`lid${s}`} className="lid" x={cx - 32} y="196" width="64" height="52" fill="#d08a60" style={{ transformBox: "fill-box", transformOrigin: "top", transform: "scaleY(0)" }} />
            </g>
          );
        })}
        {/* nose */}
        <path d="M200 240 q-22 52 -6 62 q10 6 22 -2" fill="#c27a52" />
        {/* cheeks */}
        <ellipse cx="118" cy="300" rx="26" ry="16" fill="#e07a6a" opacity="0.35" />
        <ellipse cx="282" cy="300" rx="26" ry="16" fill="#e07a6a" opacity="0.35" />
        {/* mouth — scaled open by the intro */}
        <g id="mouth" style={{ transformBox: "fill-box", transformOrigin: "center", transform: "scaleY(0.12)" }}>
          <ellipse cx="200" cy="350" rx="56" ry="46" fill="#9c4a40" />
          <ellipse cx="200" cy="352" rx="46" ry="38" fill="#0a0202" />
          <ellipse cx="200" cy="378" rx="28" ry="12" fill="#5a1a1a" opacity="0.8" />
        </g>
      </g>
    </svg>
  );
}
