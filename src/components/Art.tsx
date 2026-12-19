/** Illustrated stand-ins shown until real photos are dropped into /public/images. */
import type { ArtKind } from "@/config/site";

export function SnowRoofArt() {
  return (
    <svg
      viewBox="0 0 1200 760"
      preserveAspectRatio="xMidYMid slice"
      className="h-full w-full"
      aria-hidden
    >
      <defs>
        <linearGradient id="sk" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4C6A7C" />
          <stop offset=".45" stopColor="#8FA7B4" />
          <stop offset="1" stopColor="#E3EBF0" />
        </linearGradient>
      </defs>
      <rect width="1200" height="760" fill="url(#sk)" />
      <g opacity=".55" fill="#2F4A5C">
        <rect x="330" y="150" width="420" height="120" />
        <rect x="740" y="130" width="230" height="150" fill="#6D3A44" />
      </g>
      <g fill="#DDE7ED">
        <rect x="320" y="140" width="440" height="16" />
        <rect x="730" y="120" width="250" height="14" />
      </g>
      <path d="M0 400 Q300 340 700 380 T1200 360 V760 H0z" fill="#F2F6F8" />
      <g fill="#fff" stroke="#A9BAC6" strokeWidth="2">
        <path d="M520 600q-8-120 62-120t62 120z" />
        <path d="M820 560q-6-100 52-100t52 100z" />
      </g>
      <g fill="#6A7885">
        <rect x="528" y="598" width="108" height="34" rx="4" />
        <rect x="830" y="558" width="86" height="30" rx="4" />
      </g>
    </svg>
  );
}

export function DrainArt() {
  return (
    <svg
      viewBox="0 0 600 760"
      preserveAspectRatio="xMidYMid slice"
      className="h-full w-full"
      aria-hidden
    >
      <rect width="600" height="760" fill="#9FC4E6" />
      <rect y="170" width="600" height="60" fill="#D9D4C8" />
      <rect y="230" width="600" height="530" fill="#6D7782" />
      <ellipse
        cx="320"
        cy="520"
        rx="300"
        ry="170"
        fill="#3F4B58"
        opacity=".65"
      />
      <g fill="#C97A2A">
        {[
          [90, 420],
          [200, 610],
          [420, 640],
          [500, 470],
          [120, 540],
          [360, 350],
          [470, 590],
        ].map(([x, y], i) => (
          <path key={i} d={`M${x} ${y}l34-26 30 24-22 34z`} />
        ))}
      </g>
      <g fill="#8C4A16">
        {[
          [60, 500],
          [300, 680],
          [520, 380],
          [250, 300],
        ].map(([x, y], i) => (
          <path key={i} d={`M${x} ${y}l28-22 26 20-20 28z`} />
        ))}
      </g>
      <path d="M170 520q16-170 150-170t150 170z" fill="#5A4B40" />
      <g stroke="#241E1A" strokeWidth="9">
        {[200, 245, 290, 335, 380, 425].map((x, i) => (
          <path
            key={i}
            d={`M${x} 515Q${x + 4} 400 ${320 + (x - 320) * 0.55} 362`}
            fill="none"
          />
        ))}
      </g>
      <ellipse cx="320" cy="534" rx="165" ry="20" fill="#2E2520" />
    </svg>
  );
}

export function PostArt({ kind }: { kind: ArtKind }) {
  const common = {
    viewBox: "0 0 400 330",
    preserveAspectRatio: "xMidYMid slice" as const,
    className: "h-full w-full",
    "aria-hidden": true,
  };
  if (kind === "roofWalk")
    return (
      <svg {...common}>
        <rect width="400" height="330" fill="#D5D9DC" />
        <g fill="#B5BBC0">
          {Array.from({ length: 14 }, (_, i) => (
            <rect
              key={i}
              x={20 + i * 26}
              y={30 + (i % 3) * 8}
              width="14"
              height="8"
            />
          ))}
        </g>
        <rect
          x="20"
          y="200"
          width="110"
          height="110"
          fill="#E6E8EA"
          stroke="#9AA2A9"
        />
        <circle cx="210" cy="150" r="9" fill="#E7F04C" />
        <rect x="203" y="159" width="14" height="42" fill="#E7F04C" />
        <circle cx="240" cy="146" r="9" fill="#E7F04C" />
        <rect x="233" y="155" width="14" height="42" fill="#E7F04C" />
      </svg>
    );
  if (kind === "crew")
    return (
      <svg {...common}>
        <rect width="400" height="330" fill="#7B858F" />
        <rect width="150" height="330" fill="#B9A690" />
        <rect x="150" y="170" width="250" height="160" fill="#4A525B" />
        <path d="M150 170h250" stroke="#F0B400" strokeWidth="6" />
        <circle cx="225" cy="120" r="13" fill="#fff" />
        <rect x="212" y="133" width="26" height="46" fill="#E7F04C" />
        <circle cx="305" cy="140" r="13" fill="#fff" />
        <rect x="292" y="153" width="26" height="46" fill="#E7F04C" />
      </svg>
    );
  if (kind === "tower")
    return (
      <svg {...common}>
        <rect width="400" height="330" fill="#B7CFE3" />
        <rect y="240" width="400" height="90" fill="#3F6C92" />
        <path d="M70 240l40-100 150-40 90 50v90z" fill="#DCE5EC" />
        <path
          d="M70 240l40-100 150-40 90 50"
          fill="none"
          stroke="#7D9AB0"
          strokeWidth="4"
        />
        <rect y="262" width="400" height="8" fill="#E8C24A" />
      </svg>
    );
  if (kind === "crane")
    return (
      <svg {...common}>
        <rect width="400" height="330" fill="#BCC8D1" />
        <rect y="200" width="400" height="130" fill="#8A96A1" />
        <rect x="40" y="50" width="170" height="14" fill="#F0B400" />
        <rect x="60" y="64" width="130" height="44" fill="#E8C9B8" />
        <circle cx="120" cy="170" r="15" fill="#E7F04C" />
        <rect x="107" y="185" width="26" height="80" fill="#E7F04C" />
        <path d="M250 240l30-110 40 20-20 90z" fill="#F07A1D" />
      </svg>
    );
  return (
    <svg {...common}>
      <rect width="400" height="330" fill="#8C98A3" />
      <ellipse cx="200" cy="220" rx="170" ry="70" fill="#5F6B77" />
      <path d="M120 210q10-80 80-80t80 80z" fill="#5A4A40" />
      <g fill="#C97A2A">
        <path d="M60 230l24-20 22 18-16 20z" />
        <path d="M290 220l26-18 20 22-24 16z" />
      </g>
    </svg>
  );
}
