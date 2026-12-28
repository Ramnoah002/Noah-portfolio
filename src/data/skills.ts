import { Database, Laptop, Layers, Server, Wrench, type LucideIcon } from 'lucide-react'

export type SkillGroup = {
  title: string
  description: string
  icon: LucideIcon
  skills: string[]
  /** Grid columns on large screens (6-column grid) */
  span: 2 | 3
}

export const skillGroups: SkillGroup[] = [
  {
    title: 'Frontend',
    description: 'Component-based, responsive interfaces with a focus on clean structure.',
    icon: Layers,
    skills: ['React', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS', 'Vite'],
    span: 3,
  },
  {
    title: 'Backend & auth',
    description: 'REST APIs, authentication and role-based access control.',
    icon: Server,
    skills: ['Node.js', 'Express.js', 'REST APIs', 'JWT', 'bcrypt'],
    span: 3,
  },
  {
    title: 'Data',
    description: 'Storing, querying and securing application data.',
    icon: Database,
    skills: ['MongoDB', 'Supabase', 'PostgreSQL', 'Firebase'],
    span: 2,
  },
  {
    title: 'Tools',
    description: 'My day-to-day development workflow.',
    icon: Wrench,
    skills: ['Git', 'GitHub', 'VS Code', 'npm', 'DevTools', 'Postman'],
    span: 2,
  },
  {
    title: 'IT support',
    description: 'Practical help for people and systems.',
    icon: Laptop,
    skills: ['Troubleshooting', 'Software setup', 'User support', 'Documentation'],
    span: 2,
  },
]

export const learningNow = ['Advanced TypeScript', 'Testing (Vitest, Supertest)', 'Row Level Security', 'API design', 'Deployment & CI']
