import { ClipboardCheck, Compass, SlidersHorizontal } from 'lucide-react'
import { about } from '../data/content'
import SectionHeading from './SectionHeading'
import SunRays from './SunRays'
import Reveal from './Reveal'

// One icon per highlight, in the same order as `about.highlights` in content.js
const highlightIcons = [Compass, SlidersHorizontal, ClipboardCheck]

export default function About() {
    return (
        <section
            id="about"
            aria-labelledby="about-title"
            className="relative isolate overflow-clip bg-cream px-4 pt-12 pb-20 sm:px-8 lg:pt-20 lg:pb-28"
        >
            {/* Large faint sunrise watermark, the logo's sun at section scale */}
            <SunRays className="top-0 -end-40 -z-10 w-[34rem] text-gold/20 lg:-end-24 lg:w-[42rem]" />

            <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
                {/* Text side */}
                <Reveal>
                    <SectionHeading
                        id="about-title"
                        eyebrow={about.eyebrow}
                        title={about.title}
                        description={about.description}
                    />

                    <ol className="mt-10 grid gap-3 sm:grid-cols-3 sm:gap-4">
                        {about.highlights.map((item, index) => {
                            const Icon = highlightIcons[index] ?? Compass
                            return (
                                <li
                                    key={item}
                                    className="group flex items-center gap-4 rounded-2xl bg-white p-4 shadow-card ring-1 ring-navy/5 transition duration-300 hover:-translate-y-1 hover:shadow-card-hover sm:flex-col sm:items-start sm:gap-5 sm:p-5"
                                >
                                    <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-navy text-gold transition-colors duration-300 group-hover:bg-gold group-hover:text-navy">
                                        <Icon size={24} strokeWidth={1.75} aria-hidden="true" />
                                    </span>
                                    <span className="text-[0.95rem] leading-snug font-semibold text-navy sm:text-base sm:leading-relaxed">
                                        {item}
                                    </span>
                                </li>
                            )
                        })}
                    </ol>
                </Reveal>

                {/* Photo side: an arched frame, the shape of the doorway in the photo itself */}
                <Reveal delay={150} className="relative mx-auto w-full max-w-md lg:max-w-none">
                    {/* Offset outline arch */}
                    <div
                        aria-hidden="true"
                        className="absolute inset-0 translate-x-4 translate-y-4 rounded-t-full rounded-b-[2rem] border-2 border-dashed border-gold/60 sm:translate-x-5 sm:translate-y-5"
                    />
                    {/* Sun disc peeking out behind the arch */}
                    <div
                        aria-hidden="true"
                        className="absolute -top-5 -start-5 -z-10 size-24 rounded-full bg-gold/80 sm:size-28"
                    />

                    <div className="relative isolate aspect-[4/5] overflow-hidden rounded-t-full rounded-b-[2rem] bg-linear-to-br from-navy via-navy to-navy-soft shadow-card-hover lg:aspect-[5/6]">
                        <img
                            src={about.image.src}
                            alt={about.image.alt}
                            loading="lazy"
                            draggable={false}
                            onError={(event) => {
                                event.currentTarget.style.display = 'none'
                            }}
                            className="absolute inset-0 h-full w-full object-cover"
                        />
                    </div>
                </Reveal>
            </div>
        </section>
    )
}
