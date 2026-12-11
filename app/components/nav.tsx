'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { nav } from '../site'

export function Navbar() {
  const pathname = usePathname()
  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname?.startsWith(href)

  return (
    <nav className="-ml-[8px] mb-16 tracking-tight flex flex-row flex-wrap">
      {nav.map(({ href, name }) => (
        <Link
          key={href}
          href={href}
          aria-current={isActive(href) ? 'page' : undefined}
          className="highlight-link py-0.5 px-1.5 m-1"
        >
          {name}
        </Link>
      ))}
    </nav>
  )
}
