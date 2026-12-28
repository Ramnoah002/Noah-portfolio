import { Sparkles } from 'lucide-react'
import { learningNow, skillGroups } from '../data/skills'
import Reveal from './ui/Reveal'
import SectionHeading from './ui/SectionHeading'

export default function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-heading" className="bg-sand px-6 py-24 md:py-32 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <SectionHeading id="skills-heading" eyebrow="Skills & technologies" title={<>The tools behind <span className="accent-serif">my work.</span></>}>
          Technologies I use and practise through hands-on projects, grouped by what they do.
        </SectionHeading>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
          {skillGroups.map((group, index) => {
            const Icon = group.icon
            return (
              <Reveal
                key={group.title}
                delay={(index % 3) * 80}
                className={group.span === 3 ? 'lg:col-span-3' : 'lg:col-span-2'}
              >
                <div className="card card-hover group h-full p-7 md:p-8">
                  <div className="mb-8 flex items-center justify-between">
                    <span className="grid h-12 w-12 place-items-center rounded-2xl bg-sand text-ink transition-colors duration-300 group-hover:bg-accent">
                      <Icon size={22} strokeWidth={1.7} aria-hidden="true" />
                    </span>
                    <span className="text-sm font-medium text-muted/70">0{index + 1}</span>
                  </div>
                  <h3 className="text-xl font-semibold tracking-tight">{group.title}</h3>
                  <p className="mb-6 mt-2 text-sm leading-7 text-muted">{group.description}</p>
                  <ul className="flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <li key={skill} className="chip transition-colors duration-300 group-hover:border-ink/20">
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            )
          })}

          <Reveal className="sm:col-span-2 lg:col-span-6" delay={80}>
            <div className="on-dark relative overflow-hidden rounded-3xl bg-ink p-7 text-paper md:p-10">
              <div aria-hidden="true" className="absolute -right-10 -top-16 h-52 w-52 rounded-full bg-accent/25 blur-3xl" />
              <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                <div className="max-w-md">
                  <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                    <Sparkles size={14} aria-hidden="true" /> Currently learning
                  </p>
                  <p className="mt-3 text-2xl font-semibold tracking-tight">Getting stronger where it counts.</p>
                </div>
                <ul className="flex flex-wrap gap-2 md:max-w-lg md:justify-end">
                  {learningNow.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border border-white/20 px-4 py-2 text-xs font-medium text-paper/90 transition-colors duration-300 hover:border-accent hover:text-accent"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
