import { Container } from '../components/layout/Container'
import { NavButton } from '../components/common/Button'
import { Seo } from '../utils/seo'

export function NotFound() {
  return (
    <>
      <Seo title="Page Not Found | Crown Dental Care" description="The page you're looking for doesn't exist." path="/404" noindex />
      <section className="section">
        <Container width="narrow" className="text-center">
          <h1>404 — Page Not Found</h1>
          <p>Sorry, we couldn't find the page you're looking for.</p>
          <NavButton to="/">Back to Home</NavButton>
        </Container>
      </section>
    </>
  )
}
