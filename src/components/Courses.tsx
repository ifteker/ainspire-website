import { ArrowRight, Check, Clock, Users } from 'lucide-react'
import Reveal from './Reveal'

function PythonArt() {
  return (
    <svg viewBox="0 0 320 150" className="h-full w-full" aria-hidden="true">
      <rect x="60" y="18" width="200" height="114" rx="12" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.2)" />
      <circle cx="78" cy="34" r="4" fill="#38BDF8" />
      <circle cx="92" cy="34" r="4" fill="#8B5CF6" />
      <circle cx="106" cy="34" r="4" fill="rgba(255,255,255,0.35)" />
      <text x="78" y="66" fontSize="13" fill="#38BDF8" fontFamily="monospace">
        def learn(topic):
      </text>
      <text x="94" y="86" fontSize="13" fill="rgba(255,255,255,0.75)" fontFamily="monospace">
        print(topic)
      </text>
      <text x="78" y="110" fontSize="13" fill="#8B5CF6" fontFamily="monospace">
        learn("Python")
      </text>
    </svg>
  )
}

const aiLayers = [
  { x: 70, ys: [40, 75, 110] },
  { x: 160, ys: [28, 58, 92, 122] },
  { x: 250, ys: [58, 92] },
]

function AIArt() {
  return (
    <svg viewBox="0 0 320 150" className="h-full w-full" aria-hidden="true">
      {aiLayers.slice(0, -1).flatMap((layer, i) =>
        layer.ys.flatMap((y1) =>
          aiLayers[i + 1].ys.map((y2) => (
            <line
              key={`${i}-${y1}-${y2}`}
              x1={layer.x}
              y1={y1}
              x2={aiLayers[i + 1].x}
              y2={y2}
              stroke="#38BDF8"
              strokeWidth="1"
              opacity="0.35"
            />
          )),
        ),
      )}
      {aiLayers.flatMap((layer, i) =>
        layer.ys.map((y) => (
          <circle
            key={`${i}-${y}`}
            cx={layer.x}
            cy={y}
            r="7"
            fill={i === 2 ? '#8B5CF6' : '#38BDF8'}
          />
        )),
      )}
    </svg>
  )
}

function RoboticsArt() {
  return (
    <svg viewBox="0 0 320 150" className="h-full w-full" aria-hidden="true">
      <g fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" opacity="0.7">
        <path d="M115 75 H70 V40 H40" stroke="#38BDF8" />
        <path d="M205 75 H250 V110 H280" stroke="#38BDF8" />
        <path d="M115 95 H80 V122 H44" stroke="#38BDF8" />
      </g>
      <circle cx="40" cy="40" r="4" fill="#8B5CF6" />
      <circle cx="280" cy="110" r="4" fill="#8B5CF6" />
      <circle cx="44" cy="122" r="4" fill="#8B5CF6" />
      <line x1="160" y1="40" x2="160" y2="22" stroke="#8B5CF6" strokeWidth="3" strokeLinecap="round" />
      <circle cx="160" cy="17" r="5" fill="#8B5CF6" />
      <rect x="115" y="40" width="90" height="70" rx="16" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.3)" />
      <circle cx="140" cy="68" r="9" fill="#38BDF8" />
      <circle cx="180" cy="68" r="9" fill="#38BDF8" />
      <rect x="140" y="90" width="40" height="6" rx="3" fill="#8B5CF6" />
      <rect x="135" y="114" width="50" height="22" rx="6" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.3)" />
    </svg>
  )
}

function EducatorArt() {
  return (
    <svg viewBox="0 0 320 150" className="h-full w-full" aria-hidden="true">
      <rect x="70" y="16" width="180" height="78" rx="10" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.2)" />
      <rect x="88" y="32" width="70" height="8" rx="4" fill="#38BDF8" />
      <rect x="88" y="50" width="100" height="6" rx="3" fill="rgba(255,255,255,0.35)" />
      <rect x="88" y="64" width="80" height="6" rx="3" fill="rgba(255,255,255,0.35)" />
      <text x="214" y="68" fontSize="30" fontWeight="700" fill="#8B5CF6" textAnchor="middle" fontFamily="sans-serif">
        AI
      </text>
      <path d="M268 28 l3 8 8 3 -8 3 -3 8 -3 -8 -8 -3 8 -3z" fill="#38BDF8" />
      <circle cx="160" cy="114" r="9" fill="#38BDF8" />
      <rect x="146" y="126" width="28" height="16" rx="8" fill="#8B5CF6" opacity="0.85" />
    </svg>
  )
}

const courses = [
  {
    art: PythonArt,
    title: 'Python Programming',
    audience: 'Classes 8–12',
    text: 'Learn the fundamentals of Python and start building small programs and projects.',
    outcomes: [
      'Understand variables, data types, operators and control structures',
      'Use functions, lists, dictionaries and file handling',
      'Practise with programming exercises and introductory projects',
    ],
  },
  {
    art: AIArt,
    title: 'Artificial Intelligence & Machine Learning',
    audience: 'Classes 9–12',
    text: 'Understand how Artificial Intelligence and Machine Learning work, from data to trained models.',
    outcomes: [
      'Understand the fundamentals of AI and Machine Learning',
      'Work with data, model training and model evaluation',
      'Get introduced to Computer Vision and Natural Language Processing',
    ],
  },
  {
    art: RoboticsArt,
    title: 'Robotics & IoT',
    audience: 'Classes 8–12',
    text: 'An introduction to robotics, electronics and connected devices, using Arduino and microcontrollers.',
    outcomes: [
      'Get introduced to robotics, electronics and Arduino',
      'Programme sensors, actuators and microcontrollers',
      'Explore IoT fundamentals, automation and practical robotics concepts',
    ],
  },
  {
    art: EducatorArt,
    title: 'AI Training for Educators',
    audience: 'Teachers, educators and academic professionals',
    text: 'Practical AI training for educators, including Generative AI tools for teaching and learning.',
    outcomes: [
      'Understand Artificial Intelligence and Generative AI tools',
      'Use AI for lesson planning, content creation and assessment',
      'Apply AI responsibly in teaching and learning',
    ],
  },
]

export default function Courses() {
  return (
    <section id="courses" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold tracking-widest text-innovation uppercase">
            Courses
          </p>
          <h2 className="mt-3 text-3xl font-bold text-balance text-midnight sm:text-4xl">
            Our Planned Courses
          </h2>
          <p className="mt-4 text-base leading-relaxed text-midnight/70 sm:text-lg">
            Python, Artificial Intelligence, Machine Learning, Robotics and IoT
            for school students, and AI training for educators. Registrations
            and course launches will be announced soon.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2">
          {courses.map(({ art: Art, title, audience, text, outcomes }, index) => (
            <Reveal key={title} delay={index * 100} className="h-full">
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-midnight/10 bg-snow transition-all duration-300 hover:-translate-y-1.5 hover:border-electric hover:shadow-xl hover:shadow-electric/10">
                <div className="relative h-36 overflow-hidden bg-midnight">
                  <div className="bg-grid absolute inset-0" />
                  <div className="absolute -top-10 -right-10 h-32 w-32 rounded-full bg-innovation/30 blur-2xl" />
                  <div className="relative h-full p-3 transition-transform duration-500 group-hover:scale-105">
                    <Art />
                  </div>
                  <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full border border-electric/40 bg-midnight-deep/80 px-3 py-1 text-xs font-semibold text-electric backdrop-blur">
                    <Clock className="h-3.5 w-3.5" />
                    Coming Soon
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <h3 className="text-xl font-semibold text-midnight">{title}</h3>

                  <p className="mt-2 flex items-center gap-2 text-sm font-medium text-midnight/70">
                    <Users className="h-4 w-4 shrink-0 text-electric" />
                    {audience}
                  </p>

                  <p className="mt-4 text-sm leading-relaxed text-midnight/70 sm:text-base">
                    {text}
                  </p>

                  <p className="mt-5 text-xs font-semibold tracking-widest text-midnight/50 uppercase">
                    Planned learning outcomes
                  </p>
                  <ul className="mt-3 space-y-2.5">
                    {outcomes.map((outcome) => (
                      <li
                        key={outcome}
                        className="flex items-start gap-2.5 text-sm text-midnight/80"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-electric" />
                        {outcome}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto pt-7">
                    <a
                      href="#contact"
                      className="inline-flex items-center gap-2 rounded-full bg-linear-to-r from-electric to-innovation px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-innovation/20 transition-transform hover:scale-105"
                    >
                      Register Your Interest
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </a>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-12 text-center">
          <p className="text-sm text-midnight/70 sm:text-base">
            Course registrations and launch details will be announced soon. Until
            then, you are welcome to{' '}
            <a
              href="#contact"
              className="font-semibold text-innovation underline-offset-4 hover:underline"
            >
              get in touch
            </a>
            .
          </p>
        </Reveal>
      </div>
    </section>
  )
}