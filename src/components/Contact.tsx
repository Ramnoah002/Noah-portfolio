import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Check, Copy, Mail, MapPin } from 'lucide-react'
import { site } from '../data/site'
import { GitHubIcon, LinkedInIcon } from './ui/Icons'
import Reveal from './ui/Reveal'

export default function Contact() {
  const [copied, setCopied] = useState(false)
  const timer = useRef<number>(0)

  useEffect(() => () => window.clearTimeout(timer.current), [])

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(site.email)
      setCopied(true)
      window.clearTimeout(timer.current)
      timer.current = window.setTimeout(() => setCopied(false), 2200)
    } catch {
      /* Clipboard blocked: the visible mailto link still works. */
    }
  }

  const mailto = `mailto:${site.email}?subject=${encodeURIComponent('Project or work opportunity')}`

  return (
    <section id="contact" aria-labelledby="contact-heading" className="on-dark relative overflow-hidden bg-ink px-6 py-24 text-paper md:py-32 lg:px-10">
      <div aria-hidden="true" className="absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-accent/15 blur-3xl" />

      <div className="relative mx-auto max-w-7xl">
        <Reveal>
          <p className="eyebrow mb-6 !text-paper/60">Get in touch</p>
        </Reveal>

        <div className="grid gap-16 lg:grid-cols-[1.2fr_0.8fr]">
          <Reveal>
            <h2 id="contact-heading" className="display mb-8 max-w-3xl text-5xl md:text-7xl">
              Have a project or role in mind? <span className="accent-serif">Let's talk.</span>
            </h2>
            <p className="mb-10 max-w-xl leading-8 text-paper/70">
              I'm open to junior developer roles, freelance projects and collaborations involving web development, IT
              support and practical business software.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <a href={mailto} className="btn btn-accent group">
                <Mail size={18} aria-hidden="true" />
                Send me an email
                <ArrowUpRight size={18} aria-hidden="true" className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
              <button type="button" onClick={copyEmail} className="btn btn-ghost-light min-w-[10.5rem]">
                {copied ? <Check size={17} aria-hidden="true" /> : <Copy size={17} aria-hidden="true" />}
                {copied ? 'Email copied' : 'Copy email'}
              </button>
              <span className="sr-only" role="status" aria-live="polite">
                {copied ? 'Email address copied to clipboard' : ''}
              </span>
            </div>
          </Reveal>

          <Reveal delay={120} className="space-y-9 lg:pt-4">
            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-paper/50">Email</p>
              <a href={`mailto:${site.email}`} className="break-all text-lg transition-colors hover:text-accent">
                {site.email}
              </a>
            </div>
            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-paper/50">Based in</p>
              <p className="flex items-center gap-3 text-paper/90">
                <MapPin size={18} aria-hidden="true" className="text-accent" />
                {site.location}
              </p>
            </div>
            <div>
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-paper/50">Find me online</p>
              <div className="flex flex-wrap gap-6">
                <a href={site.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm transition-colors hover:text-accent">
                  <GitHubIcon /> GitHub <ArrowUpRight size={14} aria-hidden="true" />
                </a>
                {site.linkedin && (
                  <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm transition-colors hover:text-accent">
                    <LinkedInIcon /> LinkedIn <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
