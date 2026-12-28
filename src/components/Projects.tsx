import { ArrowUpRight } from 'lucide-react'
import { asset, site } from '../data/site'
import { projects, type Project } from '../data/projects'
import Reveal from './ui/Reveal'
import SectionHeading from './ui/SectionHeading'

/** CSS-only interface sketch for the Helpdesk project (no screenshot yet). */
function HelpdeskMockup() {
  const rows = [
    { label: 'Cannot access email', tone: 'bg-[#f5d9d2]', status: 'Open' },
    { label: 'Laptop will not boot', tone: 'bg-[#e6e3d9]', status: 'In progress' },
    { label: 'Request new software', tone: 'bg-[#dce6df]', status: 'Resolved' },
  ]
  return (
    <div className="absolute inset-0 bg-[#e8e5de] p-3 sm:p-5" aria-hidden="true">
      <div className="flex h-full overflow-hidden rounded-xl border border-ink/10 bg-paper shadow-lg shadow-ink/5">
        <div className="flex w-[22%] flex-col gap-2.5 bg-[#303735] p-3">
          <div className="mb-4 h-6 w-6 rounded-lg bg-accent" />
          <div className="h-1.5 w-full rounded-full bg-white/50" />
          <div className="h-1.5 w-3/4 rounded-full bg-white/20" />
          <div className="h-1.5 w-full rounded-full bg-white/20" />
          <div className="mt-auto h-6 w-6 rounded-full bg-white/20" />
        </div>
        <div className="min-w-0 flex-1 p-3 sm:p-4">
          <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-muted">Support workspace</p>
          <p className="mt-1 text-base font-semibold tracking-tight">Tickets</p>
          <div className="mt-3 space-y-2">
            {rows.map((row) => (
              <div key={row.label} className="flex items-center gap-3 rounded-lg border border-ink/10 bg-white p-2">
                <div className={`h-6 w-6 shrink-0 rounded-md ${row.tone}`} />
                <p className="min-w-0 flex-1 truncate text-[10px] font-medium text-ink/80">{row.label}</p>
                <span className="shrink-0 rounded-full bg-sand px-2 py-0.5 text-[9px] font-medium text-muted">{row.status}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

function Media({ project }: { project: Project }) {
  const { cover } = project
  return (
    <div
      className={`relative h-56 overflow-hidden rounded-[1.25rem] sm:h-64 lg:h-72 ${
        cover.kind === 'image' ? cover.bg : 'bg-[#e8e5de]'
      }`}
    >
      {cover.kind === 'image' ? (
        <img
          src={asset(cover.src)}
          width={cover.width}
          height={cover.height}
          alt={cover.alt}
          loading="lazy"
          decoding="async"
          className={`absolute inset-0 h-full w-full transition-transform duration-700 ease-out-expo group-hover:scale-[1.05] ${
            cover.fit === 'cover' ? 'object-cover' : 'object-contain p-3 group-hover:scale-[1.03]'
          }`}
        />
      ) : (
        <div className="absolute inset-0 transition-transform duration-700 ease-out-expo group-hover:scale-[1.03]">
          <HelpdeskMockup />
        </div>
      )}
      <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1.5 text-[11px] font-semibold text-ink shadow-sm backdrop-blur">
        {project.status}
      </span>
    </div>
  )
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const primary = project.links[0]

  return (
    <Reveal
      as="article"
      delay={(index % 2) * 100}
      className={project.span === 'wide' ? 'lg:col-span-7' : 'lg:col-span-5'}
    >
      <div className="card card-hover group relative flex h-full flex-col p-3 sm:p-4">
        <Media project={project} />

        <div className="flex flex-1 flex-col px-3 pb-3 pt-6 sm:px-4 sm:pb-4">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">
            {project.number} / {project.category}
          </p>

          <h3 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
            {primary ? (
              <a
                href={primary.href}
                target="_blank"
                rel="noopener noreferrer"
                className="after:absolute after:inset-0 after:rounded-3xl after:content-['']"
              >
                {project.title}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            ) : (
              project.title
            )}
          </h3>

          <p className="mt-3 text-sm leading-7 text-muted">{project.description}</p>

          <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies">
            {project.tags.map((tag) => (
              <li key={tag} className="chip">
                {tag}
              </li>
            ))}
          </ul>

          <div className="mt-auto pt-6">
            <div className="border-t border-line pt-5">
            {primary ? (
              <span className="inline-flex items-center gap-2 text-sm font-semibold">
                {primary.label}
                <ArrowUpRight
                  size={17}
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent-ink"
                />
              </span>
            ) : (
              <span className="text-xs font-medium text-muted">Source and demo coming as the build progresses</span>
            )}
            </div>
          </div>
        </div>
      </div>
    </Reveal>
  )
}

export default function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-heading" className="px-6 py-24 md:py-32 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <SectionHeading id="projects-heading" eyebrow="Selected work" title={<>Ideas turned into <span className="accent-serif">working software.</span></>}>
          <p>Websites and applications I've built while growing as a developer, including two full-stack systems still in progress.</p>
          <a
            href={site.github}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-4 inline-flex items-center gap-2 text-sm font-semibold transition-colors hover:text-accent-ink"
          >
            See more on GitHub
            <ArrowUpRight size={16} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </SectionHeading>

        <div className="grid gap-6 lg:grid-cols-12">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
