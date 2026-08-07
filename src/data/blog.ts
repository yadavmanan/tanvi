export interface BlogPost {
  id: string
  title: string
  slug: string
  author: string
  category: 'dental' | 'aesthetic' | 'news'
  publishDate: string
  featuredImage: string
  excerpt: string
  body: string
  readingTime: number
  relatedSlugs: string[]
}

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'b1',
    title: 'Does a Root Canal Hurt? Debunking Common Myths',
    slug: 'does-root-canal-hurt',
    author: 'Dr. Tanvi Yadav',
    category: 'dental',
    publishDate: '2026-06-01',
    featuredImage: '/assets/images/blog-rct.jpg',
    excerpt: 'Root canal treatment has an outsized reputation for pain. Here is what the procedure actually feels like with modern anaesthesia and rotary instruments.',
    body: `<p>Few dental procedures carry as much unearned fear as the root canal. Ask most people what they imagine, and you'll hear words like "agony" or "the worst thing ever." The reality, especially with today's technology, is very different.</p>
<h2>Where the fear comes from</h2>
<p>The pain most people associate with root canal treatment actually comes from the infection that makes the treatment necessary — not from the treatment itself. An infected or inflamed tooth pulp is genuinely painful. The procedure that follows is designed to relieve that pain, not add to it.</p>
<h2>What modern RCT actually feels like</h2>
<p>With local anaesthesia fully numbing the area, most patients feel pressure and vibration during treatment, not pain. Rotary instruments — mechanical tools that clean and shape the canal — have replaced older hand-filing techniques, cutting treatment time and discomfort significantly.</p>
<h2>What to expect afterward</h2>
<p>Mild tenderness for a day or two is normal, similar to what you'd feel after a filling. Over-the-counter pain relief is usually sufficient.</p>
<p>If you've been avoiding a root canal out of fear, we'd encourage you to come in for an assessment. Most patients tell us afterward that it was far more comfortable than they expected.</p>`,
    readingTime: 5,
    relatedSlugs: ['root-canal-treatment', 'dental-crowns-and-bridges'],
  },
  {
    id: 'b2',
    title: 'How Much Does a Dental Implant Cost in Gurgaon?',
    slug: 'dental-implant-cost-gurgaon',
    author: 'Crown Dental Team',
    category: 'dental',
    publishDate: '2026-06-15',
    featuredImage: '/assets/images/blog-implant-cost.jpg',
    excerpt: 'A transparent breakdown of what goes into the cost of a dental implant, and why prices vary so much between clinics.',
    body: `<p>One of the most common questions we get is: "how much will my implant actually cost?" The honest answer is that it depends on your case — but we can break down exactly what you're paying for.</p>
<h2>The three components</h2>
<p>A single-tooth implant has three parts: the titanium post (₹35,000–40,000), the abutment that connects the post to the crown (₹8,000–12,000), and the crown itself (₹15,000–25,000). Together, a typical single-tooth implant runs ₹58,000–77,000.</p>
<h2>What can add to the cost</h2>
<p>If your jawbone has lost density, bone grafting (₹15,000–20,000) may be needed before the implant can be placed. Implant brand also matters — premium systems cost more but often come with longer-term data and warranties.</p>
<h2>Why we publish price ranges instead of a single number</h2>
<p>Every mouth is different. A quote made without an X-ray or a clinical exam isn't a real quote. We give you an exact number after your consultation, once we can see your specific case.</p>`,
    readingTime: 6,
    relatedSlugs: ['dental-implants'],
  },
  {
    id: 'b3',
    title: 'Laser Hair Removal vs. Waxing: What Actually Works Long-Term?',
    slug: 'laser-hair-removal-vs-waxing',
    author: 'Crown Dental Team',
    category: 'aesthetic',
    publishDate: '2026-06-22',
    featuredImage: '/assets/images/blog-laser-hair.jpg',
    excerpt: 'Waxing and laser hair removal solve the same problem in very different ways. Here is how to think about the trade-off.',
    body: `<p>Waxing has been the default hair removal method for decades — but it's a maintenance routine, not a solution. Laser hair removal takes a different approach.</p>
<h2>How they compare</h2>
<p>Waxing pulls hair from the root, and results last 3–4 weeks before regrowth. Laser hair removal targets the hair follicle itself with light energy, disrupting future growth over a series of sessions.</p>
<h2>The real trade-off</h2>
<p>Waxing has a lower upfront cost per session but requires ongoing appointments indefinitely. Laser hair removal costs more per session initially but leads to significantly reduced hair growth after a full course (typically 6–8 sessions), with only occasional maintenance needed after that.</p>
<h2>Which is right for you?</h2>
<p>If you're committed to a long-term routine and want to stop thinking about hair removal, laser is the better investment. If you need a one-off solution before an event, waxing remains a reasonable choice.</p>`,
    readingTime: 5,
    relatedSlugs: ['laser-hair-removal'],
  },
  {
    id: 'b4',
    title: '5 Signs You Might Benefit From a Smile Makeover',
    slug: 'signs-you-need-smile-makeover',
    author: 'Dr. Tanvi Yadav',
    category: 'dental',
    publishDate: '2026-07-01',
    featuredImage: '/assets/images/blog-smile-makeover.jpg',
    excerpt: 'A smile makeover isn\'t just for dramatic transformations. Here are five everyday signs it might be worth a consultation.',
    body: `<p>A smile makeover means different things for different people. For some, it's a full combination of treatments; for others, it's one or two targeted changes. Here are signs it's worth exploring.</p>
<h2>1. You cover your mouth when you laugh</h2>
<p>If you find yourself instinctively hiding your smile in photos or conversations, that's worth addressing — not because of how you look to others, but because of how it affects your confidence day to day.</p>
<h2>2. Discolouration bothers you more than it used to</h2>
<p>Coffee, tea, and age naturally darken enamel. Whitening is often the simplest, most affordable first step.</p>
<h2>3. You have small gaps or chips you've learned to ignore</h2>
<p>Minor cosmetic issues are often correctable with bonding or veneers in a single visit.</p>
<h2>4. Your teeth look uneven in photos</h2>
<p>Uneven length or shape is a common concern that veneers or minor reshaping can address without orthodontics.</p>
<h2>5. You've never had a cosmetic consultation</h2>
<p>Many people don't realise how much is possible until they sit down and talk through their options. A consultation costs nothing but time, and it gives you a clear picture of what's achievable and at what cost.</p>`,
    readingTime: 5,
    relatedSlugs: ['smile-makeover', 'veneers', 'teeth-whitening'],
  },
  {
    id: 'b5',
    title: 'Adult Acne: Why It Happens and How to Treat It',
    slug: 'adult-acne-treatment-guide',
    author: 'Crown Dental Team',
    category: 'aesthetic',
    publishDate: '2026-07-10',
    featuredImage: '/assets/images/blog-adult-acne.jpg',
    excerpt: 'Acne after 30 has different causes than teenage breakouts — and needs a different treatment approach.',
    body: `<p>Adult acne can feel especially frustrating because it often shows up after years of clear skin. Understanding why it happens is the first step to treating it effectively.</p>
<h2>Common causes</h2>
<p>Hormonal fluctuations, stress, certain medications, and even skincare products marketed for "anti-aging" can trigger adult breakouts. Unlike teenage acne, adult acne tends to appear along the jawline and chin.</p>
<h2>Why generic products often don't work</h2>
<p>Over-the-counter acne products are formulated for oilier, teenage skin types. Adult skin is often simultaneously acne-prone and more sensitive, which is why a one-size-fits-all product can worsen irritation without clearing breakouts.</p>
<h2>A clinical approach</h2>
<p>We start with an assessment to understand your triggers, then combine clinical-grade treatments (peels, targeted actives) with a simplified home routine. Most patients see visible improvement within 4–6 sessions.</p>`,
    readingTime: 5,
    relatedSlugs: ['acne-and-acne-scar-treatment', 'hydrafacial'],
  },
]

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((p) => p.slug === slug)
}

export function getRelatedPosts(currentId: string, limit = 3): BlogPost[] {
  return BLOG_POSTS.filter((p) => p.id !== currentId).slice(0, limit)
}
