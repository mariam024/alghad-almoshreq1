import { Mail, Phone } from 'lucide-react'
import { brand, contact, footer, navLinks, socialLinks } from '../data/content'
import { socialIcons } from './SocialIcons'
import SunRays from './SunRays'
import WaveDivider from './WaveDivider'

const linkClass =
    'text-white/70 transition-colors duration-300 hover:text-gold-light focus-visible:text-gold-light'

export default function Footer() {
    const year = new Date().getFullYear()

    return (
        <footer className="relative isolate overflow-hidden bg-navy-deep pt-8 text-white">
            <WaveDivider position="top" className="text-cream" />
            <SunRays className="-bottom-1 -start-24 -z-10 w-[34rem] text-gold/10 lg:w-[46rem]" />

            <div className="mx-auto grid max-w-7xl gap-12 px-4 pt-20 pb-16 sm:px-8 md:grid-cols-2 lg:grid-cols-12 lg:gap-10">
                {/* Brand */}
                <div className="md:col-span-2 lg:col-span-5">
                    <a href="#home" aria-label={brand.name} className="inline-block">
                        <img src={brand.logoLight} alt={brand.logoAlt} className="h-20 w-auto" />
                    </a>
                    <p className="mt-5 max-w-md text-[0.95rem] leading-[1.95] text-white/70">
                        {footer.description}
                    </p>
                </div>

                {/* Navigation */}
                <nav aria-label={footer.linksTitle} className="lg:col-span-3 lg:ps-6">
                    <h2 className="mb-5 text-lg font-bold text-white">{footer.linksTitle}</h2>
                    <ul className="grid gap-3">
                        {navLinks.map((link) => (
                            <li key={link.href}>
                                <a href={link.href} className={linkClass}>
                                    {link.label}
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>

                {/* Contact basics + social */}
                <div className="lg:col-span-4">
                    <h2 className="mb-5 text-lg font-bold text-white">{footer.contactTitle}</h2>
                    <ul className="grid gap-3">
                        <li>
                            <a href={contact.phone.href} className={`${linkClass} inline-flex items-center gap-3`}>
                                <Phone size={18} aria-hidden="true" className="text-gold" />
                                <span dir="ltr">{contact.phone.display}</span>
                            </a>
                        </li>
                        <li>
                            <a href={contact.email.href} className={`${linkClass} inline-flex items-center gap-3`}>
                                <Mail size={18} aria-hidden="true" className="text-gold" />
                                <span dir="ltr">{contact.email.display}</span>
                            </a>
                        </li>
                    </ul>

                    <h2 className="mt-8 mb-4 text-lg font-bold text-white">{footer.socialTitle}</h2>
                    <ul className="flex gap-3">
                        {socialLinks.map(({ id, label, href }) => {
                            const Icon = socialIcons[id]
                            return (
                                <li key={id}>
                                    <a
                                        href={href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={label}
                                        className="flex size-11 items-center justify-center rounded-full border border-white/20 text-white transition duration-300 hover:-translate-y-0.5 hover:border-gold hover:bg-gold hover:text-navy"
                                    >
                                        <Icon size={20} />
                                    </a>
                                </li>
                            )
                        })}
                    </ul>
                </div>
            </div>

            <div className="border-t border-gold/20">
                <p className="mx-auto max-w-7xl px-4 py-6 text-center text-sm text-white/60 sm:px-8">
                    © {year} {brand.name}. {footer.rights}
                </p>
            </div>
        </footer>
    )
}