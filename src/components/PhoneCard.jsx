import { Phone } from 'lucide-react'
import { socialIcons } from './SocialIcons'

// One row for the phone number: tapping the number calls, the gold button opens WhatsApp.
export default function PhoneCard({ label, phone, whatsapp }) {
    const WhatsAppIcon = socialIcons.whatsapp

    return (
        <div className="group flex h-full items-center gap-3 px-4 py-5 transition-colors duration-300 hover:bg-white/[0.06] sm:gap-4 sm:px-6">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-gold/15 sm:size-12 text-gold-light">
                <Phone size={22} aria-hidden="true" />
            </span>

            <a href={phone.href} className="min-w-0 flex-1">
                <span className="block text-sm text-white/60">{label}</span>
                <span dir="ltr" className="mt-0.5 block text-end text-[0.95rem] font-semibold whitespace-nowrap text-white sm:text-base">
                    {phone.display}
                </span>
            </a>

            <a
                href={whatsapp.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="تواصل عبر واتساب"
                className="flex size-11 shrink-0 items-center justify-center rounded-full bg-gold text-navy transition duration-300 hover:-translate-y-0.5 hover:bg-gold-light"
            >
                <WhatsAppIcon size={20} />
            </a>
        </div>
    )
}
