import { Link } from 'react-router-dom'

export default function Logo({ compact = false, className = '' }) {
  return (
    <Link to="/" className={`flex items-center gap-2.5 ${className}`} aria-label="ORBITAL TECH home">
      <svg viewBox="0 0 32 32" className="h-8 w-8 shrink-0" aria-hidden="true">
        <circle cx="16" cy="16" r="3.2" fill="#4F8DFF" />
        <ellipse
          cx="16"
          cy="16"
          rx="12"
          ry="5"
          fill="none"
          stroke="#C8CDD4"
          strokeWidth="1.3"
          transform="rotate(-28 16 16)"
        />
        <ellipse
          cx="16"
          cy="16"
          rx="12"
          ry="5"
          fill="none"
          stroke="#4F8DFF"
          strokeWidth="1.3"
          transform="rotate(36 16 16)"
        />
      </svg>
      <span className={`font-display text-[13px] font-semibold tracking-[0.18em] text-white ${compact ? 'hidden min-[380px]:inline' : ''}`}>
        ORBITAL TECH
      </span>
    </Link>
  )
}
