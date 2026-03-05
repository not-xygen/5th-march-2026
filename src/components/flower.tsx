import { useId } from "react";

export function Flower({ x, y }: { x: number; y: number }) {
  const gradientId = useId();

  return (
    <g transform={`translate(${x}, ${y})`}>
      {/* Define gradient for realistic petals */}
      <defs>
        <radialGradient id={gradientId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ff4d6d" />
          <stop offset="100%" stopColor="#a80038" />
        </radialGradient>
      </defs>

      {/* Center of the flower */}
      <circle cx="0" cy="0" r="6" fill="gold" />

      {/* Petals - Evenly spaced and aligned */}
      {[...Array(6)].map((_, index) => {
        const angle = index * 60;
        return (
          // biome-ignore lint/suspicious/noArrayIndexKey: <intended>
          <g key={index} transform={`rotate(${angle}, 0, 0)`}>
            <path
              d="M0,-8 C12,-40 30,-60 0,-85 C-30,-60 -12,-40 0,-8"
              fill={`url(#${gradientId})`}
              stroke="none"
            />
          </g>
        );
      })}

      {/* Stem - Now perfectly centered */}
      <path
        d="M0,6 C-3,80 -3,150 0,200"
        stroke="darkgreen"
        strokeWidth="5"
        fill="none"
      />

      {/* Leaves - More balanced positioning */}
      <path
        d="M-20,110 C-35,90 -50,80 -55,100 C-40,130 -25,140 -20,110 Z"
        fill="darkgreen"
        transform="rotate(-20, -20, 110)"
      />
      <path
        d="M20,130 C35,110 50,100 55,120 C40,150 25,160 20,130 Z"
        fill="darkgreen"
        transform="rotate(20, 20, 130)"
      />
    </g>
  );
}
