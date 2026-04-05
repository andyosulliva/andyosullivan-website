'use client'

import { useState } from 'react'

const NAV_LINKS = [
  { href: '#story', label: 'My Story' },
  { href: '#expertise', label: 'Expertise' },
  { href: '#testimonials', label: 'Reviews' },
  { href: '#contact', label: 'Contact' },
]

export default function NavBar() {
  const [open, setOpen] = useState(false)

  const close = () => setOpen(false)

  return (
    <nav className="nav">
      <div className="nav-inner">
        <div className="nav-left">
          <a href="/" className="nav-name" onClick={close}>Andy O&apos;Sullivan</a>
          <a
            href="https://www.confidentyou.training"
            className="nav-cy"
            target="_blank"
            rel="noopener noreferrer"
          >
            Confident You Training
          </a>
        </div>

        {/* Desktop links */}
        <ul className="nav-links-desktop">
          {NAV_LINKS.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="nav-link">{l.label}</a>
            </li>
          ))}
          <li>
            <a
              href="https://www.confidentyou.training/public-speaking-confidence-consultation"
              className="nav-cta"
            >
              Book a Call
            </a>
          </li>
        </ul>

        {/* Hamburger button */}
        <button
          className={`hamburger${open ? ' is-open' : ''}`}
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div className="mobile-drawer">
          <ul className="mobile-nav-links">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="mobile-nav-link" onClick={close}>{l.label}</a>
              </li>
            ))}
            <li>
              <a
                href="https://www.confidentyou.training/public-speaking-confidence-consultation"
                className="mobile-nav-cta"
                onClick={close}
              >
                Book a Free Consultation
              </a>
            </li>
          </ul>
        </div>
      )}
    </nav>
  )
}
