import { Link, useParams } from 'react-router'

import { Container } from '../components/layout/container'

export function ProjectDetailPage() {
  const { slug } = useParams<'slug'>()

  return (
    <div className="py-12 sm:py-16">
      <Container>
        <div className="space-y-4">
          <h1 className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
            Project details
          </h1>

          <p className="font-mono text-sm wrap-break-word text-muted">Project: {slug}</p>

          <Link to="/projects" className="inline-block text-accent hover:underline">
            Return to projects
          </Link>
        </div>
      </Container>
    </div>
  )
}
