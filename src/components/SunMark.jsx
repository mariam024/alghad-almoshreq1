/*
  Small rising-sun glyph taken from the logo (half sun + rays).
  The one recurring brand motif: it opens every section eyebrow.
*/
const RAYS = [-72, -42, -14, 14, 42, 72] // degrees from vertical

export default function SunMark({ size = 24, className = '' }) {
    return (
        <svg
            width={size}
            height={(size * 17) / 28}
            viewBox="0 0 28 17"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
            focusable="false"
            className={className}
        >
            <path d="M7 16a7 7 0 0 1 14 0" />
            {RAYS.map((deg) => (
                <line key={deg} x1="14" y1="5" x2="14" y2="1.5" transform={`rotate(${deg} 14 16)`} />
            ))}
        </svg>
    )
}
