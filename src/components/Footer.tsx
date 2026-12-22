import {
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Sparkles,
} from 'lucide-react'
import { navLinks, site } from '../data/site'

type SocialLink = { label: string; href: string }

const programmes = [
  'Python Programming',
  'AI & Machine Learning',
  'Robotics & IoT',
  'AI Training for Educators',
]

export default function Footer() {
  const year = new Date().getFullYear()
  const email = site.email.trim()
  const phone = site.phone.trim()
  const whatsapp = site.whatsapp.trim()

  // Optional: add a "social" list to site.ts when your accounts exist.
  const social: SocialLink[] = (site as unknown as { social?: SocialLink[] }).social ?? []

  const linkClass = 'transition-colors hover:text-electric'

  return (
    <footer className="relative overflow-hidden bg-midnight-deep text-snow">
      <div className="h-px bg-linear-to-r from-transparent via-electric to-transparent" />
      <div className="bg-grid absolute inset-0 opacity-40" />

      <div className="relative mx-auto max-w-6xl px-5 pt-14 pb-8 sm:px-6">
        <div className="rounded-2xl border border-white/10 bg-linear-to-r from-electric/15 to-innovation/20 p-6 sm:flex sm:items-center sm:justify-between sm:gap-6 sm:p-8">
          <div>
            <h3 className="font-display text-xl font-semibold sm:text-2xl">
              Be part of what we are building
            </h3>
            <p className="mt-1 text-sm text-snow/70 sm:text-base">
              Students, parents, teachers and schools are welcome to get in touch.
            </p>
          </div>
          <a
            href="#contact"
            className="group mt-5 inline-flex shrink-0 items-center gap-2 rounded-full bg-linear-to-r from-electric to-innovation px-7 py-3.5 text-base font-semibold text-white shadow-lg shadow-innovation/30 transition-transform hover:scale-105 sm:mt-0"
          >
            Contact Us
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </a>
        </div>

        <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.2fr]">
          <div>
            <a href="#top" className="inline-flex items-center gap-3" aria-label={`${site.name} home`}>
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-linear-to-br from-electric to-innovation shadow-lg shadow-innovation/30">
                <Sparkles className="h-5 w-5 text-white" />
              </span>
              <span className="leading-none">
                <span className="block font-display text-xl font-bold">{site.shortName}</span>
                <span className="mt-1 block text-[0.65rem] font-semibold tracking-[0.28em] text-electric uppercase">
                  Learning Labs
                </span>
              </span>
            </a>
            <p className="mt-4 font-display text-base font-medium text-gradient">
              {site.tagline}
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-snow/65">
              A newly established, AI-first EdTech and innovation company based
              in {site.location}, currently in its planning and development
              stage.
            </p>

            {social.length > 0 && (
              <ul className="mt-5 flex flex-wrap gap-2">
                {social.map(({ label, href }) => (
                  <li key={label}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3.5 py-1.5 text-sm text-snow/80 transition-colors hover:border-electric hover:text-electric"
                    >
                      {label}
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div>
            <h3 className="text-sm font-semibold tracking-widest text-electric uppercase">
              Explore
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-3 text-sm text-snow/75 lg:grid-cols-1">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className={linkClass}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold tracking-widest text-electric uppercase">
              Planned Programmes
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-snow/75">
              {programmes.map((name) => (
                <li key={name}>
                  <a href="#courses" className={linkClass}>
                    {name}
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs text-snow/50">
              All programmes are coming soon.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold tracking-widest text-electric uppercase">
              Contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-snow/75">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-electric" />
                {site.location}
              </li>
              {email && (
                <li className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-electric" />
                  <a href={`mailto:${email}`} className={`break-all ${linkClass}`}>
                    {email}
                  </a>
                </li>
              )}
              {phone && (
                <li className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-electric" />
                  <a href={`tel:${phone.replace(/\s/g, '')}`} className={linkClass}>
                    {phone}
                  </a>
                </li>
              )}
              {whatsapp && (
                <li className="flex items-start gap-3">
                  <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-electric" />
                  <a
                    href={`https://wa.me/${whatsapp.replace(/\D/g, '')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkClass}
                  >
                    WhatsApp: {whatsapp}
                  </a>
                </li>
              )}
            </ul>
            <a
              href="#contact"
              className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-sm font-semibold text-snow transition-colors hover:border-electric hover:text-electric"
            >
              Register Your Interest
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row">
          <div className="text-center sm:text-left">
            <p className="text-sm text-snow/55">
              © {year} {site.name}. All rights reserved.
            </p>
            <p className="mt-1 text-xs text-snow/40">
              Our programmes and services are in planning and development.
            </p>
          </div>
          <a
            href="#top"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-sm text-snow/80 transition-colors hover:border-electric hover:text-electric"
          >
            Back to top
            <ArrowUp className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  )
}