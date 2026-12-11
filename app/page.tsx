import InlineLink from './components/inline-link'
import { site } from './site'

// Draft bio — rewrite freely in your own voice.
export default function Page() {
  return (
    <section>
      <h1 className="mb-8 text-2xl font-semibold tracking-tighter">{site.name}</h1>
      <div className={site.photo ? 'grid gap-8 sm:grid-cols-3' : ''}>
        <div className="flex flex-col gap-6 sm:col-span-2 text-neutral-200">
          <p>
            Based in London, with a maths background (BA in Mathematics, minor in
            Computer Science, Dartmouth).
          </p>
          <p>
            For the last few years I&apos;ve taught AI and machine learning, writing
            curriculum as Python notebooks and learning the material well enough to
            teach it. I&apos;m now moving into AI safety and governance. If
            you&apos;re working on either and want a collaborator, please get in
            touch.
          </p>
          <p>
            I also like building small games and tools, a few of which are on my{' '}
            <InlineLink href="/projects">projects</InlineLink> page. Away from the
            screen I climb, and I&apos;ve spent years teaching climbing and vertical
            rescue.
          </p>
        </div>
        {site.photo && (
          <div className="order-first w-40 sm:order-none sm:w-auto">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={site.photo} alt={site.name} className="rounded" />
          </div>
        )}
      </div>
    </section>
  )
}
