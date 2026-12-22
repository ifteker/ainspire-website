import { ArrowRight, Clock } from 'lucide-react'
import Reveal from './Reveal'

function CodeArt() {
  return (
    <svg viewBox="0 0 320 150" className="h-full w-full" aria-hidden="true">
      <rect x="50" y="22" width="220" height="106" rx="12" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.18)" />
      <circle cx="68" cy="38" r="4" fill="#38BDF8" />
      <circle cx="82" cy="38" r="4" fill="#8B5CF6" />
      <circle cx="96" cy="38" r="4" fill="rgba(255,255,255,0.35)" />
      <rect x="68" y="58" width="70" height="7" rx="3.5" fill="#38BDF8" />
      <rect x="146" y="58" width="48" height="7" rx="3.5" fill="rgba(255,255,255,0.35)" />
      <rect x="84" y="76" width="96" height="7" rx="3.5" fill="#8B5CF6" />
      <rect x="84" y="94" width="58" height="7" rx="3.5" fill="rgba(255,255,255,0.35)" />
      <rect x="150" y="94" width="44" height="7" rx="3.5" fill="#38BDF8" />
      <rect x="68" y="112" width="40" height="7" rx="3.5" fill="rgba(255,255,255,0.35)" />
      <text x="244" y="108" fontSize="30" fontWeight="700" fill="#38BDF8" opacity="0.5" fontFamily="monospace">
        {'{ }'}
      </text>
    </svg>
  )
}

function CircuitArt() {
  return (
    <svg viewBox="0 0 320 150" className="h-full w-full" aria-hidden="true">
      <g stroke="#38BDF8" strokeWidth="2" fill="none" opacity="0.7" strokeLinecap="round" strokeLinejoin="round">
        <path d="M130 62 H88 V34 H52" />
        <path d="M130 75 H60" />
        <path d="M130 88 H88 V116 H52" />
        <path d="M190 62 H232 V34 H268" />
        <path d="M190 75 H260" />
        <path d="M190 88 H232 V116 H268" />
      </g>
      <g fill="#8B5CF6">
        <circle cx="52" cy="34" r="5" />
        <circle cx="60" cy="75" r="5" />
        <circle cx="52" cy="116" r="5" />
        <circle cx="268" cy="34" r="5" />
        <circle cx="260" cy="75" r="5" />
        <circle cx="268" cy="116" r="5" />
      </g>
      <rect x="130" y="45" width="60" height="60" rx="10" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.3)" />
      <rect x="144" y="59" width="32" height="32" rx="6" fill="#38BDF8" opacity="0.85" />
      <circle cx="160" cy="75" r="6" fill="#101D35" />
    </svg>
  )
}

function ClassroomArt() {
  return (
    <svg viewBox="0 0 320 150" className="h-full w-full" aria-hidden="true">
      <rect x="60" y="14" width="200" height="82" rx="10" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.2)" />
      <rect x="78" y="30" width="64" height="8" rx="4" fill="#38BDF8" />
      <rect x="78" y="48" width="110" height="6" rx="3" fill="rgba(255,255,255,0.35)" />
      <rect x="78" y="62" width="90" height="6" rx="3" fill="rgba(255,255,255,0.35)" />
      <rect x="78" y="76" width="60" height="6" rx="3" fill="rgba(255,255,255,0.35)" />
      <text x="226" y="70" fontSize="34" fontWeight="700" fill="#8B5CF6" opacity="0.85" textAnchor="middle" fontFamily="sans-serif">
        AI
      </text>
      {[100, 160, 220].map((x) => (
        <g key={x}>
          <circle cx={x} cy="116" r="8" fill="#38BDF8" opacity="0.9" />
          <rect x={x - 12} y="127" width="24" height="14" rx="7" fill="#8B5CF6" opacity="0.8" />
        </g>
      ))}
    </svg>
  )
}

function AppArt() {
  return (
    <svg viewBox="0 0 320 150" className="h-full w-full" aria-hidden="true">
      <rect x="48" y="20" width="224" height="110" rx="12" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.2)" />
      <rect x="48" y="20" width="224" height="22" rx="12" fill="rgba(255,255,255,0.08)" />
      <circle cx="64" cy="31" r="3.5" fill="#38BDF8" />
      <circle cx="76" cy="31" r="3.5" fill="#8B5CF6" />
      <circle cx="88" cy="31" r="3.5" fill="rgba(255,255,255,0.35)" />
      {[
        { x: 70, h: 26, c: '#38BDF8' },
        { x: 92, h: 44, c: '#8B5CF6' },
        { x: 114, h: 34, c: '#38BDF8' },
        { x: 136, h: 58, c: '#8B5CF6' },
      ].map(({ x, h, c }) => (
        <rect key={x} x={x} y={116 - h} width="14" height={h} rx="4" fill={c} />
      ))}
      <circle cx="214" cy="80" r="24" fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="9" />
      <circle
        cx="214"
        cy="80"
        r="24"
        fill="none"
        stroke="#8B5CF6"
        strokeWidth="9"
        strokeLinecap="round"
        strokeDasharray="105 151"
        transform="rotate(-90 214 80)"
      />
    </svg>
  )
}

const divisions = [
  {
    art: CodeArt,
    number: '01',
    title: 'AI & Python Academy',
    status: 'Planned',
    tint: 'bg-linear-to-br from-electric/25 to-innovation/20',
    text: 'Structured Python, Artificial Intelligence and Machine Learning programmes for students of Classes 8–12.',
    focus: ['Python', 'AI & Machine Learning', 'Classes 8–12'],
    note: 'Courses and curriculum are under development.',
    href: '#courses',
    cta: 'View planned courses',
  },
  {
    art: CircuitArt,
    number: '02',
    title: 'Robotics & IoT Lab',
    status: 'Coming Soon',
    tint: 'bg-linear-to-br from-innovation/25 to-electric/15',
    text: 'Hands-on robotics and electronics learning with Arduino, sensors and microcontrollers.',
    focus: ['Arduino & sensors', 'Automation & IoT', 'Student projects'],
    note: 'Lab setup and workshops are planned. Launching soon.',
    href: '#courses',
    cta: 'View planned courses',
  },
  {
    art: ClassroomArt,
    number: '03',
    title: 'School & Educator Solutions',
    status: 'Coming Soon',
    tint: 'bg-linear-to-tr from-electric/20 to-innovation/25',
    text: 'Support for schools and teachers as they bring AI and technology into education.',
    focus: ['School AI workshops', 'Teacher training', 'Curriculum support'],
    note: 'School partnerships are coming soon.',
    href: '#schools',
    cta: 'See school plans',
  },
  {
    art: AppArt,
    number: '04',
    title: 'AI Products & Software',
    status: 'Under Development',
    tint: 'bg-linear-to-bl from-innovation/20 to-electric/25',
    text: 'Educational software and AI-powered learning tools that we plan to build.',
    focus: ['Learning apps', 'Assessment & analytics', 'School software'],
    note: 'A future division, currently under development.',
    href: '#innovation',
    cta: 'See our technology focus',
  },
]

export default function Divisions() {
  return (
    <section
      id="divisions"
      className="relative overflow-hidden bg-midnight-deep py-20 text-snow sm:py-28"
    >
      <div className="bg-grid absolute inset-0 opacity-60" />
      <div className="absolute top-1/3 -left-32 h-80 w-80 rounded-full bg-innovation/15 blur-3xl" />
      <div className="absolute -right-32 bottom-1/4 h-80 w-80 rounded-full bg-electric/10 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold tracking-widest text-electric uppercase">
            What We Are Building
          </p>
          <h2 className="mt-3 text-3xl font-bold text-balance sm:text-4xl">
            Four focus areas, one mission
          </h2>
          <p className="mt-4 text-base leading-relaxed text-snow/70 sm:text-lg">
            AInspire Learning Labs is a newly established EdTech venture, now in
            its planning and development stage. These are the four divisions we
            are building.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2">
          {divisions.map(
            (
              { art: Art, number, title, status, tint, text, focus, note, href, cta },
              index,
            ) => (
              <Reveal key={title} delay={index * 120} className="h-full">
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/5 transition-all duration-300 hover:-translate-y-1.5 hover:border-electric/50 hover:bg-white/10 hover:shadow-2xl hover:shadow-electric/10">
                  <div className={`relative h-40 overflow-hidden ${tint}`}>
                    <div className="bg-grid absolute inset-0 opacity-50" />
                    <div className="relative h-full p-3 transition-transform duration-500 group-hover:scale-105">
                      <Art />
                    </div>
                    <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full border border-electric/40 bg-midnight-deep/80 px-3 py-1 text-xs font-semibold text-electric backdrop-blur">
                      <Clock className="h-3.5 w-3.5" />
                      {status}
                    </span>
                    <span className="absolute top-2 right-4 font-display text-4xl font-bold text-white/10">
                      {number}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-6 sm:p-7">
                    <h3 className="text-xl font-semibold sm:text-2xl">{title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-snow/70 sm:text-base">
                      {text}
                    </p>

                    <p className="mt-5 text-xs font-semibold tracking-widest text-snow/50 uppercase">
                      Key focus areas
                    </p>
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {focus.map((item) => (
                        <li
                          key={item}
                          className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-snow/85"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-auto pt-6">
                      <p className="border-t border-white/10 pt-4 text-sm text-snow/60">
                        {note}
                      </p>
                      <a
                        href={href}
                        className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-electric transition-colors hover:text-snow"
                      >
                        {cta}
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </a>
                    </div>
                  </div>
                </article>
              </Reveal>
            ),
          )}
        </div>
      </div>
    </section>
  )
}