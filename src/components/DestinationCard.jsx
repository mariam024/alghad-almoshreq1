import { MapPin } from 'lucide-react'

export default function DestinationCard({ name, country, image, alt, index, position = 'center' }) {
    return (
        <article className="group relative aspect-[3/4] w-[68vw] max-w-72 shrink-0 snap-start overflow-hidden rounded-[1.75rem] bg-linear-to-br from-navy-soft to-navy-deep shadow-[0_18px_40px_-12px_rgba(0,0,0,0.55)] ring-1 ring-white/10 transition duration-500 ease-out-soft hover:-translate-y-2 hover:ring-gold/50 sm:w-72 lg:w-80 lg:max-w-none">
            <img
                src={image}
                alt={alt}
                loading="lazy"
                draggable={false}
                onError={(event) => {
                    event.currentTarget.style.display = 'none'
                }}
                style={{ objectPosition: position }}
                className="absolute inset-0 h-full w-full object-cover select-none transition-transform duration-700 ease-out-soft group-hover:scale-110"
            />

            {/* Dark gradient keeps the text readable on any photo */}
            <div
                aria-hidden="true"
                className="absolute inset-0 bg-linear-to-t from-navy-deep/90 via-navy-deep/15 to-transparent"
            />

            {/* Running number: tells you how many places there are and where you are in the list */}
            <span
                aria-hidden="true"
                dir="ltr"
                className="absolute top-4 start-4 flex h-9 min-w-9 items-center justify-center rounded-full bg-white/15 px-2.5 text-sm font-semibold text-white tabular-nums backdrop-blur-md"
            >
                {String(index + 1).padStart(2, '0')}
            </span>

            <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                <h3 className="text-2xl leading-tight font-bold text-white sm:text-[1.65rem]">{name}</h3>
                <p className="mt-1.5 flex items-center gap-1.5 text-sm font-medium text-gold-light">
                    <MapPin size={15} aria-hidden="true" />
                    {country}
                </p>
                <span
                    aria-hidden="true"
                    className="mt-4 block h-0.5 w-8 rounded-sm bg-gold transition-all duration-500 ease-out-soft group-hover:w-full"
                />
            </div>
        </article>
    )
}
