import {
  ArrowRight,
  Bot,
  BrainCircuit,
  Code,
  Cpu,
  GraduationCap,
} from 'lucide-react'
import { site } from '../data/site'

const focusAreas = [
  'Artificial Intelligence',
  'Machine Learning',
  'Python',
  'Robotics & IoT',
]

const tiles = [
  { icon: Code, label: 'Python', position: 'top-2 left-0', delay: '0s' },
  { icon: Bot, label: 'Robotics & IoT', position: 'top-12 right-0', delay: '1.2s' },
  { icon: Cpu, label: 'AI & ML', position: 'bottom-12 left-0', delay: '2.4s' },
  { icon: GraduationCap, label: 'For Educators', position: 'bottom-2 right-0', delay: '3.6s' },
]

const glyphs = [
  { text: '</>', position: 'top-[20%] left-[5%]', delay: '0s' },
  { text: '{ }', position: 'top-[68%] left-[3%]', delay: '1.5s' },
  { text: '01', position: 'top-[14%] right-[6%]', delay: '3s' },
  { text: 'AI', position: 'bottom-[12%] right-[5%]', delay: '4.5s' },
]

// A faint "neural network" drawn behind the hero.
const nodes: [number, number][] = [
  [80, 120], [220, 60], [360, 150], [520, 80], [680, 160],
  [140, 300], [300, 260], [460, 320], [620, 280], [740, 380],
  [200, 460], [380, 430], [560, 480], [700, 540],
]
const links: [number, number][] = [
  [0, 1], [1, 2], [2, 3], [3, 4], [0, 5], [1, 6], [2, 6], [2, 7],
  [3, 8], [4, 8], [4, 9], [5, 6], [6, 7], [7, 8], [8, 9], [5, 10],
  [6, 10], [7, 11], [8, 12], [9, 13], [10, 11], [11, 12], [12, 13],
]

export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[92vh] items-center overflow-hidden bg-midnight pt-28 pb-20 text-snow sm:pt-32"
    >
      <div className="bg-grid absolute inset-0" />

      <svg
        aria-hidden="true"
        viewBox="0 0 800 600"
        preserveAspectRatio="xMidYMid slice"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-40 [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_80%)]"
      >
        <defs>
          <linearGradient
            id="hero-line"
            gradientUnits="userSpaceOnUse"
            x1="0"
            y1="0"
            x2="800"
            y2="600"
          >
            <stop offset="0" stopColor="#38BDF8" />
            <stop offset="1" stopColor="#8B5CF6" />
          </linearGradient>
        </defs>
        {links.map(([a, b]) => (
          <line
            key={`${a}-${b}`}
            x1={nodes[a][0]}
            y1={nodes[a][1]}
            x2={nodes[b][0]}
            y2={nodes[b][1]}
            stroke="url(#hero-line)"
            strokeWidth="1"
            opacity="0.45"
          />
        ))}
        {nodes.map(([x, y], i) => (
          <circle
            key={i}
            cx={x}
            cy={y}
            r={i % 3 === 0 ? 4 : 3}
            fill="#38BDF8"
            opacity="0.8"
            className={i % 2 === 0 ? 'animate-pulse' : ''}
          />
        ))}
      </svg>

      <div className="absolute -top-32 -left-32 h-96 w-96 rounded-full bg-electric/15 blur-3xl" />
      <div className="absolute -right-32 -bottom-32 h-96 w-96 rounded-full bg-innovation/25 blur-3xl" />

      {glyphs.map(({ text, position, delay }) => (
        <span
          key={text}
          aria-hidden="true"
          className={`animate-float pointer-events-none absolute hidden font-mono text-2xl font-semibold text-electric/25 select-none md:block ${position}`}
          style={{ animationDelay: delay }}
        >
          {text}
        </span>
      ))}

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-14 px-5 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
        <div className="animate-fade-up text-center lg:text-left">
          <span className="inline-flex items-center gap-2 rounded-full border border-electric/30 bg-electric/10 px-4 py-1.5 text-xs font-medium text-electric sm:text-sm">
            <span className="h-2 w-2 animate-pulse rounded-full bg-electric" />
            Newly established · AI-first EdTech &amp; Innovation
          </span>

          <h1 className="mt-6 text-4xl leading-[1.1] font-bold text-balance sm:text-5xl lg:text-6xl">
            Building Tomorrow’s Innovators Through{' '}
            <span className="text-gradient">AI, Coding &amp; Robotics.</span>
          </h1>

          <p className="mt-5 font-display text-lg font-medium tracking-wide text-electric sm:text-xl">
            Empowering Minds. Engineering Futures.
          </p>

          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-snow/75 sm:text-lg lg:mx-0">
            {site.name} is building technology education in Artificial
            Intelligence, Machine Learning, Python, Robotics and IoT for school
            students and educators. We are starting in {site.location}, with
            the ambition to grow across Northeast India.
          </p>

          <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:justify-center lg:justify-start">
            <a
              href="#courses"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-linear-to-r from-electric to-innovation px-8 py-4 text-base font-semibold text-white shadow-xl shadow-innovation/30 transition-transform hover:scale-105 sm:text-lg"
            >
              Explore Our Programmes
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-full border border-white/25 bg-white/5 px-8 py-4 text-base font-semibold text-snow backdrop-blur transition-colors hover:border-electric hover:text-electric sm:text-lg"
            >
              Partner With Us
            </a>
          </div>

          <p className="mt-10 text-xs font-semibold tracking-widest text-snow/50 uppercase">
            Our Focus Areas
          </p>
          <ul className="mt-3 flex flex-wrap justify-center gap-2 lg:justify-start">
            {focusAreas.map((area) => (
              <li
                key={area}
                className="rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-xs text-snow/80 sm:text-sm"
              >
                {area}
              </li>
            ))}
          </ul>
        </div>

        <div
          aria-hidden="true"
          className="relative mx-auto h-72 w-72 sm:h-96 sm:w-96"
        >
          <div className="absolute inset-8 rounded-full border border-electric/30" />
          <div className="absolute inset-20 rounded-full border border-dashed border-innovation/40" />

          <div className="absolute inset-0 m-auto flex h-24 w-24 items-center justify-center rounded-3xl bg-linear-to-br from-electric to-innovation shadow-2xl shadow-innovation/40">
            <BrainCircuit className="h-12 w-12 text-white" />
          </div>

          {tiles.map(({ icon: Icon, label, position, delay }) => (
            <div
              key={label}
              className={`animate-float absolute ${position} flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-medium backdrop-blur`}
              style={{ animationDelay: delay }}
            >
              <Icon className="h-5 w-5 text-electric" />
              {label}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}