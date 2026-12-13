import { ArrowLeft, Plane } from 'lucide-react'
import { hero } from '../data/content'
import HeroBackground from './HeroBackground'
import SunMark from './SunMark'
import WaveDivider from './WaveDivider'

// Shared entrance: one staggered sequence on load
const rise = 'opacity-0 animate-hero-rise'

export default function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-svh items-start overflow-hidden bg-navy px-4 pt-32 pb-32 sm:px-8 lg:items-center lg:pt-24 lg:pb-44"
    >
      {/* Layers: illustrated dawn scene → text-side scrim → navbar fade → flight path */}
      <HeroBackground />

      {/*
        The scrim only darkens where the words sit (the reading-start side), so the sunrise,
        pyramids and Nile keep their real colours instead of being flattened by one big overlay.
      */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-20 bg-linear-to-b from-navy/80 via-navy/35 to-transparent lg:bg-linear-to-l lg:from-navy/85 lg:via-navy/45 lg:to-transparent lg:to-65%"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 -z-20 h-36 bg-linear-to-b from-navy/70 to-transparent"
      />

      {/* Flight path – the airplane trail from the logo */}
      <svg
        viewBox="0 0 600 400"
        fill="none"
        aria-hidden="true"
        focusable="false"
        className="pointer-events-none absolute end-0 bottom-16 -z-10 hidden h-auto w-[34vw] max-w-[520px] animate-hero-fade opacity-0 drop-shadow-[0_2px_8px_rgba(16,41,77,0.55)] md:block lg:bottom-20"
      >
        <path
          d="M0 390 C150 390 250 310 330 205 S490 45 556 44"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeDasharray="2 12"
          className="animate-hero-dash stroke-gold opacity-80"
        />
        <circle cx="0" cy="390" r="5" className="fill-gold opacity-80" />
        <Plane x="548" y="14" width="38" height="38" strokeWidth="1.5" className="stroke-gold" />
      </svg>

      <div className="relative mx-auto w-full max-w-7xl">
        <div className="max-w-xl text-start lg:max-w-[40rem]">
          <p
            className={`${rise} mb-6 inline-flex items-center gap-3 rounded-full border border-gold/40 bg-navy/40 py-2 ps-4 pe-5 text-[0.9rem] font-medium text-gold-light backdrop-blur-sm [animation-delay:150ms] sm:text-[0.95rem]`}
          >
            <SunMark size={22} />
            {hero.eyebrow}
          </p>

          <h1
            id="hero-title"
            className={`${rise} mb-6 text-[length:clamp(2.3rem,4.8vw,3.75rem)] leading-[1.25] font-bold text-balance text-white [animation-delay:300ms]`}
          >
            {hero.titleLead}
            <span className="mt-1 block text-gold">{hero.titleAccent}</span>
          </h1>

          <p
            className={`${rise} mb-10 max-w-md text-pretty text-[length:clamp(1rem,1.5vw,1.15rem)] leading-[2] font-normal text-white/90 [animation-delay:450ms]`}
          >
            {hero.description}
          </p>

          <div className={`${rise} [animation-delay:600ms]`}>
            <a href={hero.primaryCta.href} className="btn btn-gold group w-full sm:w-auto sm:min-w-56">
              {hero.primaryCta.label}
              <ArrowLeft
                size={20}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:-translate-x-1"
              />
            </a>
          </div>
        </div>
      </div>

      {/* Dune-shaped edge: the hero flows into the cream About section instead of cutting off */}
      <WaveDivider className="text-cream" />
    </section>
  )
}
