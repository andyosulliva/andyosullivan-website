import Image from 'next/image'

const TRUSTED_BRANDS = [
  'BBC', 'Deloitte', 'PwC', 'Accenture',
  'The Guardian', 'EY', 'Grant Thornton', 'Vodafone', 'Investec',
]

const PROBLEMS = [
  'You stay quiet in meetings even when you have something valuable to contribute. Less experienced colleagues speak up freely and get noticed, while you hold back.',
  'Your mind goes blank when a senior leader asks you a question. The answer is there but the pressure of being put on the spot makes it impossible to access.',
  'Your voice shakes or your heart races when you know attention is about to turn to you. The physical symptoms of speaking anxiety are visible and feel impossible to control.',
  'The anxiety starts before you even get in the room. You spend the night before a presentation or important meeting running through everything that could go wrong.',
  'You know your subject and you are good at your job. But the fear of being judged or seen to struggle stops you from contributing with the confidence your experience deserves.',
  'You have tried breathing techniques and positive thinking. They help briefly but nothing has changed the underlying pattern. Speaking up at work still feels harder than it should.',
]

const EXPERTISE = [
  {
    number: '01',
    title: 'Speaking Anxiety in Meetings',
    body: 'Working with professionals who hesitate, overthink, or stay quiet in meetings despite having something valuable to contribute. Focused on the specific pressure of senior leaders in the room.',
  },
  {
    number: '02',
    title: 'Presentation Anxiety',
    body: 'Helping professionals manage the anxiety that builds before and during presentations at work. Focused on staying composed under scrutiny and responding confidently to difficult questions.',
  },
  {
    number: '03',
    title: 'Speaking Confidence at Work',
    body: 'One-to-one coaching for professionals who know their subject but freeze when attention turns to them. Building the ability to contribute clearly and consistently in high-stakes situations.',
  },
]

const BLOG_POSTS = [
  {
    href: 'https://www.confidentyou.training/post/fear-of-speaking-up-in-meetings',
    title: 'Fear of Speaking Up in Meetings',
    excerpt: 'Why experienced professionals freeze, hesitate, or stay quiet at work — and what actually helps.',
  },
  {
    href: 'https://www.confidentyou.training/post/managing-presentation-anxiety',
    title: 'Presentation Nerves at Work',
    excerpt: 'Why resisting presentation nerves makes things worse, and what actually changes the experience.',
  },
  {
    href: 'https://www.confidentyou.training/post/why-my-mind-goes-blank-in-meetings-what-happens-when-you-re-put-on-the-spot',
    title: 'Why You Go Blank in Meetings',
    excerpt: 'What is actually happening when your mind goes blank and how to recover without losing your thread.',
  },
]

export default function Home() {
  return (
    <>
      {/* ── NAV ─────────────────────────────────────────────── */}
      <nav className="nav">
        <div className="nav-inner">
          <div className="nav-left">
            <a href="/" className="nav-name">Andy O&apos;Sullivan</a>
            <a
              href="https://www.confidentyou.training"
              className="nav-cy"
              target="_blank"
              rel="noopener noreferrer"
            >
              Confident You Training
            </a>
          </div>

          <ul className="nav-links">
            <li><a href="#story" className="nav-link">My Story</a></li>
            <li><a href="#expertise" className="nav-link">Expertise</a></li>
            <li><a href="#testimonials" className="nav-link">Reviews</a></li>
            <li><a href="#contact" className="nav-link">Contact</a></li>
            <li>
              <a
                href="https://www.confidentyou.training/public-speaking-confidence-consultation"
                className="nav-cta"
              >
                Book a Call
              </a>
            </li>
          </ul>
        </div>
      </nav>

      {/* ── HERO ────────────────────────────────────────────── */}
      <section className="hero">
        <div className="hero-inner">
          <div className="hero-text">
            <p className="hero-eyebrow">
              <span className="eyebrow-line" aria-hidden="true" />
              Public Speaking Coach · London
            </p>
            <h1>
              Andy<br />
              <em>O&apos;Sullivan</em>
            </h1>
            <p className="hero-role">
              Speaking Anxiety Expert &amp; Public Speaking Coach<br />
              20+ Years · London &amp; Online Across the UK
            </p>
            <p className="hero-desc">
              Working one-to-one with professionals across London and the UK who want to speak with
              confidence in meetings and presentations. Trusted by professionals from the BBC,
              Deloitte, PwC, Accenture and The Guardian.
            </p>
            <div className="hero-ctas">
              <a
                href="https://www.confidentyou.training/public-speaking-confidence-consultation"
                className="btn-primary"
              >
                Book a Free Consultation
              </a>
              <a href="#story" className="btn-outline">My Story</a>
            </div>
            <a
              href="https://www.confidentyou.training"
              className="confident-link"
              target="_blank"
              rel="noopener noreferrer"
            >
              Visit Confident You Training →
            </a>
          </div>

          <div className="hero-image-wrap">
            <Image
              src="/andy-transparent.png"
              alt="Andy O'Sullivan — Public Speaking Coach London"
              width={520}
              height={680}
              priority
              className="hero-img"
            />
          </div>
        </div>
      </section>

      {/* ── TRUSTED ─────────────────────────────────────────── */}
      <div className="trusted">
        <div className="trusted-inner">
          <p className="trusted-label">Trusted by professionals from</p>
          <div className="trusted-tags">
            {TRUSTED_BRANDS.map((b) => (
              <span key={b} className="trusted-tag">{b}</span>
            ))}
          </div>
        </div>
      </div>

      {/* ── STORY ───────────────────────────────────────────── */}
      <section id="story" className="section">
        <div className="section-inner">
          <div className="story-grid">
            <div>
              <p className="section-label">My Story</p>
              <h2>
                From panic attack to{' '}
                <em>public speaking coach</em>
              </h2>
              <p className="body-text">
                For years, Andy O&apos;Sullivan stayed quiet in meetings. He watched colleagues who
                spoke up gain recognition and progress, while he was overlooked. At one point, after
                signing up for a public speaking training event, a panic attack prevented him from
                attending.
              </p>
              <p className="body-text">
                Determined to change this, he returned the following week and faced the challenge
                directly. That decision changed everything.
              </p>
              <p className="body-text">
                After overcoming his fear of speaking, Andy progressed into senior leadership by
                contributing confidently in meetings and presentations. He has since spent over 20
                years helping other professionals do the same.
              </p>
              <p className="body-text">
                Today, Andy O&apos;Sullivan is a <strong>5-time bestselling author</strong> and one
                of the UK&apos;s most experienced public speaking coaches, working one-to-one with
                professionals across London and the UK who want to speak with confidence in
                high-stakes workplace situations.
              </p>
            </div>

            <div>
              <blockquote className="pullquote">
                <p>
                  &ldquo;The professionals who stay quiet in meetings are usually the ones paying
                  closest attention. The problem is never knowledge. It is always the anxiety around
                  being seen.&rdquo;
                </p>
              </blockquote>
              <p className="story-note">
                Andy&apos;s one-to-one coaching is delivered through{' '}
                <a
                  href="https://www.confidentyou.training"
                  className="inline-link"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Confident You Training
                </a>
                , his London-based public speaking coaching practice. Professionals across the UK
                work with Andy online, with in-person sessions available in London.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── PROBLEMS ────────────────────────────────────────── */}
      <section className="problems-section">
        <div className="section-inner">
          <p className="section-label">Who Andy Works With</p>
          <h2>Does any of this sound <em>familiar?</em></h2>
          <div className="problems-grid">
            {PROBLEMS.map((p, i) => (
              <div key={i} className="problem-item">
                <p>{p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── EXPERTISE ───────────────────────────────────────── */}
      <section id="expertise" className="section">
        <div className="section-inner">
          <p className="section-label">Expertise</p>
          <h2>What Andy <em>specialises in</em></h2>
          <div className="expertise-grid">
            {EXPERTISE.map((e) => (
              <div key={e.number} className="expertise-card">
                <span className="expertise-number">{e.number}</span>
                <h3>{e.title}</h3>
                <p className="expertise-body">{e.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── BOOKS ───────────────────────────────────────────── */}
      <section className="books-section">
        <div className="section-inner">
          <p className="section-label">Published Works</p>
          <h2>5-Time <em>Bestselling Author</em></h2>
          <div className="books-text">
            <p className="body-text">
              Andy O&apos;Sullivan is a 5-time bestselling author on the subjects of public
              speaking, communication confidence, and overcoming speaking anxiety at work. His books
              draw directly on over 20 years of experience coaching professionals across London and
              the UK.
            </p>
            <p className="body-text">
              His writing is grounded in the real experiences of professionals who struggle to speak
              up in meetings, present with confidence, and contribute clearly when the pressure is
              on. The same principles that underpin his books form the foundation of his one-to-one
              coaching at{' '}
              <a
                href="https://www.confidentyou.training"
                className="inline-link"
                target="_blank"
                rel="noopener noreferrer"
              >
                Confident You Training
              </a>
              .
            </p>
          </div>
        </div>
      </section>

      {/* ── BLOG ────────────────────────────────────────────── */}
      <section className="section">
        <div className="section-inner">
          <p className="section-label">Further Reading</p>
          <h2>From the <em>Confident You blog</em></h2>
          <div className="blog-grid">
            {BLOG_POSTS.map((post) => (
              <a
                key={post.href}
                href={post.href}
                className="blog-card"
                target="_blank"
                rel="noopener noreferrer"
              >
                <p className="blog-title">{post.title}</p>
                <p className="blog-excerpt">{post.excerpt}</p>
                <span className="read-more">Read on Confident You →</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ────────────────────────────────────── */}
      <section id="testimonials" className="testimonials-section">
        <div className="section-inner">
          <p className="section-label">Reviews</p>
          <h2>What professionals <em>say</em></h2>
          <div className="rating-bar">
            <span className="stars" aria-label="5 stars">★★★★★</span>
            <span className="rating-text">
              <strong>4.9 out of 5</strong> from 103 verified Google reviews
            </span>
          </div>
          {/* Elfsight reviews widget */}
          {/* eslint-disable-next-line @next/next/no-sync-scripts */}
          <script
            src="https://static.elfsight.com/platform/platform.js"
            data-use-service-core
            defer
          />
          <div
            className="elfsight-app-3b79a0b5-f3b6-46d0-858c-00edb25efae0"
            data-elfsight-app-lazy
          />
        </div>
      </section>

      {/* ── CONTACT ─────────────────────────────────────────── */}
      <section id="contact" className="section">
        <div className="section-inner">
          <div className="contact-grid">
            <div>
              <p className="section-label">Get in Touch</p>
              <h2>Start a <em>conversation</em></h2>
              <p className="body-text">
                If speaking anxiety is affecting your contributions at work and you want to
                understand what one-to-one coaching involves, the first step is a free 30-minute
                consultation.
              </p>
              <p className="body-text">
                You can book directly through Confident You Training or get in touch by email.
              </p>
              <a
                href="https://www.confidentyou.training/public-speaking-confidence-consultation"
                className="btn-primary"
                style={{ marginTop: '1.5rem' }}
              >
                Book a Free Consultation
              </a>
            </div>

            <div>
              <p className="section-label">Contact</p>
              <div className="contact-items">
                <div className="contact-item">
                  <span className="contact-label">Email</span>
                  <a href="mailto:andy@confidentyou.training" className="inline-link">
                    andy@confidentyou.training
                  </a>
                </div>
                <div className="contact-item">
                  <span className="contact-label">Coaching</span>
                  <a
                    href="https://www.confidentyou.training"
                    className="inline-link"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    confidentyou.training
                  </a>
                </div>
                <div className="contact-item">
                  <span className="contact-label">Location</span>
                  <span className="contact-value">London &amp; Online Across the UK</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA BAND ────────────────────────────────────────── */}
      <section className="cta-band">
        <div className="cta-band-inner">
          <span className="cta-eyebrow">One-to-One Coaching</span>
          <h2>Ready to speak with confidence at work?</h2>
          <p className="cta-body">
            Book a free 30-minute consultation to discuss where speaking anxiety is affecting you
            and whether one-to-one coaching is the right fit.
          </p>
          <div className="cta-buttons">
            <a
              href="https://www.confidentyou.training/public-speaking-confidence-consultation"
              className="btn-white"
            >
              Book Your Free Consultation
            </a>
            <a
              href="https://www.confidentyou.training"
              className="btn-outline-white"
              target="_blank"
              rel="noopener noreferrer"
            >
              Visit Confident You Training
            </a>
          </div>
        </div>
      </section>

      {/* ── FOOTER ──────────────────────────────────────────── */}
      <footer>
        <div className="footer-inner">
          <div className="footer-left">
            <span className="footer-name">Andy O&apos;Sullivan</span>
            <span className="footer-copy">© 2026 Andy O&apos;Sullivan. London, UK.</span>
          </div>
          <ul className="footer-links">
            {[
              { href: 'https://www.confidentyou.training', label: 'Confident You Training' },
              { href: 'https://www.confidentyou.training/public-speaking-confidence-consultation', label: 'Book a Consultation' },
              { href: 'mailto:hello@confidentyou.training', label: 'Contact' },
              { href: 'https://www.confidentyou.training/terms-conditions', label: 'Terms & Conditions' },
              { href: 'https://www.confidentyou.training/cookie-policy', label: 'Cookie Policy' },
              { href: 'https://www.confidentyou.training/privacy-policy', label: 'Privacy Policy' },
              { href: 'https://www.confidentyou.training/disclaimer', label: 'Disclaimer' },
            ].map((l) => (
              <li key={l.href}>
                <a href={l.href} className="footer-link">{l.label}</a>
              </li>
            ))}
          </ul>
        </div>
      </footer>
    </>
  )
}
