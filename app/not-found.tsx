import InlineLink from './components/inline-link'

export default function NotFound() {
  return (
    <section>
      <h1 className="mb-8 text-2xl font-semibold tracking-tighter">404</h1>
      <p className="text-neutral-200">
        Nothing here. Try the <InlineLink href="/">home page</InlineLink>.
      </p>
    </section>
  )
}
