export { techIcons } from './techIcons'

/** Counts are real and easy to verify. Update them as you ship more. */
export const stats = [
  { value: 4, suffix: '', label: 'Projects built' },
  { value: 2, suffix: '', label: 'Full-stack systems in progress' },
  { value: 3, suffix: '', label: 'Databases worked with' },
  { value: 0, suffix: '', label: 'Hands-on practice', display: 'Daily' },
] as const

export const process = [
  { title: 'Understand', text: 'I start with the real problem: who uses it, what slows them down, and what "done" looks like. Clear acceptance criteria come before any code.' },
  { title: 'Plan', text: 'I break the work into small features, sketch the data model and decide the simplest structure that will still scale. One complete feature at a time.' },
  { title: 'Build', text: 'Clean React and TypeScript on the front, Node and a database behind it, with authentication and role-based access where the app needs it.' },
  { title: 'Test & ship', text: 'I test the happy path and the awkward ones, fix what breaks, then deploy so you can use a real link, not a screenshot.' },
] as const

/** 1–4 segments. Honest labels beat made-up percentages. */
export const skillLevels = [
  { name: 'HTML, CSS & JavaScript', level: 3, label: 'Comfortable' },
  { name: 'React & Tailwind CSS', level: 3, label: 'Comfortable' },
  { name: 'TypeScript', level: 2, label: 'Growing' },
  { name: 'Node.js, Express & REST APIs', level: 2, label: 'Growing' },
  { name: 'Databases & authentication', level: 2, label: 'Growing' },
  { name: 'Testing & deployment', level: 1, label: 'Learning next' },
] as const

export const experience = [
  {
    kicker: 'Current',
    title: 'Administrative Role',
    place: 'Insurance brokerage, Nairobi',
    text: 'Day-to-day work with documentation, customer workflows, compliance and record keeping. It shows me where businesses lose time, and that is the problem my software targets.',
  },
  {
    kicker: 'Client work',
    title: "Web Developer: Lavine's Appeal",
    place: 'Freelance',
    text: 'Designed and built a responsive storefront website for a business selling footwear, handbags and travel bags, and published it live.',
  },
  {
    kicker: 'Personal projects',
    title: 'Full-Stack Builder',
    place: 'IT Helpdesk · ShiftClock · Expense Tracker',
    text: 'Role-based ticketing with JWT auth, a multi-tenant attendance SaaS on Supabase, and a finance tracker: real systems built to learn how complete applications work.',
  },
] as const
