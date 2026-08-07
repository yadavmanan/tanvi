import { Link } from 'react-router-dom'
import { BookOpenCheck } from 'lucide-react'
import { Container } from '../components/layout/Container'
import { Breadcrumbs } from '../components/common/Breadcrumbs'
import { BLOG_POSTS } from '../data/blog'
import { formatDate } from '../utils/format'
import { Seo, breadcrumbSchema } from '../utils/seo'
import './blog.css'

export function Blog() {
  const featuredPost = BLOG_POSTS[0]
  const remainingPosts = BLOG_POSTS.slice(1)

  return (
    <>
      <Seo
        title="Blog | Crown Dental Care Gurgaon"
        description="Expert articles on dental health, cosmetic dentistry, and aesthetic treatments. Tips and insights from Dr. Tanvi."
        path="/blog"
        jsonLd={breadcrumbSchema([{ label: 'Home', href: '/' }, { label: 'Blog' }])}
      />
      <Container>
        <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Blog' }]} />
      </Container>

      <section className="section-tint page-header">
        <Container className="text-center">
          <span className="section-kicker">Doctor-led reading</span>
          <h1>Clear Answers Before You Book</h1>
          <p className="section-lead">Plain-language explainers on pain, cost, smile design, skin care, and treatment choices from the Crown team.</p>
        </Container>
      </section>

      <section className="section">
        <Container>
          <article className="blog-featured-card">
            <Link to={`/blog/${featuredPost.slug}`} className="blog-featured-media" aria-label={featuredPost.title}>
              <BookOpenCheck size={34} aria-hidden="true" />
            </Link>
            <div className="blog-featured-body">
              <p className="blog-card-meta">Featured guide &middot; {formatDate(featuredPost.publishDate)} &middot; {featuredPost.readingTime} min read</p>
              <h2><Link to={`/blog/${featuredPost.slug}`}>{featuredPost.title}</Link></h2>
              <p>{featuredPost.excerpt}</p>
              <Link to={`/blog/${featuredPost.slug}`} className="blog-card-cta">Read the guide &rarr;</Link>
            </div>
          </article>
          <div className="blog-grid">
            {remainingPosts.map((post) => (
              <article className="blog-card" key={post.id}>
                <Link to={`/blog/${post.slug}`} className="blog-card-image-link">
                  <div className="blog-card-image-placeholder" data-category={post.category} aria-hidden="true" />
                </Link>
                <div className="blog-card-body">
                  <p className="blog-card-meta">{post.category} &middot; {formatDate(post.publishDate)} &middot; {post.readingTime} min read</p>
                  <h3><Link to={`/blog/${post.slug}`}>{post.title}</Link></h3>
                  <p>{post.excerpt}</p>
                  <Link to={`/blog/${post.slug}`} className="blog-card-cta">Read Full Article &rarr;</Link>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>
    </>
  )
}
