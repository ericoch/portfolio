// Everything personal lives here, so the rest of the site rarely needs touching.

export const site = {
  // TODO: add your surname
  name: 'Eric',
  description: 'Maths graduate in London, moving into AI safety and governance.',
  // Set this to your domain once you have one (used for metadata and the sitemap).
  url: 'https://ericoch.vercel.app',
  // Optional: drop a portrait in public/images/ and set e.g. '/images/eric.jpg'.
  photo: null as string | null,
}

// Footer links. Leave href empty ('') to hide a link until you have it.
export const links: { name: string; href: string }[] = [
  { name: 'github', href: 'https://github.com/ericoch' },
  { name: 'linkedin', href: '' }, // TODO
  { name: 'cv', href: '' }, // TODO: put cv.pdf in public/ and set '/cv.pdf'
  { name: 'email', href: '' }, // TODO: 'mailto:you@example.com'
]

export const nav: { href: string; name: string }[] = [
  { href: '/', name: 'home' },
  { href: '/projects', name: 'projects' },
]
