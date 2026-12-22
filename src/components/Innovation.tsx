import {
  Bot,
  BrainCircuit,
  Clock,
  Code,
  Cpu,
  Eye,
  Layers,
  MessageSquare,
  Wifi,
} from 'lucide-react'
import Reveal from './Reveal'

const technologies = [
  { icon: BrainCircuit, title: 'Artificial Intelligence', text: 'Systems that learn, reason and help people.' },
  { icon: Cpu, title: 'Machine Learning', text: 'Teaching computers to learn from data.' },
  { icon: Code, title: 'Python', text: 'A friendly language for coding and AI.' },
  { icon: Eye, title: 'Computer Vision', text: 'Helping computers understand images.' },
  { icon: MessageSquare, title: 'Natural Language Processing', text: 'Helping computers work with human language.' },
  { icon: Bot, title: 'Robotics', text: 'Building and programming machines that act.' },
  { icon: Wifi, title: 'Internet of Things', text: 'Connecting everyday devices to the internet.' },
]

// Each line is a list of [text, colour class] pieces.
const codeLines: [string, string][][] = [
  [['# Python, one step at a time', 'text-snow/40']],
  [
    ['topics', 'text-snow'],
    [' = [', 'text-snow/60'],
    ['"variables"', 'text-electric'],
    [', ', 'text-snow/60'],
    ['"functions"', 'text-electric'],
    [', ', 'text-snow/60'],
    ['"lists"', 'text-electric'],
    [', ', 'text-snow/60'],
    ['"projects"', 'text-electric'],
    [']', 'text-snow/60'],
  ],
  [],
  [
    ['for', 'text-violet-400'],
    [' topic ', 'text-snow'],
    ['in', 'text-violet-400'],
    [' topics:', 'text-snow'],
  ],
  [
    ['    print', 'text-electric'],
    ['(', 'text-snow/60'],
    ['"Learn:"', 'text-electric'],
    [', topic)', 'text-snow/60'],
  ],
]

const output = ['Learn: variables', 'Learn: functions', 'Learn: lists', 'Learn: projects']

export default function Innovation() {
  return (
    <section
      id="innovation"
      className="relative overflow-hidden bg-midnight-deep py-20 text-snow sm:py-28"
    >
      <div className="bg-grid absolute inset-0 opacity-60" />
      <div className="absolute -top-24 -left-24 h-80 w-80 rounded-full bg-innovation/20 blur-3xl" />
      <div className="absolute -right-24 -bottom-24 h-80 w-80 rounded-full bg-electric/15 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
          <Reveal>
            <p className="text-sm font-semibold tracking-widest text-electric uppercase">
              Innovation &amp; Technology
            </p>
            <h2 className="mt-3 text-3xl font-bold text-balance sm:text-4xl">
              Technology at the heart of learning
            </h2>
            <p className="mt-5 text-base leading-relaxed text-snow/75 sm:text-lg">
              Innovation is central to our vision. We are building our programmes
              around Artificial Intelligence, Machine Learning, Python, Robotics
              and IoT, including an introduction to Computer Vision and Natural
              Language Processing, so that students learn technology by
              experimenting and building with it.
            </p>
          </Reveal>

          <Reveal delay={150}>
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-midnight shadow-2xl shadow-innovation/20">
              <div className="flex items-center gap-2 border-b border-white/10 bg-white/5 px-4 py-3">
                <span className="h-3 w-3 rounded-full bg-electric" />
                <span className="h-3 w-3 rounded-full bg-innovation" />
                <span className="h-3 w-3 rounded-full bg-white/30" />
                <span className="ml-3 font-mono text-xs text-snow/50">learn.py</span>
              </div>

              <div className="overflow-x-auto p-5 font-mono text-xs leading-relaxed sm:text-sm">
                {codeLines.map((tokens, i) => (
                  <div key={i} className="flex gap-4">
                    <span className="w-4 shrink-0 text-right text-snow/25 select-none">
                      {i + 1}
                    </span>
                    <span className="whitespace-pre">
                      {tokens.length === 0
                        ? ' '
                        : tokens.map(([text, colour], j) => (
                            <span key={j} className={colour}>
                              {text}
                            </span>
                          ))}
                      {i === codeLines.length - 1 && (
                        <span className="ml-0.5 inline-block h-4 w-2 animate-pulse bg-electric align-middle" />
                      )}
                    </span>
                  </div>
                ))}
              </div>

              <div className="border-t border-white/10 bg-white/5 p-5 font-mono text-xs sm:text-sm">
                <p className="font-sans text-[0.65rem] font-semibold tracking-widest text-snow/40 uppercase">
                  Output
                </p>
                {output.map((line) => (
                  <p key={line} className="mt-1 text-electric">
                    {line}
                  </p>
                ))}
              </div>
            </div>
            <p className="mt-3 text-center text-xs text-snow/50">
              An illustration of the kind of Python we plan to teach.
            </p>
          </Reveal>
        </div>

        <Reveal className="mt-16">
          <p className="text-center text-xs font-semibold tracking-widest text-snow/50 uppercase">
            Our focus technologies
          </p>
        </Reveal>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {technologies.map(({ icon: Icon, title, text }, index) => (
            <Reveal key={title} delay={index * 70} className="h-full">
              <div className="group h-full rounded-2xl border border-white/10 bg-white/5 p-5 transition-all duration-300 hover:-translate-y-1.5 hover:border-electric/50 hover:bg-white/10">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-linear-to-br from-electric to-innovation shadow-lg shadow-innovation/30 transition-transform duration-300 group-hover:scale-110">
                  <Icon className="h-6 w-6 text-white" />
                </span>
                <h3 className="mt-4 text-base font-semibold">{title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-snow/65">{text}</p>
              </div>
            </Reveal>
          ))}

          <Reveal delay={technologies.length * 70} className="h-full">
            <div className="h-full rounded-2xl border border-dashed border-electric/40 bg-electric/5 p-5">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-electric/40 bg-midnight">
                <Layers className="h-6 w-6 text-electric" />
              </span>
              <h3 className="mt-4 text-base font-semibold">Educational Software</h3>
              <p className="mt-1 text-sm leading-relaxed text-snow/65">
                AI-powered learning tools for schools, part of our longer-term
                plans.
              </p>
              <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-electric">
                <Clock className="h-3.5 w-3.5" />
                Under development
              </span>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}