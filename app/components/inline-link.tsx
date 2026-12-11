import Link from 'next/link'

export default function InlineLink({
  href,
  children,
}: {
  href: string
  children: React.ReactNode
}) {
  const external = /^https?:\/\//.test(href)
  return (
    <Link
      href={href}
      className="inline-link"
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {children}
    </Link>
  )
}
