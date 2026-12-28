export type ProjectLink = { label: string; href: string }

export type ProjectCover =
  | {
      kind: 'image'
      src: string
      alt: string
      width: number
      height: number
      /** Tailwind classes for the media background and image fit */
      bg: string
      fit: 'cover' | 'contain'
    }
  | { kind: 'helpdesk' }

export type Project = {
  id: string
  number: string
  title: string
  category: string
  status: string
  description: string
  tags: string[]
  links: ProjectLink[]
  cover: ProjectCover
  /** Bento width on large screens (12-column grid) */
  span: 'wide' | 'narrow'
}

export const projects: Project[] = [
  {
    id: 'shiftclock',
    number: '01',
    title: 'ShiftClock',
    category: 'Workforce management',
    status: 'In development',
    description:
      'Attendance and shift tracking for teams working across multiple sites, with employee, supervisor and admin roles. Started as a Firebase prototype and is being rebuilt as a multi-tenant app on Supabase with database security policies.',
    tags: ['React', 'Vite', 'Supabase', 'PostgreSQL'],
    links: [{ label: 'Firebase prototype', href: 'https://shiftclock-d1f91.web.app/' }],
    cover: {
      kind: 'image',
      src: 'images/shiftclock.webp',
      alt: 'ShiftClock logo with the tagline "Field-ready time tracking"',
      width: 1280,
      height: 800,
      bg: 'bg-[#01010f]',
      fit: 'cover',
    },
    span: 'wide',
  },
  {
    id: 'helpdesk',
    number: '02',
    title: 'IT Helpdesk System',
    category: 'IT support platform',
    status: 'In development',
    description:
      'A ticketing platform where employees report issues and support staff manage them. Backend work so far: MongoDB models, registration and login, bcrypt password hashing, JWT auth and role-based access control.',
    tags: ['React', 'Node.js', 'Express', 'MongoDB', 'JWT'],
    links: [],
    cover: { kind: 'helpdesk' },
    span: 'narrow',
  },
  {
    id: 'lavines-appeal',
    number: '03',
    title: "Lavine's Appeal",
    category: 'Business website',
    status: 'Live',
    description:
      'A responsive storefront website for a business selling footwear, handbags and travel bags, designed to be clear and easy to browse on phones and desktops.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    links: [{ label: 'Visit live site', href: 'https://ramnoah002.github.io/Lavines-appeal/' }],
    cover: {
      kind: 'image',
      src: 'images/lavines-appeal.webp',
      alt: "A white handbag from the Lavine's Appeal product range",
      width: 960,
      height: 960,
      bg: 'bg-[#8d9096]',
      fit: 'cover',
    },
    span: 'narrow',
  },
  {
    id: 'expense-tracker',
    number: '04',
    title: 'Monthly Expense Tracker',
    category: 'Personal finance',
    status: 'Live',
    description:
      'A small app for recording income and spending and seeing the monthly balance at a glance. Built to practise state handling and data persistence in plain JavaScript.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    links: [{ label: 'Open the app', href: 'https://ramnoah002.github.io/monthly-expense-tracker/' }],
    cover: {
      kind: 'image',
      src: 'images/expense-tracker.webp',
      alt: 'Expense tracker screen showing a category breakdown donut chart',
      width: 222,
      height: 296,
      bg: 'bg-[#e9efe9]',
      fit: 'contain',
    },
    span: 'wide',
  },
]
