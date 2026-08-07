import { useParams, Navigate, Link } from 'react-router-dom'
import DOMPurify from 'dompurify'
import { Container } from '../components/layout/Container'
import { Breadcrumbs } from '../components/common/Breadcrumbs'
import { CTASection } from '../components/content/CTASection'
import { getBlogPostBySlug, getRelatedPosts } from '../data/blog'
import { formatDate } from '../utils/format'
import { Seo, breadcrumbSchema } from '../utils/seo'
import './blog.css'

export function BlogArticle() {
  const { slug } = useParams<{ slug: string }>()
  const post = slug ? getBlogPostBySlug(slug) : undefined

  if (!post) return <Navigate to="/blog" replace />

  const related = getRelatedPosts(post.id, 3)
  const cleanHtml = DOMPurify.sanitize(post.body)

  return (
    <>
      <Seo
        title={`${post.title} | Blog | Crown Dental Care`}
        description={post.excerpt}
        path={`/blog/${post.slug}`}
        jsonLd={[
          breadcrumbSchema([{ label: 'Home', href: '/' }, { label: 'Blog', href: '/blog' }, { label: post.title }]),
          {
            '@context': 'https://schema.org',
            '@type': 'BlogPosting',
            headline: post.title,
            description: post.excerpt,
            author: { '@type': 'Person', name: post.author },
            datePublished: post.publishDate,
          },
        ]}
      />
      <Container>
        <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Blog', href: '/blog' }, { label: post.title }]} />
      </Container>

      <section className="section" style={{ paddingTop: 0 }}>
        <Container width="narrow">
          <p className="blog-article-kicker">{post.category} guide</p>
          <h1>{post.title}</h1>
          <p className="blog-article-meta">By {post.author} &middot; {formatDate(post.publishDate)} &middot; {post.readingTime} min read</p>
          <div className="blog-card-image-placeholder blog-article-image" data-category={post.category} aria-hidden="true" />
          <div className="article-trust-note">
            <strong>Read this before your consultation</strong>
            <span>This guide is educational, not a diagnosis. The final treatment plan depends on examination, scans, and your comfort goals.</span>
          </div>
          <div className="blog-body" dangerouslySetInnerHTML={{ __html: cleanHtml }} />
        </Container>
      </section>

      {related.length > 0 && (
        <section className="section section-tint">
          <Container>
            <h2 className="text-center">You Might Also Like</h2>
            <div className="blog-grid">
              {related.map((r) => (
                <article className="blog-card" key={r.id}>
                  <Link to={`/blog/${r.slug}`} className="blog-card-image-link">
                    <div className="blog-card-image-placeholder" aria-hidden="true" />
                  </Link>
                  <div className="blog-card-body">
                    <h3><Link to={`/blog/${r.slug}`}>{r.title}</Link></h3>
                    <p>{r.excerpt}</p>
                  </div>
                </article>
              ))}
            </div>
          </Container>
        </section>
      )}

      <CTASection heading="Ready to Take the Next Step?" subtext="Pick a consultation time and continue to WhatsApp with your request already written." bookingLabel="Pick a Consultation Time" />
    </>
  )
}
