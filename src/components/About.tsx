import type { CSSProperties } from 'react'
import { ArrowUpRight, Briefcase } from 'lucide-react'
import { asset, site } from '../data/site'
import { experience, process, skillLevels, stats, techIcons } from '../data/about'
import { GitHubIcon } from './ui/Icons'
import CountUp from './ui/CountUp'
import Reveal from './ui/Reveal'

function Eyebrow({ children }: { children: string }) {
  return <p className="eyebrow mb-5">{children}</p>
}

export default function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="overflow-x-clip bg-sand px-6 py-24 md:py-32 lg:px-10">
      <div className="mx-auto max-w-7xl">
        {/* 1. Intro + portrait */}
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <Reveal>
            <Eyebrow>About me</Eyebrow>
            <h2 id="about-heading" className="display text-4xl sm:text-5xl md:text-6xl">
              Noah Luvisia, <span className="accent-serif">junior full&#8209;stack developer.</span>
            </h2>
            <p className="mt-8 text-lg leading-8 sm:text-xl sm:leading-9">
              I'm a developer in <strong className="font-semibold">Nairobi, Kenya</strong> building practical web
              applications for businesses: ticketing systems, attendance tracking and websites that make everyday work
              simpler.
            </p>
            <p className="mt-5 leading-8 text-muted">
              I work across the whole stack, from React interfaces to Node APIs, databases and authentication. I'm
              honest about my level: I'm still growing, I learn by shipping real projects, and I care about writing code
              I can understand, test and maintain.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href="#contact" className="btn btn-accent group !bg-accent hover:!bg-ink hover:!text-paper">
                Work with me
                <ArrowUpRight size={17} aria-hidden="true" className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
              <a href={site.github} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                <GitHubIcon /> GitHub
              </a>
            </div>
          </Reveal>

          <Reveal delay={120} className="relative mx-auto w-full max-w-sm lg:max-w-md">
            <div aria-hidden="true" className="absolute -inset-4 -z-0 rounded-[2.5rem] bg-accent/20 [transform:rotate(-3deg)]" />
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-paper ring-1 ring-ink/5">
              <img
                src={asset('images/profile-480.webp')}
                srcSet={`${asset('images/profile-480.webp')} 480w, ${asset('images/profile-800.webp')} 800w`}
                sizes="(min-width: 1024px) 420px, 90vw"
                width={480}
                height={640}
                alt={`${site.name} at work`}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover object-[center_25%]"
              />
            </div>
          </Reveal>
        </div>

        {/* 2. Technology logos */}
        <Reveal className="mt-20 md:mt-28">
          <p className="mb-6 text-center text-xs font-semibold uppercase tracking-[0.2em] text-muted">The technologies I build with</p>
          <ul className="grid grid-cols-3 gap-3 sm:grid-cols-5 lg:grid-cols-5">
            {techIcons.map((icon) => (
              <li
                key={icon.slug}
                className="group flex flex-col items-center gap-3 rounded-2xl border border-line bg-white px-3 py-5 transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-lg hover:shadow-ink/5"
              >
                <svg viewBox="0 0 24 24" width="30" height="30" role="img" aria-label={icon.title} className="transition-transform duration-300 group-hover:scale-110" fill={`#${icon.hex === '0A0A0A' || icon.hex === '181717' ? '1a1a1a' : icon.hex}`}>
                  <path d={icon.path} />
                </svg>
                <span className="text-xs font-medium text-muted">{icon.title}</span>
              </li>
            ))}
          </ul>
        </Reveal>

        {/* 3. Stats */}
        <ul className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-line bg-line md:grid-cols-4">
          {stats.map((stat) => (
            <Reveal as="li" key={stat.label} className="bg-white p-7 text-center md:p-9">
              <p className="display text-4xl text-ink sm:text-5xl">
                <CountUp value={stat.value} suffix={stat.suffix} display={'display' in stat ? stat.display : undefined} />
              </p>
              <p className="mt-2 text-sm text-muted">{stat.label}</p>
            </Reveal>
          ))}
        </ul>

        {/* 4. Process */}
        <div className="mt-24 md:mt-32">
          <Reveal className="mb-12 max-w-2xl">
            <Eyebrow>How I work</Eyebrow>
            <h3 className="display text-3xl sm:text-4xl md:text-5xl">
              My <span className="accent-serif">process.</span>
            </h3>
          </Reveal>
          <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {process.map((step, index) => (
              <Reveal as="li" key={step.title} delay={index * 90}>
                <div className="card card-hover group h-full p-7">
                  <p className="display text-5xl text-ink/15 transition-colors duration-300 group-hover:text-accent">0{index + 1}</p>
                  <h4 className="mt-6 text-xl font-semibold tracking-tight">{step.title}</h4>
                  <p className="mt-3 text-sm leading-7 text-muted">{step.text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>

        {/* 5. Skill levels + 6. Experience */}
        <div className="mt-24 grid gap-14 md:mt-32 lg:grid-cols-2 lg:gap-20">
          <div>
            <Reveal className="mb-10">
              <Eyebrow>Expertise</Eyebrow>
              <h3 className="display text-3xl sm:text-4xl md:text-5xl">
                Where I <span className="accent-serif">stand.</span>
              </h3>
              <p className="mt-4 max-w-md leading-8 text-muted">An honest view of my current level, not a made-up percentage.</p>
            </Reveal>
            <ul className="space-y-6">
              {skillLevels.map((skill) => (
                <Reveal as="li" key={skill.name}>
                  <div className="flex items-baseline justify-between gap-4 text-sm">
                    <span className="font-semibold">{skill.name}</span>
                    <span className="text-muted">{skill.label}</span>
                  </div>
                  <div className="meter mt-3 grid grid-cols-4 gap-1.5" role="img" aria-label={`${skill.label}: ${skill.level} of 4`}>
                    {[1, 2, 3, 4].map((segment) => (
                      <span
                        key={segment}
                        style={{ '--i': segment } as CSSProperties}
                        className={`h-2 rounded-full ${segment <= skill.level ? 'meter-on bg-accent' : 'bg-ink/10'}`}
                      />
                    ))}
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>

          <div>
            <Reveal className="mb-10">
              <Eyebrow>Journey</Eyebrow>
              <h3 className="display text-3xl sm:text-4xl md:text-5xl">
                Experience &amp; <span className="accent-serif">growth.</span>
              </h3>
            </Reveal>
            <ol className="relative space-y-8 border-l border-ink/15 pl-8">
              {experience.map((item, index) => (
                <Reveal as="li" key={item.title} delay={index * 90} className="relative">
                  <span aria-hidden="true" className="absolute -left-[2.6rem] top-1 grid h-8 w-8 place-items-center rounded-full border border-line bg-white text-accent-ink">
                    <Briefcase size={14} />
                  </span>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent-ink">{item.kicker}</p>
                  <h4 className="mt-2 text-xl font-semibold tracking-tight">{item.title}</h4>
                  <p className="mt-1 text-sm font-medium text-muted">{item.place}</p>
                  <p className="mt-3 text-sm leading-7 text-muted">{item.text}</p>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>

        {/* 7. What I'm working towards */}
        <Reveal className="mt-24 md:mt-32">
          <div className="on-dark relative overflow-hidden rounded-[2rem] bg-ink p-8 text-paper md:p-14">
            <div aria-hidden="true" className="absolute -right-16 -top-20 h-64 w-64 rounded-full bg-accent/25 blur-3xl" />
            <div className="relative grid gap-8 md:grid-cols-[1.2fr_0.8fr] md:items-center">
              <div>
                <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-accent">What I'm working towards</p>
                <h3 className="display text-3xl sm:text-4xl">
                  Becoming a developer teams can <span className="accent-serif">rely on.</span>
                </h3>
                <p className="mt-5 max-w-xl leading-8 text-paper/70">
                  My goal is to build and maintain complete applications on my own, join a team as a junior developer,
                  take on freelance clients, and eventually launch my own SaaS products for small businesses.
                </p>
              </div>
              <div className="flex flex-col gap-3 md:items-end">
                <a href="#contact" className="btn btn-accent group w-full md:w-auto">
                  Start a conversation
                  <ArrowUpRight size={17} aria-hidden="true" className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
                <a href="#projects" className="btn btn-ghost-light w-full md:w-auto">
                  See my projects
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
