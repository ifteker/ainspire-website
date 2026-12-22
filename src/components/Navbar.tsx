import { useEffect, useState } from 'react'
import { ArrowRight, Menu, Sparkles, X } from 'lucide-react'
import { navLinks, site } from '../data/site'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('')

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 16)
      if (window.scrollY < 200) setActive('')
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Highlight the menu link of the section that is currently in view.
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return

    const targets = navLinks
      .map((link) => document.querySelector<HTMLElement>(link.href))
      .filter((el): el is HTMLElement => el !== null)

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`)
        })
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )

    targets.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  // Close the mobile menu with the Escape key.
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-300 ${
        scrolled || open
          ? 'border-white/10 bg-midnight/90 shadow-lg shadow-black/20 backdrop-blur-md'
          : 'border-transparent bg-transparent'
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-6">
        <a
          href="#top"
          onClick={() => setOpen(false)}
          className="group flex items-center gap-3"
          aria-label={`${site.name} home`}
        >
          <span className="relative">
            <span className="absolute inset-0 rounded-xl bg-linear-to-br from-electric to-innovation opacity-50 blur-md" />
            <span className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-linear-to-br from-electric to-innovation shadow-lg shadow-innovation/30 transition-transform duration-300 group-hover:scale-105">
              <Sparkles className="h-5 w-5 text-white" />
            </span>
          </span>
          <span className="leading-none">
            <span className="block font-display text-xl font-bold text-snow">
              {site.shortName}
            </span>
            <span className="mt-1 block text-[0.65rem] font-semibold tracking-[0.28em] text-electric uppercase">
              Learning Labs
            </span>
          </span>
        </a>

        <ul className="hidden items-center gap-1 xl:flex">
          {navLinks.map((link) => {
            const isActive = active === link.href
            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  aria-current={isActive ? 'true' : undefined}
                  className={`group relative block rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
                    isActive ? 'text-electric' : 'text-snow/80 hover:text-snow'
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute inset-x-3.5 -bottom-0.5 h-0.5 origin-left rounded-full bg-linear-to-r from-electric to-innovation transition-transform duration-300 ${
                      isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                    }`}
                  />
                </a>
              </li>
            )
          })}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href="#contact"
            className="hidden items-center gap-2 rounded-full bg-linear-to-r from-electric to-innovation px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-innovation/30 transition-transform hover:scale-105 sm:inline-flex"
          >
            Contact Us
            <ArrowRight className="h-4 w-4" />
          </a>

          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-snow transition-colors hover:bg-white/10 xl:hidden"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      <div
        id="mobile-menu"
        aria-hidden={!open}
        className={`grid transition-[grid-template-rows] duration-300 ease-out xl:hidden ${
          open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
        }`}
      >
        <div className="overflow-hidden">
          <div className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-white/10">
            <ul className="mx-auto grid max-w-6xl gap-1 px-5 py-4 sm:grid-cols-2 sm:px-6">
              {navLinks.map((link) => {
                const isActive = active === link.href
                return (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      tabIndex={open ? 0 : -1}
                      onClick={() => setOpen(false)}
                      className={`flex min-h-12 items-center justify-between rounded-xl px-4 text-base font-medium transition-colors ${
                        isActive
                          ? 'bg-white/10 text-electric'
                          : 'text-snow/90 hover:bg-white/5 hover:text-electric'
                      }`}
                    >
                      {link.label}
                      <ArrowRight className="h-4 w-4 opacity-50" />
                    </a>
                  </li>
                )
              })}
            </ul>
            <div className="mx-auto max-w-6xl px-5 pb-5 sm:px-6">
              <a
                href="#contact"
                tabIndex={open ? 0 : -1}
                onClick={() => setOpen(false)}
                className="flex min-h-12 items-center justify-center gap-2 rounded-full bg-linear-to-r from-electric to-innovation px-6 text-base font-semibold text-white shadow-lg shadow-innovation/30"
              >
                Contact Us
                <ArrowRight className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}