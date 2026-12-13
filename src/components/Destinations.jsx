import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { destinations, destinationsSection } from '../data/content'
import SectionHeading from './SectionHeading'
import DestinationCard from './DestinationCard'
import SunRays from './SunRays'
import WaveDivider from './WaveDivider'
import Reveal from './Reveal'

const EDGE_TOLERANCE = 4 // px
const CARD_GAP = 20 // matches gap-5

const arrowClass =
    'flex size-12 items-center justify-center rounded-full border border-white/25 text-white transition duration-300 hover:border-gold hover:bg-gold hover:text-navy disabled:pointer-events-none disabled:opacity-30'

export default function Destinations() {
    const trackRef = useRef(null)
    const drag = useRef({ active: false, startX: 0, startScroll: 0 })
    const [isDragging, setIsDragging] = useState(false)
    const [edges, setEdges] = useState({ atStart: true, atEnd: false })
    const [progress, setProgress] = useState(0)

    // Enable / disable the arrows and update the progress bar (works in RTL too)
    const updateEdges = useCallback(() => {
        const track = trackRef.current
        if (!track) return
        const offset = Math.abs(track.scrollLeft)
        const max = track.scrollWidth - track.clientWidth
        setEdges({
            atStart: offset <= EDGE_TOLERANCE,
            atEnd: offset + track.clientWidth >= track.scrollWidth - EDGE_TOLERANCE,
        })
        setProgress(max > 0 ? Math.min(1, offset / max) : 0)
    }, [])

    useEffect(() => {
        updateEdges()
        window.addEventListener('resize', updateEdges)
        return () => window.removeEventListener('resize', updateEdges)
    }, [updateEdges])

    // direction: 1 = next (reading direction), -1 = previous
    const scrollByCard = (direction) => {
        const track = trackRef.current
        if (!track) return
        const isRtl = getComputedStyle(track).direction === 'rtl'
        const card = track.firstElementChild
        const step = card ? card.getBoundingClientRect().width + CARD_GAP : track.clientWidth * 0.8
        track.scrollBy({ left: direction * (isRtl ? -1 : 1) * step, behavior: 'smooth' })
    }

    // Mouse drag (touch swiping is native)
    const handlePointerDown = (event) => {
        if (event.pointerType !== 'mouse' || event.button !== 0) return
        const track = trackRef.current
        drag.current = { active: true, startX: event.clientX, startScroll: track.scrollLeft }
        track.setPointerCapture(event.pointerId)
        setIsDragging(true)
    }

    const handlePointerMove = (event) => {
        if (!drag.current.active) return
        const { startX, startScroll } = drag.current
        trackRef.current.scrollLeft = startScroll - (event.clientX - startX)
    }

    const endDrag = () => {
        if (!drag.current.active) return
        drag.current.active = false
        setIsDragging(false)
    }

    return (
        <section
            id="destinations"
            aria-labelledby="destinations-title"
            className="relative isolate overflow-hidden bg-navy pt-24 pb-28 text-white lg:pt-32 lg:pb-36"
        >
            <SunRays className="-top-8 -end-20 -z-10 w-[36rem] rotate-0 text-gold/15 lg:-end-10 lg:w-[52rem]" />

            <div className="mx-auto max-w-7xl px-4 sm:px-8">
                <Reveal>
                    <SectionHeading
                        className="mb-10 sm:mb-14"
                        id="destinations-title"
                        tone="dark"
                        eyebrow={destinationsSection.eyebrow}
                        title={destinationsSection.title}
                        description={destinationsSection.description}
                    />
                </Reveal>
            </div>

            {/* The scroller runs off the screen edge; its padding lines the first card up with the heading */}
            <div
                ref={trackRef}
                role="region"
                aria-roledescription="carousel"
                aria-label="الوجهات السياحية"
                onScroll={updateEdges}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={endDrag}
                onPointerCancel={endDrag}
                className={`track-gutter flex items-start gap-5 overflow-x-auto pt-2 pb-14 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${isDragging
                        ? 'cursor-grabbing snap-none scroll-auto'
                        : 'cursor-grab snap-x snap-mandatory scroll-smooth'
                    }`}
            >
                {destinations.map((destination, index) => (
                    // Every second card is dropped a little: a gentle rhythm instead of a flat row
                    <div key={destination.id} className="shrink-0 snap-start even:mt-8 lg:even:mt-12">
                        <DestinationCard {...destination} index={index} />
                    </div>
                ))}
            </div>

            {/* Progress + arrows, kept off the photos */}
            <div className="mx-auto flex max-w-7xl items-center gap-6 px-4 sm:px-8">
                <div
                    aria-hidden="true"
                    className="h-0.5 flex-1 overflow-hidden rounded-full bg-white/15"
                >
                    <div
                        className="h-full rounded-full bg-gold transition-[width] duration-300"
                        style={{ width: `${Math.max(8, progress * 100)}%` }}
                    />
                </div>
                <div className="flex gap-3">
                    <button
                        type="button"
                        aria-label="الوجهة السابقة"
                        onClick={() => scrollByCard(-1)}
                        disabled={edges.atStart}
                        className={arrowClass}
                    >
                        <ArrowRight size={20} aria-hidden="true" />
                    </button>
                    <button
                        type="button"
                        aria-label="الوجهة التالية"
                        onClick={() => scrollByCard(1)}
                        disabled={edges.atEnd}
                        className={arrowClass}
                    >
                        <ArrowLeft size={20} aria-hidden="true" />
                    </button>
                </div>
            </div>

            <WaveDivider className="text-cream" />
        </section>
    )
}
