import { BookOpen, BrainCircuit, GraduationCap, UserRound } from 'lucide-react'
import Reveal from './Reveal'

// Photo: the file lives in the "public" folder. Leave empty to show a placeholder.
const photoSrc = '/founder.jpg'

// Name shown under the photo. Leave empty to hide it.
const founderName = 'Ifteker Mazumder'

// Optional: type a short message in the founder's own words between the quotes.
// It appears as a quote block automatically. Leave empty to hide it.
const founderQuote = 'Technology is best learned by building with it. AInspire is our beginning in Barak Valley, and we want to help students and teachers explore AI, coding and robotics with confidence, and prepare to shape the future rather than watch it arrive.'

const credentials = [
  {
    icon: GraduationCap,
    label: 'Education',
    text: 'Bachelor’s degree in Computer Science',
  },
  {
    icon: BrainCircuit,
    label: 'Academic background',
    text: 'Machine Learning and Artificial Intelligence',
  },
  {
    icon: BookOpen,
    label: 'Teaching experience',
    text: 'Computer Science, Python, Artificial Intelligence and Robotics',
  },
]

export default function Founder() {
  return (
    <section id="founder" className="relative overflow-hidden bg-white py-20 sm:py-28">
      <div className="absolute -top-24 -left-24 h-72 w-72 rounded-full bg-electric/10 blur-3xl" />
      <div className="absolute -right-24 -bottom-24 h-72 w-72 rounded-full bg-innovation/10 blur-3xl" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 sm:px-6 lg:grid-cols-[24rem_1fr] lg:gap-16">
        <Reveal>
          <div className="relative mx-auto mb-10 w-full max-w-sm">
            <div className="absolute -inset-4 rounded-[2rem] bg-linear-to-br from-electric/40 to-innovation/40 blur-2xl" />

            <div className="relative rounded-[1.75rem] bg-linear-to-br from-electric to-innovation p-1 shadow-2xl shadow-innovation/30">
              <div className="aspect-[4/5] overflow-hidden rounded-3xl bg-midnight">
                {photoSrc ? (
                  <img
                    src={photoSrc}
                    alt="Founder of AInspire Learning Labs"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="bg-grid flex h-full w-full flex-col items-center justify-center gap-4 text-center">
                    <span className="flex h-20 w-20 items-center justify-center rounded-full bg-linear-to-br from-electric to-innovation">
                      <UserRound className="h-10 w-10 text-white" />
                    </span>
                    <span className="text-sm font-medium text-snow/70">
                      Founder photograph
                    </span>
                  </div>
                )}
              </div>
            </div>

            <div className="absolute inset-x-6 -bottom-6 rounded-2xl border border-midnight/10 bg-white px-4 py-3 text-center shadow-xl">
              {founderName && (
                <p className="font-display text-lg font-semibold text-midnight">
                  {founderName}
                </p>
              )}
              <p className="text-sm text-midnight/60">Founder, AInspire Learning Labs</p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={150}>
          <p className="text-sm font-semibold tracking-widest text-innovation uppercase">
            Founder
          </p>
          <h2 className="mt-3 text-3xl font-bold text-balance text-midnight sm:text-4xl">
            Meet the Vision Behind AInspire
          </h2>

          <div className="mt-6 space-y-4 text-base leading-relaxed text-midnight/75 sm:text-lg">
            <p>
              AInspire Learning Labs is founded by a Computer Science graduate
              with an academic background in Machine Learning and Artificial
              Intelligence and experience in teaching Computer Science, AI and
              emerging technologies.
            </p>
            <p>
              Driven by a passion for technology, innovation and education, the
              founder envisions building an ecosystem that connects learning with
              real-world technological advancements.
            </p>
          </div>

          <div className="mt-6 rounded-2xl border-l-4 border-innovation bg-linear-to-r from-innovation/10 to-transparent py-4 pr-4 pl-5">
            <p className="text-xs font-semibold tracking-widest text-innovation uppercase">
              The vision
            </p>
            <p className="mt-2 text-base leading-relaxed font-medium text-midnight sm:text-lg">
              The vision is to empower students to move beyond traditional
              learning, encourage educators to embrace emerging technologies and
              create meaningful educational solutions for the future.
            </p>
          </div>

          {founderQuote && (
            <blockquote className="mt-6 rounded-2xl bg-midnight p-6 text-snow">
              <p className="font-display text-lg leading-relaxed italic sm:text-xl">
                “{founderQuote}”
              </p>
              {founderName && (
                <footer className="mt-3 text-sm text-electric">— {founderName}</footer>
              )}
            </blockquote>
          )}

          <p className="mt-8 text-xs font-semibold tracking-widest text-midnight/50 uppercase">
            Background
          </p>
          <ul className="mt-3 grid gap-3 sm:grid-cols-3">
            {credentials.map(({ icon: Icon, label, text }) => (
              <li
                key={label}
                className="rounded-2xl border border-midnight/10 bg-snow p-4 transition-all duration-300 hover:-translate-y-1 hover:border-electric hover:shadow-lg hover:shadow-electric/10"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-linear-to-br from-electric to-innovation">
                  <Icon className="h-5 w-5 text-white" />
                </span>
                <p className="mt-3 text-xs font-semibold tracking-widest text-midnight/50 uppercase">
                  {label}
                </p>
                <p className="mt-1 text-sm font-medium text-midnight">{text}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}