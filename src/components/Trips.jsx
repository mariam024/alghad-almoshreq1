import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { trips, tripsSection } from '../data/content'
import SectionHeading from './SectionHeading'
import TripCard from './TripCard'
import Reveal from './Reveal'

const INITIAL_COUNT = 3

export default function Trips() {
    const [expanded, setExpanded] = useState(false)
    const visibleTrips = expanded ? trips : trips.slice(0, INITIAL_COUNT)
    const hasMore = trips.length > INITIAL_COUNT

    const toggle = () => {
        // Going back to "show less": bring the section heading back into view
        if (expanded) {
            document.getElementById('trips')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }
        setExpanded((value) => !value)
    }

    return (
        <section
            id="trips"
            aria-labelledby="trips-title"
            className="bg-cream px-4 py-20 sm:px-8 lg:py-28"
        >
            <div className="mx-auto max-w-7xl">
                <Reveal>
                    <SectionHeading
                        className="mb-12 lg:mb-16"
                        id="trips-title"
                        eyebrow={tripsSection.eyebrow}
                        title={tripsSection.title}
                        description={tripsSection.description}
                    />
                </Reveal>

                <div id="trips-grid" className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
                    {visibleTrips.map((trip, index) => (
                        <Reveal key={trip.id} delay={(index % 3) * 110} className="h-full">
                            <TripCard trip={trip} priceNote={tripsSection.priceNote} cta={tripsSection.cta} />
                        </Reveal>
                    ))}
                </div>

                {hasMore && (
                    <div className="mt-14 flex justify-center">
                        <button
                            type="button"
                            onClick={toggle}
                            aria-expanded={expanded}
                            aria-controls="trips-grid"
                            className="inline-flex cursor-pointer items-center gap-2 rounded-full border-2 border-navy px-8 py-3.5 text-base font-bold text-navy transition duration-300 hover:-translate-y-0.5 hover:bg-navy hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                        >
                            {expanded ? 'عرض أقل' : 'عرض المزيد من الرحلات'}
                            <ChevronDown
                                size={20}
                                aria-hidden="true"
                                className={`transition-transform duration-300 ${expanded ? 'rotate-180' : ''}`}
                            />
                        </button>
                    </div>
                )}
            </div>
        </section>
    )
}
