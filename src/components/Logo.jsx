export default function Logo({ className = 'h-9 w-9' }) {
  return (
    <svg className={className} viewBox="0 0 48 48" role="img" aria-label="AutoWire Academy logo">
      <rect x="2" y="2" width="44" height="44" rx="12" fill="#0c1526" stroke="#12b3ee" strokeWidth="2" />
      <path
        d="M10 30h7l4-12 5 20 4-14 3 6h5"
        fill="none"
        stroke="#38d0ff"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="10" cy="30" r="2.6" fill="#f97316" />
      <circle cx="38" cy="30" r="2.6" fill="#f97316" />
    </svg>
  )
}
