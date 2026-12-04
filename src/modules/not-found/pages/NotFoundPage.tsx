import { Link } from 'react-router-dom'
import { Container, buttonVariants } from '@/components/ui'

export default function NotFoundPage() {
  return (
    <Container className="flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
      <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-neutral-500">
        404
      </p>
      <h1 className="mt-4 font-serif text-4xl font-normal tracking-tight text-neutral-900 sm:text-5xl">
        Page not found
      </h1>
      <p className="mt-4 max-w-md text-neutral-600">

        The page you are looking for doesn’t exist or has moved.
      </p>
      <Link to="/" className={buttonVariants({ className: 'mt-8' })}>
        Back to home
      </Link>
    </Container>
  )
}
