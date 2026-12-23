import { useState } from 'react';
import { PROFILE } from '../data/portfolio';

const CONNECTED_NODES = [
  { id: 'n8n', label: 'n8n', x: 78, y: 108, cx: 146, cy: 146 },
  { id: 'agents', label: 'AI Agents', x: 342, y: 92, cx: 274, cy: 144 },
  { id: 'rag', label: 'RAG', x: 368, y: 248, cx: 288, cy: 234 },
  { id: 'apis', label: 'REST APIs', x: 66, y: 278, cx: 138, cy: 242 },
  { id: 'itsm', label: 'ServiceNow', x: 210, y: 368, cx: 210, cy: 294 },
];

export function MkHeroIllustration() {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div className="relative w-full aspect-square max-w-[460px] mx-auto rounded-3xl overflow-hidden border border-[#A5AEC2]/15 bg-[#0D1326] shadow-[0_30px_90px_-30px_rgba(121,87,255,0.38)]">
      {/* Subtle abstract backdrop image with CSS fallback */}
      {!imgFailed ? (
        <img
          src={PROFILE.heroBackdrop}
          alt="Abstract dark navy geometric network background"
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="absolute inset-0 w-full h-full object-cover opacity-80"
        />
      ) : (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(circle_at_35%_30%,rgba(121,87,255,0.32),transparent_55%),radial-gradient(circle_at_70%_70%,rgba(49,139,255,0.28),transparent_55%),#0D1326]"
        />
      )}

      {/* Soft edge vignette for high contrast */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(8,11,22,0.18)_0%,rgba(8,11,22,0.72)_100%)]"
      />

      {/* Abstract connected AI workflow vector layer */}
      <svg
        viewBox="0 0 420 420"
        className="relative z-10 w-full h-full"
        role="img"
        aria-label="MK initials emblem connected to AI Agents, n8n, RAG, REST APIs, and ServiceNow workflow nodes"
      >
        <defs>
          <linearGradient id="mk-ring-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#7957FF" stopOpacity="0.9" />
            <stop offset="50%" stopColor="#318BFF" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#35C5FF" stopOpacity="0.9" />
          </linearGradient>

          <linearGradient id="mk-text-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F5F7FF" />
            <stop offset="58%" stopColor="#D7CEFF" />
            <stop offset="100%" stopColor="#35C5FF" />
          </linearGradient>

          <linearGradient id="mk-line-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#7957FF" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#35C5FF" stopOpacity="0.85" />
          </linearGradient>

          <radialGradient id="mk-core-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#7957FF" stopOpacity="0.34" />
            <stop offset="65%" stopColor="#318BFF" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#080B16" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Core ambient glow */}
        <circle cx="210" cy="210" r="142" fill="url(#mk-core-glow)" />

        {/* Subtle geometric outer orbital rings */}
        <g transform="translate(210, 210)">
          <g className="animate-slow-spin">
            <circle
              r="158"
              fill="none"
              stroke="rgba(165,174,194,0.16)"
              strokeWidth="1"
              strokeDasharray="4 10"
            />
          </g>
          <g className="animate-slow-spin-reverse">
            <circle
              r="120"
              fill="none"
              stroke="url(#mk-ring-grad)"
              strokeWidth="1.25"
              strokeDasharray="64 28 24 28"
              opacity="0.7"
            />
          </g>
        </g>

        {/* Hexagon precision frame behind MK */}
        <polygon
          points="210,116 291,163 291,257 210,304 129,257 129,163"
          fill="rgba(16, 23, 42, 0.72)"
          stroke="url(#mk-ring-grad)"
          strokeWidth="1.5"
        />
        <polygon
          points="210,128 281,169 281,251 210,292 139,251 139,169"
          fill="rgba(19, 28, 50, 0.55)"
          stroke="rgba(165, 174, 194, 0.14)"
          strokeWidth="1"
        />

        {/* Animated connection paths from central MK hexagon to workflow nodes */}
        {CONNECTED_NODES.map((node) => (
          <g key={node.id}>
            <line
              x1={node.cx}
              y1={node.cy}
              x2={node.x}
              y2={node.y}
              stroke="rgba(165,174,194,0.22)"
              strokeWidth="1.2"
            />
            <line
              x1={node.cx}
              y1={node.cy}
              x2={node.x}
              y2={node.y}
              stroke="url(#mk-line-grad)"
              strokeWidth="1.4"
              className="animate-dash-flow"
            />
            <circle cx={node.cx} cy={node.cy} r="3" fill="#35C5FF" />
          </g>
        ))}

        {/* Central MK Monogram */}
        <g className="animate-float-gentle">
          <text
            x="210"
            y="229"
            textAnchor="middle"
            fontFamily="'Plus Jakarta Sans', sans-serif"
            fontWeight="800"
            fontSize="68"
            letterSpacing="-3"
            fill="url(#mk-text-grad)"
          >
            MK
          </text>
          <line
            x1="176"
            y1="246"
            x2="244"
            y2="246"
            stroke="url(#mk-line-grad)"
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.75"
          />
          <text
            x="210"
            y="265"
            textAnchor="middle"
            fontFamily="'IBM Plex Mono', monospace"
            fontSize="9.5"
            letterSpacing="2.2"
            fill="#A5AEC2"
          >
            AI · ITSM
          </text>
        </g>

        {/* Satellite technology nodes */}
        {CONNECTED_NODES.map((node) => {
          const width = node.label.length * 7.2 + 24;
          return (
            <g key={`label-${node.id}`} transform={`translate(${node.x}, ${node.y})`}>
              <rect
                x={-width / 2}
                y={-15}
                width={width}
                height={30}
                rx={8}
                fill="rgba(16, 23, 42, 0.9)"
                stroke="rgba(165, 174, 194, 0.24)"
                strokeWidth="1"
              />
              <text
                x="0"
                y="4"
                textAnchor="middle"
                fontFamily="'IBM Plex Mono', monospace"
                fontSize="10.5"
                fontWeight="500"
                fill="#F5F7FF"
              >
                {node.label}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
