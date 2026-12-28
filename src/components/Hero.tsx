import type { CSSProperties } from 'react'
import { ArrowDown, ArrowUpRight, MapPin } from 'lucide-react'
import { asset, site } from '../data/site'
import { GitHubIcon } from './ui/Icons'

const delay = (ms: number) => ({ '--rise-delay': `${ms}ms` }) as CSSProperties

export default function Hero() {
  return (
    <section id="home" className="overflow-hidden">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 pb-20 pt-12 md:pb-28 md:pt-16 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10 lg:px-10">
        <div>
          <p className="rise eyebrow mb-7" style={delay(0)}>
            <span className="sr-only">Status: </span>Available for junior roles &amp; freelance
          </p>

          <p className="rise text-2xl font-medium tracking-tight sm:text-3xl" style={delay(60)}>
            Hi, I'm {site.name}
          </p>
          <h1 className="rise display mt-2 text-[2.6rem] sm:text-6xl lg:text-7xl" style={delay(120)}>
            Junior <span className="accent-serif">Full&#8209;Stack</span> Developer
          </h1>

          <p className="rise mt-7 text-xl font-semibold tracking-tight sm:text-2xl" style={delay(180)}>
            Practical web apps for real businesses.
          </p>
          <p className="rise mt-4 max-w-xl text-base leading-8 text-muted sm:text-lg" style={delay(220)}>
            Based in {site.location}, I build React, TypeScript, Node.js and Supabase applications, from the interface
            to the database, that help teams work faster and stay organised.
          </p>

          <div className="rise mt-9 flex flex-col items-start gap-3 sm:flex-row sm:items-center" style={delay(280)}>
            <a href="#contact" className="btn btn-accent group !bg-accent !px-8 !py-4 text-base hover:!bg-ink hover:!text-paper">
              Let's work together
              <ArrowUpRight size={18} aria-hidden="true" className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
            <div className="flex items-center gap-3">
              <a href="#projects" className="btn btn-ghost !px-7 !py-4 text-base">
                View projects
              </a>
              <a
                href={site.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="btn btn-ghost !h-[3.4rem] !w-[3.4rem] !p-0"
              >
                <GitHubIcon size={20} />
              </a>
            </div>
          </div>

          <a
            href="#projects"
            className="rise group mt-14 hidden items-center gap-3 text-sm font-medium text-muted transition-colors hover:text-ink lg:inline-flex"
            style={delay(340)}
          >
            <span className="grid h-10 w-10 place-items-center rounded-full border border-ink/15 transition-colors duration-300 group-hover:border-accent group-hover:bg-accent">
              <ArrowDown size={16} className="transition-transform duration-300 group-hover:translate-y-0.5" />
            </span>
            Scroll to explore
          </a>
        </div>

        {/* Profile card: explicit aspect ratio reserves space, so no layout shift */}
        <div className="rise relative mx-auto w-full max-w-md lg:ml-auto" style={delay(120)}>
          <div aria-hidden="true" className="absolute -right-6 -top-6 h-40 w-40 rounded-full bg-accent/25 blur-3xl" />

          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-sand shadow-2xl shadow-ink/10 ring-1 ring-ink/5">
            <img
              src={asset('images/profile-800.webp')}
              srcSet={`${asset('images/profile-480.webp')} 480w, ${asset('images/profile-800.webp')} 800w`}
              sizes="(min-width: 1024px) 420px, 90vw"
              width={800}
              height={1067}
              alt={`Portrait of ${site.name}`}
              fetchPriority="high"
              decoding="async"
              className="h-full w-full object-cover object-[center_22%]"
            />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

            <div className="absolute inset-x-0 bottom-0 p-7 text-white sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/70">Junior full-stack developer</p>
              <p className="mt-2 text-3xl font-semibold tracking-tight">
                {site.name}
                <span className="text-accent">.</span>
              </p>
              <p className="mt-4 flex items-center gap-2 border-t border-white/25 pt-4 text-xs font-medium tracking-wide text-white/80">
                <MapPin size={14} aria-hidden="true" />
                {site.location}
              </p>
            </div>
          </div>

          <div
            className="float absolute -left-3 top-10 hidden rounded-2xl border border-line bg-white/95 px-4 py-3 shadow-xl shadow-ink/10 sm:block lg:-left-10"
            aria-hidden="true"
          >
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">Main stack</p>
            <p className="mt-1 text-sm font-semibold">React · TypeScript</p>
          </div>
          <div
            className="float absolute -bottom-9 right-6 hidden rounded-2xl border border-line bg-white/95 px-4 py-3 shadow-xl shadow-ink/10 [animation-delay:-3s] sm:block"
            aria-hidden="true"
          >
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">Backend</p>
            <p className="mt-1 text-sm font-semibold">Node · Express · Supabase</p>
          </div>
        </div>
      </div>
    </section>
  )
}
