/*
  Large, faint ray burst used as a watermark behind sections (About, Contact, Footer).
  It repeats the sun from the logo at a big scale, so the identity shows up without extra images.
  Colour comes from `currentColor`, opacity and position from the className.
*/
const COUNT = 25
const SPREAD = 160 // degrees of the fan; < 180 so no ray ever lies flat like a horizontal rule

export default function SunRays({ className = '' }) {
    return (
        <svg
            viewBox="-200 -200 400 200"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.25"
            strokeLinecap="round"
            aria-hidden="true"
            focusable="false"
            className={`pointer-events-none absolute ${className}`}
        >
            {Array.from({ length: COUNT }, (_, i) => {
                const deg = (i / (COUNT - 1)) * SPREAD - SPREAD / 2
                const long = i % 2 === 0
                return (
                    <line
                        key={deg}
                        x1="0"
                        y1={long ? -62 : -70}
                        x2="0"
                        y2={long ? -190 : -150}
                        transform={`rotate(${deg})`}
                    />
                )
            })}
            <path d="M-46 0a46 46 0 0 1 92 0" strokeWidth="2" />
        </svg>
    )
}
