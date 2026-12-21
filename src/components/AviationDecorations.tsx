/**
 * Subtle light-grey technical aviation illustrations used strictly as quiet spatial accents.
 * Kept delicate and low-contrast so the brand logo and two step cards remain the visual focus.
 */

export function HeadingFlightPath() {
  return (
    <div
      className="flex items-center justify-center w-full max-w-[260px] sm:max-w-[300px] mx-auto my-2 lg:my-2.5 animate-fade-in-graphics pointer-events-none select-none"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 320 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto"
      >
        {/* Subtle dashed flight trajectory arc */}
        <path
          d="M12 20 Q 140 20 286 9"
          stroke="#CBD3D8"
          strokeWidth="1.25"
          strokeDasharray="4 4"
          strokeLinecap="round"
          className="animate-flight-path"
        />
        {/* Origin waypoint dot */}
        <circle cx="12" cy="20" r="2.25" fill="#E1261C" fillOpacity="0.65" />
        {/* Intermediate navigation cross */}
        <g transform="translate(148 16.5)" stroke="#CBD3D8" strokeWidth="1">
          <line x1="-3" y1="0" x2="3" y2="0" />
          <line x1="0" y1="-3" x2="0" y2="3" />
        </g>
        {/* Minimalist aircraft silhouette at trajectory head */}
        <g transform="translate(298 8) rotate(-8)">
          <path
            d="M10 0L2.5 1.8L-2.8 6.8L-4.3 6.8L-1.2 1.8L-6.8 1.5L-8.8 3.6L-10 3.6L-8.8 0L-10 -3.6L-8.8 -3.6L-6.8 -1.5L-1.2 -1.8L-4.3 -6.8L-2.8 -6.8L2.5 -1.8L10 0Z"
            fill="#8D99A1"
          />
        </g>
      </svg>
    </div>
  );
}

export function BackgroundTechnicalGraphics() {
  return (
    <div
      className="fixed inset-0 pointer-events-none overflow-hidden z-0 select-none animate-fade-in-graphics"
      aria-hidden="true"
    >
      {/* Top-left subtle compass / heading indicator arc */}
      <svg
        viewBox="0 0 360 360"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute -top-28 -left-28 w-[340px] h-[340px] sm:w-[440px] sm:h-[440px] text-[#E6ECEF]"
      >
        <circle cx="180" cy="180" r="158" stroke="currentColor" strokeWidth="1" />
        <circle
          cx="180"
          cy="180"
          r="134"
          stroke="currentColor"
          strokeWidth="0.9"
          strokeDasharray="3 7"
        />
        <circle cx="180" cy="180" r="92" stroke="currentColor" strokeWidth="0.75" />
        {/* Compass cardinal ticks */}
        {Array.from({ length: 24 }).map((_, i) => {
          const angle = (i * 15 * Math.PI) / 180;
          const isMajor = i % 6 === 0;
          const inner = isMajor ? 142 : 150;
          const outer = 158;
          return (
            <line
              key={i}
              x1={180 + Math.cos(angle) * inner}
              y1={180 + Math.sin(angle) * inner}
              x2={180 + Math.cos(angle) * outer}
              y2={180 + Math.sin(angle) * outer}
              stroke="currentColor"
              strokeWidth={isMajor ? 1.2 : 0.8}
            />
          );
        })}
        {/* Subtle crosshairs */}
        <line x1="180" y1="12" x2="180" y2="348" stroke="currentColor" strokeWidth="0.6" strokeDasharray="4 8" />
        <line x1="12" y1="180" x2="348" y2="180" stroke="currentColor" strokeWidth="0.6" strokeDasharray="4 8" />
      </svg>

      {/* Bottom-right subtle Diamond DA40-style planform technical wireframe */}
      <svg
        viewBox="0 0 420 260"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="hidden sm:block absolute -bottom-10 -right-10 w-[330px] lg:w-[410px] h-auto text-[#E2E8EC]"
      >
        {/* Subtle engineering grid ticks */}
        <line x1="40" y1="130" x2="390" y2="130" stroke="currentColor" strokeWidth="0.8" strokeDasharray="4 6" />
        <line x1="210" y1="16" x2="210" y2="244" stroke="currentColor" strokeWidth="0.8" strokeDasharray="4 6" />
        {/* Planform rotation group */}
        <g transform="translate(215 135) rotate(-18)">
          {/* Fuselage centerline */}
          <line x1="-115" y1="0" x2="122" y2="0" stroke="currentColor" strokeWidth="0.7" strokeDasharray="3 4" />
          {/* Sleek composite fuselage outline */}
          <path
            d="M112 0 C 98 9, 68 14, 34 14 L -32 10 L -96 4 L -108 0 L -96 -4 L -32 -10 L 34 -14 C 68 -14, 98 -9, 112 0 Z"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          {/* Canopy outline */}
          <path
            d="M54 0 C 44 8, 22 9, 6 7 C -10 5, -18 3, -24 0 C -18 -3, -10 -5, 6 -7 C 22 -9, 44 -8, 54 0 Z"
            stroke="currentColor"
            strokeWidth="0.95"
          />
          {/* High-aspect-ratio tapered main wing (DA40 inspired) */}
          <path
            d="M36 13 L 16 122 L 4 128 L -1 122 L -4 12 Z"
            stroke="currentColor"
            strokeWidth="1.15"
          />
          <path
            d="M36 -13 L 16 -122 L 4 -128 L -1 -122 L -4 -12 Z"
            stroke="currentColor"
            strokeWidth="1.15"
          />
          {/* Wing spar lines */}
          <line x1="16" y1="12" x2="7" y2="123" stroke="currentColor" strokeWidth="0.65" />
          <line x1="16" y1="-12" x2="7" y2="-123" stroke="currentColor" strokeWidth="0.65" />
          {/* T-tail horizontal stabilizer */}
          <path
            d="M-86 3 L -98 34 L -107 34 L -104 2 L -104 -2 L -107 -34 L -98 -34 L -86 -3 Z"
            stroke="currentColor"
            strokeWidth="1.1"
          />
          {/* Nose spinner & propeller line */}
          <path d="M112 -5 L 122 0 L 112 5" stroke="currentColor" strokeWidth="1" />
          <line x1="122" y1="-22" x2="122" y2="22" stroke="currentColor" strokeWidth="0.9" />
          {/* Technical arc */}
          <circle cx="0" cy="0" r="98" stroke="currentColor" strokeWidth="0.6" strokeDasharray="2 9" />
        </g>
      </svg>

      {/* Subtle top-right sweeping flight path line */}
      <svg
        viewBox="0 0 320 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="hidden md:block absolute top-6 right-0 w-[260px] lg:w-[320px] h-auto text-[#E6ECEF]"
      >
        <path
          d="M0 95 C 90 95, 165 40, 320 18"
          stroke="currentColor"
          strokeWidth="1.1"
          strokeDasharray="4 6"
        />
        <circle cx="195" cy="52" r="3" stroke="currentColor" strokeWidth="1" />
      </svg>
    </div>
  );
}
