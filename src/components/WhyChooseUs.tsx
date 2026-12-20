import { Globe, Hammer, Layers, Lightbulb, Rocket } from 'lucide-react'
import Reveal from './Reveal'

const principles = [
  {
      icon: Hammer,
          title: 'Learn by Building',
              text: 'We believe technology is best understood through experimentation, practical exercises and project-oriented learning rather than theory alone.',
                  span: 'lg:col-span-2',
                    },
                      {
                          icon: Rocket,
                              title: 'Future-Focused Curriculum',
                                  text: 'Our planned programmes will introduce students to Python, Artificial Intelligence, Machine Learning, Robotics and other emerging technologies.',
                                      span: 'lg:col-span-2',
                                        },
                                          {
                                              icon: Layers,
                                                  title: 'Learning for Every Stage',
                                                      text: 'We aim to design age-appropriate technology education for school students, while also supporting teachers and educators in developing digital skills.',
                                                          span: 'lg:col-span-2',
                                                            },
                                                              {
                                                                  icon: Globe,
                                                                      title: 'Local Understanding, Global Perspective',
                                                                          text: 'Our initiative begins in Barak Valley, with a vision to bring relevant global technology knowledge and learning opportunities to local communities.',
                                                                              span: 'lg:col-span-3',
                                                                                },
                                                                                  {
                                                                                      icon: Lightbulb,
                                                                                          title: 'Innovation Beyond the Classroom',
                                                                                              text: 'We aspire to go beyond conventional teaching by exploring educational software, AI-powered learning tools and technology-driven solutions for schools.',
                                                                                                  span: 'sm:col-span-2 lg:col-span-3',
                                                                                                    },
                                                                                                    ]

                                                                                                    export default function WhyChooseUs() {
                                                                                                      return (
                                                                                                          <section id="why-us" className="bg-snow py-20 sm:py-28">
                                                                                                                <div className="mx-auto max-w-6xl px-5 sm:px-6">
                                                                                                                        <Reveal className="mx-auto max-w-2xl text-center">
                                                                                                                                  <p className="text-sm font-semibold tracking-widest text-innovation uppercase">
                                                                                                                                              Our Philosophy
                                                                                                                                                        </p>
                                                                                                                                                                  <h2 className="mt-3 text-3xl font-bold text-midnight sm:text-4xl">
                                                                                                                                                                              Our Approach
                                                                                                                                                                                        </h2>
                                                                                                                                                                                                  <p className="mt-4 text-base leading-relaxed text-midnight/70 sm:text-lg">
                                                                                                                                                                                                              These principles describe our educational philosophy and the
                                                                                                                                                                                                                          commitments we are building towards.
                                                                                                                                                                                                                                    </p>
                                                                                                                                                                                                                                            </Reveal>

                                                                                                                                                                                                                                                    <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-6">
                                                                                                                                                                                                                                                              {principles.map(({ icon: Icon, title, text, span }, index) => (
                                                                                                                                                                                                                                                                          <Reveal key={title} delay={index * 100} className={`h-full ${span}`}>
                                                                                                                                                                                                                                                                                        <div className="h-full rounded-2xl border border-midnight/10 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-electric hover:shadow-xl hover:shadow-electric/10 sm:p-8">
                                                                                                                                                                                                                                                                                                        <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-linear-to-br from-electric to-innovation">
                                                                                                                                                                                                                                                                                                                          <Icon className="h-6 w-6 text-white" />
                                                                                                                                                                                                                                                                                                                                          </span>
                                                                                                                                                                                                                                                                                                                                                          <h3 className="mt-5 text-lg font-semibold text-midnight">{title}</h3>
                                                                                                                                                                                                                                                                                                                                                                          <p className="mt-2 text-sm leading-relaxed text-midnight/70 sm:text-base">
                                                                                                                                                                                                                                                                                                                                                                                            {text}
                                                                                                                                                                                                                                                                                                                                                                                                            </p>
                                                                                                                                                                                                                                                                                                                                                                                                                          </div>
                                                                                                                                                                                                                                                                                                                                                                                                                                      </Reveal>
                                                                                                                                                                                                                                                                                                                                                                                                                                                ))}
                                                                                                                                                                                                                                                                                                                                                                                                                                                        </div>
                                                                                                                                                                                                                                                                                                                                                                                                                                                              </div>
                                                                                                                                                                                                                                                                                                                                                                                                                                                                  </section>
                                                                                                                                                                                                                                                                                                                                                                                                                                                                    )
                                                                                                                                                                                                                                                                                                                                                                                                                                                                    }