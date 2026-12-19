import { Link } from 'react-router'

import { Container } from '../components/layout/container'

export function AboutPage() {
  return (
    <div className="py-12 sm:py-16">
      <Container>
        <div className="space-y-4">
          <h1 className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl">About</h1>

          <Link to="/" className="inline-block text-accent hover:underline">
            Return home
          </Link>
        </div>
      </Container>
    </div>
  )
}
