import { ArrowLeft, Clock } from 'lucide-react'

const formatPrice = (value) => value.toLocaleString('en-US')

/*
  Boarding-pass card: photo on top, details below, and a perforated tear-line above the price.
  The notches are cut with circles that match the section background (bg-cream),
  so keep this card on a cream section or change `notch` below.
*/
const notch =
    'absolute top-0 size-5 -translate-y-1/2 rounded-full bg-cream shadow-[inset_0_1px_3px_rgba(16,41,77,0.12)]'

export default function TripCard({ trip, priceNote, cta }) {
    return (
        <article className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] bg-white shadow-card ring-1 ring-navy/5 transition duration-500 ease-out-soft hover:-translate-y-2 hover:shadow-card-hover">
            {/* Photo */}
            <div className="relative aspect-[4/3] shrink-0 overflow-hidden bg-linear-to-br from-navy to-navy-soft">
                <img
                    src={trip.image}
                    alt={trip.alt}
                    loading="lazy"
                    draggable={false}
                    onError={(event) => {
                        event.currentTarget.style.display = 'none'
                    }}
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out-soft group-hover:scale-105"
                />
                <div
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-navy-deep/70 to-transparent"
                />

                <span className="absolute top-4 start-4 rounded-full bg-white/95 px-3.5 py-1.5 text-xs font-semibold text-navy shadow-sm backdrop-blur-sm sm:text-[0.8rem]">
                    {trip.tag}
                </span>

                <span className="absolute bottom-4 start-4 inline-flex items-center gap-1.5 text-sm font-medium text-white">
                    <Clock size={16} aria-hidden="true" className="text-gold-light" />
                    {trip.duration}
                </span>
            </div>

            {/* Details */}
            <div className="flex flex-1 flex-col px-6 pt-6">
                <h3 className="text-2xl leading-snug font-bold text-navy sm:text-[1.65rem]">{trip.title}</h3>
                <p className="mt-2 flex-1 text-[0.95rem] leading-[1.95] text-navy-soft">{trip.description}</p>
            </div>

            {/* Tear-line + price + action */}
            <div className="relative mt-6">
                <span aria-hidden="true" className={`${notch} -start-2.5`} />
                <span aria-hidden="true" className={`${notch} -end-2.5`} />
                <div aria-hidden="true" className="mx-6 border-t-2 border-dashed border-navy/15" />

                <div className="flex items-center justify-between gap-4 px-6 pt-5 pb-6">
                    <p className="flex items-baseline gap-1.5 text-navy">
                        <span className="text-[1.6rem] leading-none font-bold tabular-nums">
                            {formatPrice(trip.price)}
                        </span>
                        <span className="text-sm font-semibold">ج.م</span>
                        <span className="text-xs text-navy-soft/80">/ {priceNote}</span>
                    </p>

                    <a
                        href={cta.href}
                        className="btn btn-navy group/cta min-h-11 shrink-0 gap-2 px-5 py-2.5 text-[0.95rem]"
                    >
                        {cta.label}
                        <ArrowLeft
                            size={17}
                            aria-hidden="true"
                            className="transition-transform duration-300 group-hover/cta:-translate-x-1"
                        />
                    </a>
                </div>
            </div>
        </article>
    )
}
