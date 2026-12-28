import { Code2, Monitor, Settings, type LucideIcon } from 'lucide-react'
import Reveal from './ui/Reveal'
import SectionHeading from './ui/SectionHeading'

const services: { number: string; icon: LucideIcon; title: string; description: string; capabilities: string[] }[] = [
  {
    number: '01',
    icon: Code2,
    title: 'Web development',
    description: 'Clean, responsive websites and web applications that give businesses a strong digital presence.',
    capabilities: ['Responsive website development', 'React-based web interfaces', 'Improvements and bug fixing'],
  },
  {
    number: '02',
    icon: Monitor,
    title: 'IT support',
    description: 'Helping people and small businesses solve everyday technology problems and keep work moving.',
    capabilities: ['Technical troubleshooting', 'Software and system setup', 'Basic user support'],
  },
  {
    number: '03',
    icon: Settings,
    title: 'Business technology',
    description: 'Practical digital tools that simplify operations, improve organisation and reduce repetitive work.',
    capabilities: ['Workflow solutions', 'Simple tracking and management systems', 'Digital process improvement'],
  },
]

export default function Services() {
  return (
    <section id="services" aria-labelledby="services-heading" className="px-6 py-24 md:py-32 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <SectionHeading id="services-heading" eyebrow="What I do" title={<>Technology should make work <span className="accent-serif">simpler.</span></>}>
          I combine web development with practical IT knowledge to build useful tools and solve everyday challenges.
        </SectionHeading>

        <div className="grid gap-5 md:grid-cols-3">
          {services.map(({ number, icon: Icon, title, description, capabilities }, index) => (
            <Reveal key={number} delay={index * 100}>
              <article className="card card-hover group flex h-full flex-col p-7 md:p-8">
                <div className="mb-10 flex items-center justify-between">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-sand transition-colors duration-300 group-hover:bg-accent">
                    <Icon size={22} strokeWidth={1.7} aria-hidden="true" />
                  </span>
                  <span className="text-sm font-medium tracking-wider text-muted/70">/ {number}</span>
                </div>
                <h3 className="mb-3 text-2xl font-semibold tracking-tight">{title}</h3>
                <p className="mb-8 text-sm leading-7 text-muted">{description}</p>
                <ul className="mt-auto space-y-3 border-t border-line pt-6">
                  {capabilities.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm">
                      <span aria-hidden="true" className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
