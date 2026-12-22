import {
  ArrowRight,
  BookOpen,
  ClipboardList,
  Clock,
  GraduationCap,
  Laptop,
  Lightbulb,
  MessageCircle,
  Rocket,
} from 'lucide-react'
import Reveal from './Reveal'

const services = [
  {
    icon: Lightbulb,
    title: 'AI awareness programmes',
    text: 'AI awareness and technology workshops designed for school communities.',
  },
  {
    icon: GraduationCap,
    title: 'AI training for educators',
    text: 'Professional development and AI training programmes for teachers.',
  },
  {
    icon: Laptop,
    title: 'Digital learning solutions',
    text: 'Digital learning solutions for schools and educational institutions.',
  },
  {
    icon: BookOpen,
    title: 'Curriculum & technology integration',
    text: 'Curriculum support and technology integration for educational institutions.',
  },
]

const steps = [
  {
    icon: MessageCircle,
    title: 'Talk to us',
    text: 'Tell us about your school, your students and what you would like to achieve.',
  },
  {
    icon: ClipboardList,
    title: 'Plan together',
    text: 'We would design a programme or solution around your school’s needs.',
  },
  {
    icon: Rocket,
    title: 'Get started',
    text: 'Once agreed, we would begin with the workshop, training or solution you choose.',
  },
]

export default function Schools() {
  return (
    <section
      id="schools"
      className="relative overflow-hidden bg-midnight py-20 text-snow sm:py-28"
    >
      <div className="bg-grid absolute inset-0 opacity-50" />
      <div className="absolute -top-24 -right-24 h-80 w-80 rounded-full bg-innovation/20 blur-3xl" />
      <div className="absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-electric/10 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <div className="flex flex-wrap items-center justify-center gap-3">
            <p className="text-sm font-semibold tracking-widest text-electric uppercase">
              School Partnerships
            </p>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-electric/40 bg-electric/10 px-3 py-1 text-xs font-semibold text-electric">
              <Clock className="h-3.5 w-3.5" />
              Coming Soon
            </span>
          </div>

          <h2 className="mt-3 text-3xl font-bold text-balance sm:text-4xl">
            Bringing AI and future-ready technology to schools
          </h2>
          <p className="mt-4 text-base leading-relaxed text-snow/75 sm:text-lg">
            School partnerships are coming soon. We are building programmes to
            support schools and teachers as they bring AI and technology into
            education, and we would love to hear from schools that share this
            interest.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map(({ icon: Icon, title, text }, index) => (
            <Reveal key={title} delay={index * 100} className="h-full">
              <div className="group flex h-full flex-col rounded-2xl border border-white/10 bg-white/5 p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-electric/50 hover:bg-white/10">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-br from-electric to-innovation shadow-lg shadow-innovation/30 transition-transform duration-300 group-hover:scale-110">
                  <Icon className="h-7 w-7 text-white" />
                </span>
                <h3 className="mt-5 text-lg font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-snow/70">{text}</p>
                <span className="mt-auto inline-flex w-fit items-center gap-1.5 pt-5 text-xs font-semibold text-electric">
                  <Clock className="h-3.5 w-3.5" />
                  Under development
                </span>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          <Reveal>
            <div className="h-full rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur sm:p-8">
              <h3 className="text-xl font-semibold">How we plan to work with schools</h3>
              <ol className="mt-6 space-y-6">
                {steps.map(({ icon: Icon, title, text }, index) => (
                  <li key={title} className="flex gap-4">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-electric to-innovation">
                      <Icon className="h-6 w-6 text-white" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold tracking-widest text-electric uppercase">
                        Step {index + 1}
                      </p>
                      <h4 className="mt-0.5 text-lg font-semibold">{title}</h4>
                      <p className="mt-1 text-sm leading-relaxed text-snow/70">{text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>

          <Reveal delay={150}>
            <div className="relative flex h-full flex-col overflow-hidden rounded-2xl bg-linear-to-br from-electric to-innovation p-6 sm:p-8">
              <div className="absolute -right-10 -bottom-10 h-40 w-40 rounded-full bg-white/15 blur-2xl" />
              <h3 className="relative text-xl font-semibold text-white">
                For schools and institutions
              </h3>
              <p className="relative mt-3 text-sm leading-relaxed text-white/90 sm:text-base">
                Interested in AI workshops, teacher training or technology
                support for your school? Tell us about your school and what you
                would like to achieve.
              </p>
              <p className="relative mt-3 text-sm text-white/80">
                These services are under development, and your enquiry helps
                shape what we build.
              </p>
              <a
                href="#contact"
                className="group relative mt-auto inline-flex w-fit items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-midnight transition-transform hover:scale-105"
              >
                Enquire for Your School
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}