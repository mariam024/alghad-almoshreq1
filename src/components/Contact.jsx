import { Mail, MapPin, Phone } from 'lucide-react'
import { contact, socialLinks } from '../data/content'
import { socialIcons } from './SocialIcons'
import ContactCard from './ContactCard'
import PhoneCard from './PhoneCard'
import SectionHeading from './SectionHeading'
import SunRays from './SunRays'
import Reveal from './Reveal'

const WhatsAppIcon = socialIcons.whatsapp
const profiles = socialLinks.filter((link) => link.id === 'facebook' || link.id === 'instagram')

export default function Contact() {
    return (
        <section
            id="contact"
            aria-labelledby="contact-title"
            className="bg-cream px-4 pt-6 pb-28 sm:px-8 lg:pb-36"
        >
            <Reveal className="relative isolate mx-auto grid max-w-7xl gap-12 overflow-hidden rounded-[2rem] bg-navy p-7 sm:p-10 lg:grid-cols-5 lg:gap-14 lg:rounded-[2.5rem] lg:p-14">
                {/* The logo's sun, rising from the card's top corner */}
                <SunRays className="-top-2 -end-16 -z-10 w-[30rem] text-gold/20 lg:-end-8 lg:w-[38rem]" />

                {/* Intro + main actions */}
                <div className="flex flex-col lg:col-span-2">
                    <SectionHeading
                        id="contact-title"
                        tone="dark"
                        eyebrow={contact.eyebrow}
                        title={contact.title}
                        description={contact.description}
                    />

                    <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
                        <a
                            href={contact.primaryCta.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-gold"
                        >
                            <WhatsAppIcon size={20} />
                            {contact.primaryCta.label}
                        </a>
                        <a href={contact.secondaryCta.href} className="btn btn-outline-light">
                            <Phone size={20} aria-hidden="true" />
                            {contact.secondaryCta.label}
                        </a>
                    </div>
                </div>

                {/* Contact details as one panel: phone, email, address, then social links */}
                <ul className="grid content-center divide-y divide-white/10 self-center overflow-hidden rounded-3xl bg-navy-deep ring-1 ring-white/10 lg:col-span-3">
                    <li>
                        <PhoneCard label={contact.phone.label} phone={contact.phone} whatsapp={contact.whatsapp} />
                    </li>
                    <li>
                        <ContactCard
                            icon={Mail}
                            label={contact.email.label}
                            value={contact.email.display}
                            href={contact.email.href}
                            ltr
                        />
                    </li>
                    <li>
                        <ContactCard icon={MapPin} label={contact.address.label} value={contact.address.display} />
                    </li>
                    <li className="flex items-center justify-between gap-4 px-5 py-5 sm:px-6">
                        <p className="text-base font-semibold text-white">{contact.socialTitle}</p>
                        <ul className="flex gap-3">
                            {profiles.map(({ id, label, href }) => {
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
                    </li>
                </ul>
            </Reveal>
        </section>
    )
}
