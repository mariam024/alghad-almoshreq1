import SunMark from './SunMark'

// `tone="dark"` is for headings placed on navy backgrounds.
const tones = {
    light: { eyebrow: 'text-gold-deep', title: 'text-navy', text: 'text-navy-soft' },
    dark: { eyebrow: 'text-gold-light', title: 'text-white', text: 'text-white/75' },
}

export default function SectionHeading({ id, eyebrow, title, description, tone = 'light', className = '' }) {
    const colors = tones[tone]

    return (
        <div className={className}>
            <p className={`mb-4 flex items-center gap-3 text-[0.95rem] font-semibold sm:text-base ${colors.eyebrow}`}>
                <SunMark />
                {eyebrow}
            </p>

            <h2
                id={id}
                className={`text-[length:clamp(1.9rem,3.8vw,3rem)] leading-[1.3] font-bold text-balance ${colors.title}`}
            >
                {title}
            </h2>

            {description && (
                <p className={`mt-4 max-w-xl text-base leading-[1.95] sm:text-[1.05rem] ${colors.text}`}>
                    {description}
                </p>
            )}
        </div>
    )
}
