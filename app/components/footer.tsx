import { links } from '../site'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="mb-16 mt-20">
      <ul className="-ml-[8px] flex flex-row flex-wrap text-neutral-100">
        {links
          .filter((l) => l.href)
          .map((l) => (
            <li key={l.name}>
              <a
                href={l.href}
                target={l.href.startsWith('mailto:') ? undefined : '_blank'}
                rel="noopener noreferrer"
                className="highlight-link inline-block py-0.5 px-1.5 m-1"
              >
                {l.name}
              </a>
            </li>
          ))}
      </ul>
      <p className="mt-8 text-neutral-400">© {year}</p>
    </footer>
  )
}
