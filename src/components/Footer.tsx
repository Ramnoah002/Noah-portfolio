import { ArrowUp, ArrowUpRight } from 'lucide-react'
import { navLinks, site } from '../data/site'

export default function Footer() {
  return (
    <footer className="on-dark bg-ink px-6 pb-8 text-paper lg:px-10">
      <div className="mx-auto max-w-7xl border-t border-white/15 pt-10">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <a href="#home" className="text-2xl font-semibold tracking-tight">
              Noah<span className="text-accent">.</span>
            </a>
            <p className="mt-3 max-w-sm text-sm leading-7 text-paper/60">
              Building useful digital experiences and practical technology solutions.
            </p>
          </div>

          <nav aria-label="Footer" className="flex flex-wrap gap-x-7 gap-y-3 text-sm text-paper/70">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className="transition-colors hover:text-accent">
                {link.label}
              </a>
            ))}
          </nav>

          <a
            href="#home"
            aria-label="Back to top"
            className="group grid h-12 w-12 place-items-center rounded-full border border-white/25 transition-[background-color,border-color,transform] duration-300 hover:-translate-y-1 hover:border-accent hover:bg-accent hover:text-ink"
          >
            <ArrowUp size={20} aria-hidden="true" />
          </a>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-3 border-t border-white/15 pt-6 text-xs text-paper/50 sm:flex-row">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <a href={site.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 transition-colors hover:text-accent">
            Built with React, TypeScript &amp; Tailwind <ArrowUpRight size={13} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  )
}
