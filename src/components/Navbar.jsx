import { useEffect, useState } from 'react'
import { CalendarCheck, Menu, X } from 'lucide-react'
import { bookingCta, brand, navLinks } from '../data/content'
import useActiveSection from '../hooks/useActiveSection'

const SCROLL_THRESHOLD = 50
const DESKTOP_QUERY = '(min-width: 1024px)' // Tailwind "lg"
const SECTION_IDS = navLinks.map((link) => link.href.slice(1))

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const activeSection = useActiveSection(SECTION_IDS)

  // Transparent over the hero -> solid white after 50px of scroll
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > SCROLL_THRESHOLD)

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Close the mobile menu when the screen grows to desktop size
  useEffect(() => {
    const mediaQuery = window.matchMedia(DESKTOP_QUERY)
    const handleChange = (event) => {
      if (event.matches) setIsMenuOpen(false)
    }

    mediaQuery.addEventListener('change', handleChange)
    return () => mediaQuery.removeEventListener('change', handleChange)
  }, [])

  // Escape closes the menu, and page scroll is locked while it is open
  useEffect(() => {
    if (!isMenuOpen) return undefined

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setIsMenuOpen(false)
    }

    document.body.classList.add('overflow-hidden')
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.classList.remove('overflow-hidden')
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [isMenuOpen])

  const closeMenu = () => setIsMenuOpen(false)

  // Solid white after scrolling, and whenever the mobile menu is open
  const isSolid = isScrolled || isMenuOpen

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,box-shadow] duration-300 ${isSolid
        ? 'border-navy/10 bg-white/90 shadow-[0_2px_20px_rgba(16,41,77,0.08)] backdrop-blur-md'
        : 'border-transparent bg-white/0 shadow-none'
        }`}
    >
      {/* DOM order logo → nav → actions: in RTL the logo is on the right, the CTA on the left */}
      <div
        className={`flex h-[72px] w-full items-center justify-between px-4 transition-[height] duration-300 sm:px-6 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:px-10 ${isScrolled ? 'lg:h-[74px]' : 'lg:h-[88px]'}`}
      >        {/* Logo – on a white badge while the bar is transparent, so the artwork stays legible */}
        {/* Logo – transparent background. White version over the hero, original colors once the bar is white */}
        <a
          href="#home"
          aria-label={`${brand.name} – الصفحة الرئيسية`}
          onClick={closeMenu}
          className="relative inline-flex items-center justify-self-start"
        >
          <img
            src={brand.logo}
            alt={brand.logoAlt}
            width="801"
            height="702"
            className={`h-[56px] w-auto transition-[opacity,height] duration-300 ${isScrolled ? 'lg:h-[58px]' : 'lg:h-[68px]'} ${isSolid ? 'opacity-100' : 'opacity-0'
              }`}
          />
          <img
            src={brand.logoLight}
            alt=""
            aria-hidden="true"
            width="801"
            height="702"
            className={`absolute inset-0 h-full w-auto transition-opacity duration-300 ${isSolid ? 'opacity-0' : 'opacity-100'
              }`}
          />
        </a>

        {/* Links – centered on desktop, dropdown panel on mobile */}
        <nav
          id="primary-navigation"
          aria-label="التنقل الرئيسي"
          className={`absolute inset-x-0 top-full max-h-[calc(100dvh-72px)] overflow-y-auto border-t border-navy/10 bg-white px-4 pt-2 pb-6 shadow-[0_18px_30px_rgba(16,41,77,0.12)] transition-[opacity,translate,visibility] duration-300 sm:px-8 lg:visible lg:static lg:max-h-none lg:translate-y-0 lg:overflow-visible lg:border-0 lg:bg-transparent lg:p-0 lg:opacity-100 lg:shadow-none ${isMenuOpen ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-2 opacity-0'
            }`}
        >
          <ul className="flex flex-col lg:flex-row lg:items-center lg:gap-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={closeMenu}
                  aria-current={activeSection === link.href.slice(1) ? 'location' : undefined}
                  className={`relative block border-b border-navy/10 px-1 py-4 text-[1.05rem] font-medium text-navy transition-colors duration-300 max-lg:hover:bg-cream lg:border-0 lg:px-4 lg:py-2.5 lg:text-[0.97rem] lg:after:absolute lg:after:inset-x-4 lg:after:bottom-1 lg:after:h-0.5 lg:after:scale-x-0 lg:after:rounded-sm lg:after:bg-gold lg:after:transition-transform lg:after:duration-300 lg:hover:after:scale-x-100 lg:focus-visible:after:scale-x-100 lg:aria-[current=location]:after:scale-x-100 max-lg:aria-[current=location]:font-bold ${isSolid ? 'lg:text-navy' : 'lg:text-white'
                    }`}
                >
                  {link.label}
                </a>
              </li>
            ))}

            {/* CTA inside the mobile panel */}
            <li className="pt-5 lg:hidden">
              <a href={bookingCta.href} onClick={closeMenu} className="btn btn-gold w-full">
                <CalendarCheck size={20} aria-hidden="true" />
                {bookingCta.label}
              </a>
            </li>
          </ul>
        </nav>

        {/* Actions – left side in RTL */}
        <div className="flex items-center gap-2 justify-self-end">
          <a
            href={bookingCta.href}
            className="btn btn-gold min-h-11 px-6 py-2.5 text-[0.95rem] max-lg:hidden"
          >
            <CalendarCheck size={18} aria-hidden="true" />
            {bookingCta.label}
          </a>

          <button
            type="button"
            aria-expanded={isMenuOpen}
            aria-controls="primary-navigation"
            aria-label={isMenuOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
            onClick={() => setIsMenuOpen((open) => !open)}
            className={`inline-flex size-[46px] cursor-pointer items-center justify-center rounded-xl transition-colors duration-300 hover:bg-gold/15 lg:hidden ${isSolid ? 'text-navy' : 'text-white'
              }`}
          >
            {isMenuOpen ? <X size={26} aria-hidden="true" /> : <Menu size={26} aria-hidden="true" />}
          </button>
        </div>
      </div>
    </header>
  )
}