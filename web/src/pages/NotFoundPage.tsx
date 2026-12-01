import { PageHero } from '../components/PageHero'
import { Button } from '../components/Button'

export function NotFoundPage() {
  return (
    <PageHero eyebrow="Error 404" title="This page doesn’t exist (yet)" color="yellow">
      <p>The link may be broken or the page may have moved. But you can still find your way.</p>
      <Button to="/">Back to home</Button>
    </PageHero>
  )
}
