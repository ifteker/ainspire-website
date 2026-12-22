import { BrainCircuit, MapPin, Users } from 'lucide-react'
import Reveal from './Reveal'
import { site } from '../data/site'

const highlights = [
  {
    icon: BrainCircuit,
    number: '01',
    title: 'AI-First Education',
    text: 'We envision an education ecosystem where Artificial Intelligence, emerging technologies and computational thinking become essential parts of learning. Our goal is to make these technologies understandable, accessible and relevant to the next generation.',
    accent: 'from-electric to-innovation',
  },
  {
    icon: Users,
    number: '02',
    title: 'For Learners and Educators',
    text: 'Our planned initiatives are designed to support school students, teachers and educational institutions through technology education, professional development and innovative digital learning solutions.',
    accent: 'from-innovation to-electric',
  },
  {
    icon: MapPin,
    number: '03',
    title: 'Rooted in Barak Valley',
    text: 'Born from a vision to make future-focused technology education more accessible in Barak Valley, Assam, we aim to build a learning ecosystem that can eventually reach schools and learners across Assam and Northeast India.',
    accent: 'from-electric to-innovation',
  },
]

const journey = [
  { label: 'Barak Valley', note: 'Where we begin' },
  { label: 'Assam', note: 'Our aim' },
  { label: 'Northeast India', note: 'Our ambition' },
]

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden bg-snow py-20 sm:py-28">
      <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-electric/10 blur-3xl" />
      <div className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-innovation/10 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-16">
          <Reveal>
            <p className="text-sm font-semibold tracking-widest text-innovation uppercase">
              About Us
            </p>
            <h2 className="mt-3 text-3xl font-bold text-balance text-midnight sm:text-4xl">
              Building the future of learning from Barak Valley
            </h2>
            <p className="mt-5 text-base leading-relaxed text-midnight/75 sm:text-lg">
              {site.name} is a newly established, AI-first EdTech and innovation
              company based in {site.location}. We are in the planning and
              development stage, building our work around Artificial
              Intelligence, Machine Learning, Python programming, Robotics and
              IoT.
            </p>
            <p className="mt-4 text-base leading-relaxed text-midnight/75 sm:text-lg">
              We are ambitious about the future of education. We believe in
              practical, technology-driven learning, and we are building this
              initiative from Barak Valley with the ambition to expand across
              Northeast India.
            </p>
          </Reveal>

          <div className="space-y-4">
            {highlights.map(({ icon: Icon, number, title, text, accent }, index) => (
              <Reveal key={title} delay={index * 120}>
                <div className="group relative overflow-hidden rounded-2xl border border-midnight/10 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-electric hover:shadow-xl hover:shadow-electric/10">
                  <span
                    className={`absolute inset-y-0 left-0 w-1 bg-linear-to-b ${accent}`}
                  />
                  <span className="pointer-events-none absolute -top-2 right-4 font-display text-6xl font-bold text-midnight/5">
                    {number}
                  </span>
                  <div className="relative flex gap-4">
                    <span
                      className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br shadow-lg shadow-innovation/20 transition-transform duration-300 group-hover:scale-110 ${accent}`}
                    >
                      <Icon className="h-7 w-7 text-white" />
                    </span>
                    <div>
                      <h3 className="text-lg font-semibold text-midnight">{title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-midnight/70 sm:text-base">
                        {text}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal className="mx-auto mt-16 max-w-4xl">
          <p className="text-center text-xs font-semibold tracking-widest text-midnight/50 uppercase">
            Our journey ahead
          </p>
          <div className="relative mt-8">
            <div
              aria-hidden="true"
              className="absolute top-6 right-[16.66%] left-[16.66%] hidden h-px bg-linear-to-r from-electric to-innovation sm:block"
            />
            <ol className="relative grid gap-8 sm:grid-cols-3">
              {journey.map(({ label, note }, index) => (
                <li key={label} className="text-center">
                  <span className="relative z-10 mx-auto flex h-12 w-12 items-center justify-center rounded-full border-2 border-electric bg-snow font-display text-lg font-bold text-midnight">
                    {index + 1}
                  </span>
                  <p className="mt-3 font-display text-lg font-semibold text-midnight">
                    {label}
                  </p>
                  <p className="text-sm text-midnight/60">{note}</p>
                </li>
              ))}
            </ol>
          </div>
        </Reveal>
      </div>
    </section>
  )
}