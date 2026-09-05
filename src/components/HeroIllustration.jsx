/**
 * Original SVG illustration: a simplified vehicle electrical loop.
 * Drawn in code so it stays sharp, lightweight and copyright-safe.
 */
export default function HeroIllustration({ className = '' }) {
  return (
    <svg
      viewBox="0 0 520 380"
      className={className}
      role="img"
      aria-label="Illustration of a simplified vehicle electrical circuit: battery, fuse, switch, relay, control unit and load connected in a loop."
    >
      <defs>
        <linearGradient id="hero-glow" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#12b3ee" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#f97316" stopOpacity="0.12" />
        </linearGradient>
      </defs>

      <rect x="8" y="8" width="504" height="364" rx="26" fill="#08111f" stroke="#1c2c4a" />
      <rect x="8" y="8" width="504" height="364" rx="26" fill="url(#hero-glow)" />

      {/* car silhouette */}
      <path
        d="M120 232h280l-34-58c-6-10-17-16-29-16H183c-12 0-23 6-29 16l-34 58z"
        fill="#0f1d33"
        stroke="#2a3d5f"
        strokeWidth="2"
      />
      <path d="M100 232h320a14 14 0 0 1 14 14v20a14 14 0 0 1-14 14H100a14 14 0 0 1-14-14v-20a14 14 0 0 1 14-14z" fill="#132038" stroke="#2a3d5f" strokeWidth="2" />
      <circle cx="160" cy="286" r="26" fill="#0a1526" stroke="#38d0ff" strokeWidth="3" />
      <circle cx="360" cy="286" r="26" fill="#0a1526" stroke="#38d0ff" strokeWidth="3" />

      {/* wiring loop */}
      <path
        d="M96 150h64v-52h96v52h104V98h64v52"
        fill="none"
        stroke="#f97316"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M96 150v34h328v-34"
        fill="none"
        stroke="#38d0ff"
        strokeWidth="3"
        strokeLinecap="round"
        className="current-animated"
      />

      {/* nodes */}
      {[
        { x: 96, y: 150, label: '+' },
        { x: 160, y: 98, label: 'F' },
        { x: 256, y: 150, label: 'S' },
        { x: 360, y: 98, label: 'R' },
        { x: 424, y: 150, label: 'L' },
      ].map((node) => (
        <g key={node.label}>
          <circle cx={node.x} cy={node.y} r="15" fill="#0c1526" stroke="#38d0ff" strokeWidth="2.4" />
          <text x={node.x} y={node.y + 5} textAnchor="middle" fill="#e8eef7" fontSize="13" fontWeight="700">
            {node.label}
          </text>
        </g>
      ))}

      <text x="96" y="60" fill="#7f93b3" fontSize="12" fontWeight="600">
        BATTERY · FUSE · SWITCH · RELAY · LOAD
      </text>
    </svg>
  )
}
