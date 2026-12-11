import type { Metadata } from 'next'
import { projects } from './projects'

export const metadata: Metadata = {
  title: 'Projects',
  description: 'Games and tools I have built.',
}

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-[18px] h-[18px]" aria-hidden>
      <path d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2.2c-3.3.7-4-1.4-4-1.4-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.3 4.7 18.3 5 18.3 5c.7 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .3" />
    </svg>
  )
}

function PlayIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="w-[18px] h-[18px]" aria-hidden>
      <circle cx="12" cy="12" r="10" />
      <path d="M10 8.5v7l5.5-3.5z" fill="currentColor" />
    </svg>
  )
}

function IconLink({ href, label, children }: { href: string; label: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      title={label}
      className="text-white opacity-60 hover:opacity-100 transition-opacity duration-200"
    >
      {children}
    </a>
  )
}

export default function Page() {
  return (
    <section>
      <h1 className="mb-8 text-2xl font-semibold tracking-tighter">Projects</h1>
      <div className="flex flex-col space-y-10">
        {projects.map((p) => {
          const main = p.play ?? p.github
          return (
            <section key={p.name} className="flex items-start gap-5">
              <a
                href={main}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 transition-transform duration-200 hover:scale-110"
                tabIndex={-1}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.logo} width={64} height={64} alt="" />
              </a>
              <div>
                <h2 className="text-xl font-semibold tracking-tighter mb-1 flex items-center gap-3">
                  <a href={main} target="_blank" rel="noopener noreferrer">
                    <span className="highlight-link p-1 -m-1">{p.name}</span>
                  </a>
                  <span className="flex items-center gap-2.5">
                    {p.play && (
                      <IconLink href={p.play} label={`Play ${p.name}`}>
                        <PlayIcon />
                      </IconLink>
                    )}
                    {p.github && (
                      <IconLink href={p.github} label={`${p.name} on GitHub`}>
                        <GitHubIcon />
                      </IconLink>
                    )}
                  </span>
                  {p.year && (
                    <span className="text-sm font-normal tracking-normal text-neutral-500">
                      {p.year}
                    </span>
                  )}
                </h2>
                <p className="text-neutral-200">{p.description}</p>
              </div>
            </section>
          )
        })}
      </div>
    </section>
  )
}
