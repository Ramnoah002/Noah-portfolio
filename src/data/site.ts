export const site = {
  name: 'Noah Luvisia',
  email: 'ramnoah002@gmail.com',
  location: 'Nairobi, Kenya',
  github: 'https://github.com/Ramnoah002',
  // Add your real profile URL to show the LinkedIn link, e.g.
  // 'https://www.linkedin.com/in/your-handle'. Empty = link is hidden.
  linkedin: '',
  // International format, digits only (254 = Kenya). Empty = floating WhatsApp button is hidden.
  whatsapp: '254748716385',
} as const

/** Resolve a file in /public so it works under the GitHub Pages base path. */
export const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`

export const navLinks = [
  { label: 'Work', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
] as const
