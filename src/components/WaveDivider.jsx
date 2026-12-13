/*
  Soft dune-like edge between two sections. Fill colour comes from the text colour of the
  className (e.g. `text-cream` = the colour of the section BELOW the wave).
  Placed absolutely at the top or bottom edge of a section.
*/
export default function WaveDivider({ position = 'bottom', className = '' }) {
    const edge = position === 'top' ? 'top-[-1px] rotate-180' : 'bottom-[-1px]'
    return (
        <svg
            viewBox="0 0 1440 90"
            preserveAspectRatio="none"
            aria-hidden="true"
            focusable="false"
            className={`pointer-events-none absolute inset-x-0 ${edge} block h-8 w-full fill-current sm:h-12 lg:h-[72px] ${className}`}
        >
            <path d="M0 52 C 180 8, 360 8, 560 44 C 760 80, 980 84, 1180 46 C 1290 26, 1370 22, 1440 34 L1440 90 L0 90 Z" />
        </svg>
    )
}
