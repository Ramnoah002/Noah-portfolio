import type { ReactNode } from 'react'
import Reveal from './Reveal'

type Props = {
  id: string
  eyebrow: string
  title: ReactNode
  children?: ReactNode
}

export default function SectionHeading({ id, eyebrow, title, children }: Props) {
  return (
    <Reveal className="mb-12 grid gap-6 md:mb-16 md:grid-cols-[1.3fr_0.7fr] md:items-end md:gap-12">
      <div>
        <p className="eyebrow mb-5">{eyebrow}</p>
        <h2 id={id} className="display max-w-2xl text-4xl sm:text-5xl md:text-6xl">
          {title}
        </h2>
      </div>
      {children && <div className="max-w-md text-base leading-8 text-muted md:justify-self-end">{children}</div>}
    </Reveal>
  )
}
