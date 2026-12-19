import { Link } from 'react-router'

import { Container } from '../components/layout/container'

export function NotFoundPage() {
  return (
    <div className="flex flex-1 items-center py-12 sm:py-16">
      <Container>
        <div className="space-y-4 text-center">
          <h1 className="font-heading text-3xl font-semibold tracking-tight">Page not found</h1>

          <p className="text-muted">The page you requested does not exist.</p>

          <Link to="/" className="inline-block text-accent hover:underline">
            Return home
          </Link>
        </div>
      </Container>
    </div>
  )
}
