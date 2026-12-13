import { ArrowUpLeft } from 'lucide-react'

// A single row inside the contact panel (rows are separated by the panel's dividers, not by boxes).
export default function ContactCard({ icon: Icon, label, value, href, external = false, ltr = false }) {
    const isLink = Boolean(href)
    const Wrapper = isLink ? 'a' : 'div'
    const linkProps = isLink
        ? { href, ...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {}) }
        : {}

    return (
        <Wrapper
            {...linkProps}
            className={`group flex h-full items-center gap-3 px-4 py-5 transition-colors duration-300 sm:gap-4 sm:px-6 ${isLink ? 'hover:bg-white/[0.06]' : ''
                }`}
        >
            <span
                className={`flex size-11 shrink-0 items-center justify-center rounded-full bg-gold/15 text-gold-light transition-colors sm:size-12 duration-300 ${isLink ? 'group-hover:bg-gold group-hover:text-navy' : ''
                    }`}
            >
                <Icon size={22} aria-hidden="true" />
            </span>

            <span className="min-w-0 flex-1">
                <span className="block text-sm text-white/60">{label}</span>
                <span
                    dir={ltr ? 'ltr' : undefined}
                    className={`mt-0.5 block text-[0.9rem] font-semibold [overflow-wrap:anywhere] sm:text-base text-white ${ltr ? 'text-end' : ''
                        }`}
                >
                    {value}
                </span>
            </span>

            {isLink && (
                <ArrowUpLeft
                    size={18}
                    aria-hidden="true"
                    className="hidden shrink-0 text-white/30 transition duration sm:block-300 group-hover:-translate-y-0.5 group-hover:-translate-x-0.5 group-hover:text-gold"
                />
            )}
        </Wrapper>
    )
}
