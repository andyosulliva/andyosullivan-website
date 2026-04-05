import Image from 'next/image'

const NAV_LINKS = [
  { href: '#story', label: 'My Story' },
  { href: '#expertise', label: 'Expertise' },
  { href: '#testimonials', label: 'Reviews' },
  { href: '#contact', label: 'Contact' },
]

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
      <nav style={styles.nav}>
        <div style={styles.navInner}>
          <div style={styles.navLeft}>
            <a href="/" style={styles.navName}>Andy O&apos;Sullivan</a>
            <a
              href="https://www.confidentyou.training"
              style={styles.navCy}
              target="_blank"
              rel="noopener noreferrer"
            >
              Confident You Training
            </a>
          </div>
          <ul style={styles.navLinks}>
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} style={styles.navLink}>{l.label}</a>
              </li>
            ))}
            <li>
              <a
                href="https://www.confidentyou.training/public-speaking-confidence-consultation"
                style={styles.navCta}
              >
                Book a Call
              </a>
            </li>
          </ul>
        </div>
      </nav>

      {/* ── HERO ────────────────────────────────────────────── */}
      <section style={styles.hero}>
        <div style={styles.heroInner}>
          <div style={styles.heroText}>
            <p style={styles.heroEyebrow}>
              <span style={styles.eyebrowLine} />
              Public Speaking Coach · London
            </p>
            <h1 style={styles.h1}>
              Andy<br />
              <em style={styles.h1Em}>O&apos;Sullivan</em>
            </h1>
            <p style={styles.heroRole}>
              Speaking Anxiety Expert &amp; Public Speaking Coach<br />
              20+ Years · London &amp; Online Across the UK
            </p>
            <p style={styles.heroDesc}>
              Working one-to-one with professionals across London and the UK who want to speak with
              confidence in meetings and presentations. Trusted by professionals from the BBC,
              Deloitte, PwC, Accenture and The Guardian.
            </p>
            <div style={styles.heroCtas}>
              <a
                href="https://www.confidentyou.training/public-speaking-confidence-consultation"
                style={styles.btnPrimary}
              >
                Book a Free Consultation
              </a>
              <a href="#story" style={styles.btnOutline}>My Story</a>
            </div>
            <a
              href="https://www.confidentyou.training"
              style={styles.confidentLink}
              target="_blank"
              rel="noopener noreferrer"
            >
              Visit Confident You Training →
            </a>
          </div>

          <div style={styles.heroImageWrap}>
            <Image
              src="/andy.jpg"
              alt="Andy O'Sullivan — Public Speaking Coach London"
              width={520}
              height={640}
              priority
              style={styles.heroImg}
            />
          </div>
        </div>
      </section>

      {/* ── TRUSTED ─────────────────────────────────────────── */}
      <div style={styles.trusted}>
        <div style={styles.trustedInner}>
          <p style={styles.trustedLabel}>Trusted by professionals from</p>
          <div style={styles.trustedTags}>
            {TRUSTED_BRANDS.map((b) => (
              <span key={b} style={styles.trustedTag}>{b}</span>
            ))}
          </div>
        </div>
      </div>

      {/* ── STORY ───────────────────────────────────────────── */}
      <section id="story" style={styles.section}>
        <div style={styles.sectionInner}>
          <div style={styles.storyGrid}>
            <div>
              <p style={styles.sectionLabel}>My Story</p>
              <h2 style={styles.h2}>
                From panic attack to{' '}
                <em style={styles.h2Em}>public speaking coach</em>
              </h2>
              <p style={styles.bodyText}>
                For years, Andy O&apos;Sullivan stayed quiet in meetings. He watched colleagues who
                spoke up gain recognition and progress, while he was overlooked. At one point, after
                signing up for a public speaking training event, a panic attack prevented him from
                attending.
              </p>
              <p style={styles.bodyText}>
                Determined to change this, he returned the following week and faced the challenge
                directly. That decision changed everything.
              </p>
              <p style={styles.bodyText}>
                After overcoming his fear of speaking, Andy progressed into senior leadership by
                contributing confidently in meetings and presentations. He has since spent over 20
                years helping other professionals do the same.
              </p>
              <p style={styles.bodyText}>
                Today, Andy O&apos;Sullivan is a <strong>5-time bestselling author</strong> and one
                of the UK&apos;s most experienced public speaking coaches, working one-to-one with
                professionals across London and the UK who want to speak with confidence in
                high-stakes workplace situations.
              </p>
            </div>

            <div>
              <blockquote style={styles.pullquote}>
                <p style={styles.pullquoteText}>
                  &ldquo;The professionals who stay quiet in meetings are usually the ones paying
                  closest attention. The problem is never knowledge. It is always the anxiety around
                  being seen.&rdquo;
                </p>
              </blockquote>
              <p style={styles.storyNote}>
                Andy&apos;s one-to-one coaching is delivered through{' '}
                <a
                  href="https://www.confidentyou.training"
                  style={styles.inlineLink}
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
      <section style={styles.problemsSection}>
        <div style={styles.sectionInner}>
          <p style={{ ...styles.sectionLabel, color: 'rgba(201,147,58,0.9)' }}>Who Andy Works With</p>
          <h2 style={{ ...styles.h2, color: '#FFFFFF' }}>
            Does any of this sound <em style={styles.h2Em}>familiar?</em>
          </h2>
          <div style={styles.problemsGrid}>
            {PROBLEMS.map((p, i) => (
              <div key={i} style={styles.problemItem}>
                <p style={styles.problemText}>{p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── EXPERTISE ───────────────────────────────────────── */}
      <section id="expertise" style={styles.section}>
        <div style={styles.sectionInner}>
          <p style={styles.sectionLabel}>Expertise</p>
          <h2 style={styles.h2}>
            What Andy <em style={styles.h2Em}>specialises in</em>
          </h2>
          <div style={styles.expertiseGrid}>
            {EXPERTISE.map((e) => (
              <div key={e.number} style={styles.expertiseCard}>
                <span style={styles.expertiseNumber}>{e.number}</span>
                <h3 style={styles.h3}>{e.title}</h3>
                <p style={styles.expertiseBody}>{e.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── BOOKS ───────────────────────────────────────────── */}
      <section style={styles.booksSection}>
        <div style={styles.sectionInner}>
          <p style={styles.sectionLabel}>Published Works</p>
          <h2 style={styles.h2}>
            5-Time <em style={styles.h2Em}>Bestselling Author</em>
          </h2>
          <div style={styles.booksText}>
            <p style={styles.bodyText}>
              Andy O&apos;Sullivan is a 5-time bestselling author on the subjects of public
              speaking, communication confidence, and overcoming speaking anxiety at work. His books
              draw directly on over 20 years of experience coaching professionals across London and
              the UK.
            </p>
            <p style={styles.bodyText}>
              His writing is grounded in the real experiences of professionals who struggle to speak
              up in meetings, present with confidence, and contribute clearly when the pressure is
              on. The same principles that underpin his books form the foundation of his one-to-one
              coaching at{' '}
              <a
                href="https://www.confidentyou.training"
                style={styles.inlineLink}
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
      <section style={styles.section}>
        <div style={styles.sectionInner}>
          <p style={styles.sectionLabel}>Further Reading</p>
          <h2 style={styles.h2}>
            From the <em style={styles.h2Em}>Confident You blog</em>
          </h2>
          <div style={styles.blogGrid}>
            {BLOG_POSTS.map((post) => (
              <a
                key={post.href}
                href={post.href}
                style={styles.blogCard}
                target="_blank"
                rel="noopener noreferrer"
              >
                <h3 style={styles.blogTitle}>{post.title}</h3>
                <p style={styles.blogExcerpt}>{post.excerpt}</p>
                <span style={styles.readMore}>Read on Confident You →</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ────────────────────────────────────── */}
      <section id="testimonials" style={styles.testimonialsSection}>
        <div style={styles.sectionInner}>
          <p style={styles.sectionLabel}>Reviews</p>
          <h2 style={styles.h2}>
            What professionals <em style={styles.h2Em}>say</em>
          </h2>
          <div style={styles.ratingBar}>
            <span style={styles.stars} aria-label="5 stars">★★★★★</span>
            <span style={styles.ratingText}>
              <strong>4.9 out of 5</strong> from 103 verified Google reviews
            </span>
          </div>
          {/* Elfsight widget preserved exactly */}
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
      <section id="contact" style={styles.section}>
        <div style={styles.sectionInner}>
          <div style={styles.contactGrid}>
            <div>
              <p style={styles.sectionLabel}>Get in Touch</p>
              <h2 style={styles.h2}>
                Start a <em style={styles.h2Em}>conversation</em>
              </h2>
              <p style={styles.bodyText}>
                If speaking anxiety is affecting your contributions at work and you want to
                understand what one-to-one coaching involves, the first step is a free 30-minute
                consultation.
              </p>
              <p style={styles.bodyText}>
                You can book directly through Confident You Training or get in touch by email.
              </p>
              <a
                href="https://www.confidentyou.training/public-speaking-confidence-consultation"
                style={{ ...styles.btnPrimary, marginTop: '1.5rem', display: 'inline-block' }}
              >
                Book a Free Consultation
              </a>
            </div>

            <div>
              <p style={styles.sectionLabel}>Contact</p>
              <div style={styles.contactItems}>
                <div style={styles.contactItem}>
                  <span style={styles.contactLabel}>Email</span>
                  <a href="mailto:andy@confidentyou.training" style={styles.inlineLink}>
                    andy@confidentyou.training
                  </a>
                </div>
                <div style={styles.contactItem}>
                  <span style={styles.contactLabel}>Coaching</span>
                  <a
                    href="https://www.confidentyou.training"
                    style={styles.inlineLink}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    confidentyou.training
                  </a>
                </div>
                <div style={styles.contactItem}>
                  <span style={styles.contactLabel}>Location</span>
                  <span style={styles.contactValue}>London &amp; Online Across the UK</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA BAND ────────────────────────────────────────── */}
      <section style={styles.ctaBand}>
        <div style={styles.ctaBandInner}>
          <p style={styles.ctaEyebrow}>One-to-One Coaching</p>
          <h2 style={styles.ctaH2}>Ready to speak with confidence at work?</h2>
          <p style={styles.ctaBody}>
            Book a free 30-minute consultation to discuss where speaking anxiety is affecting you
            and whether one-to-one coaching is the right fit.
          </p>
          <div style={styles.ctaButtons}>
            <a
              href="https://www.confidentyou.training/public-speaking-confidence-consultation"
              style={styles.btnWhite}
            >
              Book Your Free Consultation
            </a>
            <a
              href="https://www.confidentyou.training"
              style={styles.btnOutlineWhite}
              target="_blank"
              rel="noopener noreferrer"
            >
              Visit Confident You Training
            </a>
          </div>
        </div>
      </section>

      {/* ── FOOTER ──────────────────────────────────────────── */}
      <footer style={styles.footer}>
        <div style={styles.footerInner}>
          <div style={styles.footerLeft}>
            <span style={styles.footerName}>Andy O&apos;Sullivan</span>
            <span style={styles.footerCopy}>© 2026 Andy O&apos;Sullivan. London, UK.</span>
          </div>
          <ul style={styles.footerLinks}>
            {[
              { href: 'https://www.confidentyou.training', label: 'Confident You Training' },
              {
                href: 'https://www.confidentyou.training/public-speaking-confidence-consultation',
                label: 'Book a Consultation',
              },
              { href: 'mailto:hello@confidentyou.training', label: 'Contact' },
              {
                href: 'https://www.confidentyou.training/terms-conditions',
                label: 'Terms & Conditions',
              },
              {
                href: 'https://www.confidentyou.training/cookie-policy',
                label: 'Cookie Policy',
              },
              {
                href: 'https://www.confidentyou.training/privacy-policy',
                label: 'Privacy Policy',
              },
              { href: 'https://www.confidentyou.training/disclaimer', label: 'Disclaimer' },
            ].map((l) => (
              <li key={l.href}>
                <a href={l.href} style={styles.footerLink}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </footer>
    </>
  )
}

/* ── STYLES ─────────────────────────────────────────────────────────── */

const styles: Record<string, React.CSSProperties> = {
  /* Nav */
  nav: {
    position: 'fixed',
    top: 0,
    width: '100%',
    zIndex: 100,
    background: 'rgba(13,31,60,0.97)',
    backdropFilter: 'blur(12px)',
    borderBottom: '1px solid rgba(201,147,58,0.18)',
    height: 64,
    display: 'flex',
    alignItems: 'center',
  },
  navInner: {
    maxWidth: 1200,
    margin: '0 auto',
    padding: '0 2rem',
    width: '100%',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  navLeft: {
    display: 'flex',
    alignItems: 'center',
    gap: '1.25rem',
  },
  navName: {
    fontFamily: "'Inter', sans-serif",
    fontWeight: 300,
    fontSize: '1.05rem',
    color: '#FFFFFF',
    textDecoration: 'none',
    letterSpacing: '0.01em',
  },
  navCy: {
    fontFamily: "'Inter', sans-serif",
    fontSize: '0.72rem',
    color: '#C9933A',
    textDecoration: 'none',
    border: '1px solid rgba(201,147,58,0.5)',
    padding: '0.28rem 0.65rem',
    letterSpacing: '0.02em',
    transition: 'background 0.2s, color 0.2s',
  },
  navLinks: {
    display: 'flex',
    gap: '1.75rem',
    listStyle: 'none',
    alignItems: 'center',
  },
  navLink: {
    color: 'rgba(255,255,255,0.75)',
    textDecoration: 'none',
    fontSize: '0.82rem',
    fontFamily: "'Inter', sans-serif",
    transition: 'color 0.2s',
  },
  navCta: {
    background: '#C9933A',
    color: '#FFFFFF',
    padding: '0.5rem 1.1rem',
    fontSize: '0.78rem',
    fontFamily: "'Inter', sans-serif",
    textDecoration: 'none',
    letterSpacing: '0.05em',
    textTransform: 'uppercase',
    transition: 'background 0.2s',
  },

  /* Hero */
  hero: {
    background: 'linear-gradient(135deg, #0D1F3C 0%, #162847 60%, #0D1F3C 100%)',
    paddingTop: 64,
    minHeight: '92vh',
    display: 'flex',
    alignItems: 'center',
  },
  heroInner: {
    maxWidth: 1200,
    margin: '0 auto',
    padding: '5rem 2rem 4rem',
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '4rem',
    alignItems: 'center',
  },
  heroText: {},
  heroEyebrow: {
    fontFamily: "'Inter', sans-serif",
    fontSize: '0.72rem',
    letterSpacing: '0.2em',
    textTransform: 'uppercase',
    color: '#C9933A',
    marginBottom: '1.25rem',
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
  },
  eyebrowLine: {
    display: 'block',
    width: 28,
    height: 2,
    background: '#C9933A',
    flexShrink: 0,
  },
  h1: {
    fontFamily: "'Inter', sans-serif",
    fontSize: 'clamp(3.2rem, 5.5vw, 5.5rem)',
    fontWeight: 300,
    color: '#FFFFFF',
    lineHeight: 1.0,
    marginBottom: '1.25rem',
    letterSpacing: '-0.02em',
  },
  h1Em: {
    fontStyle: 'normal',
    color: '#C9933A',
  },
  heroRole: {
    fontFamily: "'Inter', sans-serif",
    fontSize: '0.9rem',
    color: 'rgba(255,255,255,0.7)',
    lineHeight: 1.75,
    paddingLeft: '1rem',
    borderLeft: '3px solid #C9933A',
    marginBottom: '1.5rem',
  },
  heroDesc: {
    fontFamily: "'Inter', sans-serif",
    fontSize: '1rem',
    color: 'rgba(255,255,255,0.65)',
    lineHeight: 1.8,
    marginBottom: '2rem',
    maxWidth: 520,
  },
  heroCtas: {
    display: 'flex',
    gap: '1rem',
    flexWrap: 'wrap',
    marginBottom: '1.5rem',
  },
  btnPrimary: {
    display: 'inline-block',
    background: '#C9933A',
    color: '#FFFFFF',
    padding: '0.9rem 2rem',
    textDecoration: 'none',
    fontFamily: "'Inter', sans-serif",
    fontSize: '0.8rem',
    fontWeight: 500,
    letterSpacing: '0.08em',
    textTransform: 'uppercase',
    transition: 'background 0.2s',
  },
  btnOutline: {
    display: 'inline-block',
    border: '1px solid rgba(255,255,255,0.35)',
    color: 'rgba(255,255,255,0.85)',
    padding: '0.9rem 1.75rem',
    textDecoration: 'none',
    fontFamily: "'Inter', sans-serif",
    fontSize: '0.8rem',
    letterSpacing: '0.05em',
    transition: 'border-color 0.2s, color 0.2s',
  },
  confidentLink: {
    fontFamily: "'Inter', sans-serif",
    fontSize: '0.8rem',
    color: 'rgba(255,255,255,0.45)',
    textDecoration: 'none',
    letterSpacing: '0.02em',
    transition: 'color 0.2s',
  },
  heroImageWrap: {
    display: 'flex',
    justifyContent: 'flex-end',
  },
  heroImg: {
    width: '100%',
    maxWidth: 480,
    height: 'auto',
    objectFit: 'cover',
    objectPosition: 'top center',
    display: 'block',
  },

  /* Trusted */
  trusted: {
    background: '#F7F8FA',
    borderTop: '3px solid #C9933A',
    borderBottom: '1px solid #E2E8F0',
    padding: '2.5rem 2rem',
  },
  trustedInner: {
    maxWidth: 1200,
    margin: '0 auto',
    display: 'flex',
    alignItems: 'center',
    gap: '2rem',
    flexWrap: 'wrap',
  },
  trustedLabel: {
    fontFamily: "'Inter', sans-serif",
    fontSize: '0.72rem',
    letterSpacing: '0.12em',
    textTransform: 'uppercase',
    color: '#718096',
    whiteSpace: 'nowrap',
  },
  trustedTags: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '0.6rem',
  },
  trustedTag: {
    fontFamily: "'Inter', sans-serif",
    fontSize: '0.78rem',
    fontWeight: 500,
    color: '#0D1F3C',
    padding: '0.3rem 0.85rem',
    border: '1px solid #CBD5E1',
    background: '#FFFFFF',
    letterSpacing: '0.03em',
  },

  /* Shared section */
  section: {
    background: '#FFFFFF',
    padding: '6rem 2rem',
    borderBottom: '1px solid #E2E8F0',
  },
  sectionInner: {
    maxWidth: 1200,
    margin: '0 auto',
  },
  sectionLabel: {
    fontFamily: "'Inter', sans-serif",
    fontSize: '0.68rem',
    letterSpacing: '0.2em',
    textTransform: 'uppercase',
    color: '#C9933A',
    marginBottom: '0.75rem',
    display: 'block',
  },
  h2: {
    fontFamily: "'Inter', sans-serif",
    fontSize: 'clamp(1.8rem, 3vw, 2.8rem)',
    fontWeight: 300,
    color: '#0D1F3C',
    lineHeight: 1.15,
    marginBottom: '2.5rem',
    letterSpacing: '-0.01em',
  },
  h2Em: {
    fontStyle: 'normal',
    color: '#C9933A',
  },
  h3: {
    fontFamily: "'Inter', sans-serif",
    fontSize: '1.05rem',
    fontWeight: 500,
    color: '#0D1F3C',
    marginBottom: '0.75rem',
    lineHeight: 1.3,
  },
  bodyText: {
    fontFamily: "'Inter', sans-serif",
    fontSize: '1rem',
    color: '#4A5568',
    lineHeight: 1.8,
    marginBottom: '1.25rem',
  },
  inlineLink: {
    color: '#C9933A',
    textDecoration: 'none',
    borderBottom: '1px solid rgba(201,147,58,0.4)',
  },

  /* Story */
  storyGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '5rem',
    alignItems: 'start',
  },
  pullquote: {
    borderLeft: '4px solid #C9933A',
    paddingLeft: '1.5rem',
    marginBottom: '1.75rem',
  },
  pullquoteText: {
    fontFamily: "'Inter', sans-serif",
    fontSize: '1.1rem',
    fontWeight: 300,
    color: '#0D1F3C',
    lineHeight: 1.7,
    fontStyle: 'italic',
  },
  storyNote: {
    fontFamily: "'Inter', sans-serif",
    fontSize: '0.9rem',
    color: '#718096',
    lineHeight: 1.75,
  },

  /* Problems */
  problemsSection: {
    background: '#0D1F3C',
    padding: '6rem 2rem',
    borderBottom: '1px solid rgba(255,255,255,0.08)',
  },
  problemsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '1.5rem',
  },
  problemItem: {
    padding: '1.75rem',
    border: '1px solid rgba(255,255,255,0.1)',
    borderTop: '3px solid #C9933A',
    background: 'rgba(255,255,255,0.04)',
  },
  problemText: {
    fontFamily: "'Inter', sans-serif",
    fontSize: '0.9rem',
    color: 'rgba(255,255,255,0.72)',
    lineHeight: 1.8,
  },

  /* Expertise */
  expertiseGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '2rem',
  },
  expertiseCard: {
    padding: '2.25rem 2rem',
    border: '1px solid #E2E8F0',
    borderTop: '3px solid #C9933A',
  },
  expertiseNumber: {
    fontFamily: "'Inter', sans-serif",
    fontSize: '0.68rem',
    letterSpacing: '0.2em',
    color: '#C9933A',
    fontWeight: 600,
    display: 'block',
    marginBottom: '0.75rem',
  },
  expertiseBody: {
    fontFamily: "'Inter', sans-serif",
    fontSize: '0.9rem',
    color: '#4A5568',
    lineHeight: 1.75,
  },

  /* Books */
  booksSection: {
    background: '#F7F8FA',
    padding: '6rem 2rem',
    borderBottom: '1px solid #E2E8F0',
  },
  booksText: {
    maxWidth: 720,
  },

  /* Blog */
  blogGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '2rem',
    marginTop: '0.5rem',
  },
  blogCard: {
    padding: '1.75rem',
    border: '1px solid #E2E8F0',
    borderTop: '3px solid #C9933A',
    textDecoration: 'none',
    display: 'block',
    transition: 'border-color 0.2s, box-shadow 0.2s',
  },
  blogTitle: {
    fontFamily: "'Inter', sans-serif",
    fontSize: '1rem',
    fontWeight: 500,
    color: '#0D1F3C',
    marginBottom: '0.6rem',
    lineHeight: 1.4,
  },
  blogExcerpt: {
    fontFamily: "'Inter', sans-serif",
    fontSize: '0.85rem',
    color: '#718096',
    lineHeight: 1.65,
  },
  readMore: {
    fontFamily: "'Inter', sans-serif",
    fontSize: '0.78rem',
    color: '#C9933A',
    marginTop: '1rem',
    display: 'block',
    fontWeight: 500,
  },

  /* Testimonials */
  testimonialsSection: {
    background: '#F7F8FA',
    padding: '6rem 2rem',
    borderBottom: '1px solid #E2E8F0',
  },
  ratingBar: {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
    marginBottom: '3rem',
  },
  stars: {
    color: '#C9933A',
    fontSize: '1.3rem',
    letterSpacing: '0.08em',
  },
  ratingText: {
    fontFamily: "'Inter', sans-serif",
    fontSize: '0.85rem',
    color: '#718096',
  },

  /* Contact */
  contactGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '5rem',
    alignItems: 'start',
  },
  contactItems: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
    marginTop: '1rem',
  },
  contactItem: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.2rem',
  },
  contactLabel: {
    fontFamily: "'Inter', sans-serif",
    fontSize: '0.68rem',
    letterSpacing: '0.15em',
    textTransform: 'uppercase',
    color: '#C9933A',
    fontWeight: 500,
  },
  contactValue: {
    fontFamily: "'Inter', sans-serif",
    fontSize: '0.95rem',
    color: '#4A5568',
  },

  /* CTA Band */
  ctaBand: {
    background: '#0D1F3C',
    textAlign: 'center',
    padding: '6rem 2rem',
  },
  ctaBandInner: {
    maxWidth: 680,
    margin: '0 auto',
  },
  ctaEyebrow: {
    fontFamily: "'Inter', sans-serif",
    fontSize: '0.68rem',
    letterSpacing: '0.2em',
    textTransform: 'uppercase',
    color: 'rgba(255,255,255,0.5)',
    marginBottom: '1rem',
    display: 'block',
  },
  ctaH2: {
    fontFamily: "'Inter', sans-serif",
    fontSize: 'clamp(1.6rem, 2.8vw, 2.5rem)',
    fontWeight: 300,
    color: '#FFFFFF',
    lineHeight: 1.2,
    marginBottom: '1.25rem',
    letterSpacing: '-0.01em',
  },
  ctaBody: {
    fontFamily: "'Inter', sans-serif",
    fontSize: '1rem',
    color: 'rgba(255,255,255,0.6)',
    lineHeight: 1.75,
    marginBottom: '2.5rem',
  },
  ctaButtons: {
    display: 'flex',
    gap: '1rem',
    justifyContent: 'center',
    flexWrap: 'wrap',
  },
  btnWhite: {
    display: 'inline-block',
    background: '#FFFFFF',
    color: '#0D1F3C',
    padding: '1rem 2.25rem',
    textDecoration: 'none',
    fontFamily: "'Inter', sans-serif",
    fontSize: '0.8rem',
    fontWeight: 500,
    letterSpacing: '0.08em',
    textTransform: 'uppercase',
    transition: 'background 0.2s',
  },
  btnOutlineWhite: {
    display: 'inline-block',
    border: '1px solid rgba(255,255,255,0.35)',
    color: 'rgba(255,255,255,0.85)',
    padding: '1rem 2rem',
    textDecoration: 'none',
    fontFamily: "'Inter', sans-serif",
    fontSize: '0.8rem',
    letterSpacing: '0.05em',
    transition: 'border-color 0.2s',
  },

  /* Footer */
  footer: {
    background: '#091528',
    padding: '2.5rem 2rem',
    borderTop: '1px solid rgba(255,255,255,0.07)',
  },
  footerInner: {
    maxWidth: 1200,
    margin: '0 auto',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    flexWrap: 'wrap',
    gap: '1.5rem',
  },
  footerLeft: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.4rem',
  },
  footerName: {
    fontFamily: "'Inter', sans-serif",
    fontWeight: 300,
    fontSize: '1rem',
    color: '#FFFFFF',
    letterSpacing: '0.02em',
  },
  footerCopy: {
    fontFamily: "'Inter', sans-serif",
    fontSize: '0.78rem',
    color: 'rgba(255,255,255,0.35)',
  },
  footerLinks: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '0.5rem 1.5rem',
    listStyle: 'none',
    alignItems: 'center',
  },
  footerLink: {
    fontFamily: "'Inter', sans-serif",
    fontSize: '0.78rem',
    color: 'rgba(255,255,255,0.4)',
    textDecoration: 'none',
    transition: 'color 0.2s',
  },
}
