import { useState, useEffect } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, Phone, ChevronDown } from 'lucide-react'
import { Container } from './Container'
import { NavButton } from '../common/Button'
import { TrackIcon } from '../icons/TrackIcon'
import { CLINIC } from '../../data/clinic'
import { TRACKS, getServicesByTrack } from '../../data/services'
import { MobileDrawer } from './MobileDrawer'
import './header.css'

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [megaOpen, setMegaOpen] = useState(false)

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 40)
    }
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <header className={`site-header${scrolled ? ' site-header-scrolled' : ''}`}>
        <Container className="site-header-inner">
          <Link to="/" className="brand" aria-label="Crown Dental & Aesthetic Studio, home">
            <img src="/logo.png" alt="Crown Dental & Aesthetic Studio" className="brand-mark" width={520} height={190} />
          </Link>

          <nav className="desktop-nav" aria-label="Primary">
            <div
              className="nav-item-mega"
              onMouseEnter={() => setMegaOpen(true)}
              onMouseLeave={() => setMegaOpen(false)}
            >
              <button
                className="nav-link"
                aria-expanded={megaOpen}
                onClick={() => setMegaOpen((v) => !v)}
              >
                Services <ChevronDown size={16} aria-hidden="true" />
              </button>
              {megaOpen && (
                <div className="mega-menu">
                  {TRACKS.map((track) => (
                    <div key={track.id} className="mega-col" data-track={track.id}>
                      <div className="mega-col-heading">
                        <TrackIcon track={track.id} size={20} className="mega-col-icon" />
                        {track.label}
                      </div>
                      <ul>
                        {getServicesByTrack(track.id).slice(0, 6).map((s) => (
                          <li key={s.id}>
                            <Link to={`/services/${s.category}/${s.slug}`} onClick={() => setMegaOpen(false)}>
                              {s.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                      <Link to={`/services/${track.id}`} className="mega-view-all" onClick={() => setMegaOpen(false)}>
                        View all &rarr;
                      </Link>
                    </div>
                  ))}
                  <div className="mega-col mega-promo">
                    <p>New patient?</p>
                    <p className="mega-promo-fee">Consultation ₹{CLINIC.consultationFee}</p>
                    <NavButton to="/book-appointment" size="sm">Pick a Time</NavButton>
                  </div>
                </div>
              )}
            </div>
            <NavLink to="/about" className="nav-link">About</NavLink>
            <NavLink to="/smile-gallery" className="nav-link">Smile Gallery</NavLink>
            <NavLink to="/pricing" className="nav-link">Pricing</NavLink>
            <NavLink to="/blog" className="nav-link">Blog</NavLink>
            <NavLink to="/contact" className="nav-link">Contact</NavLink>
          </nav>

          <div className="header-actions">
            <a href={CLINIC.phoneHref} className="header-phone">
              <Phone size={16} aria-hidden="true" /> {CLINIC.phone}
            </a>
            <NavButton to="/book-appointment" size="sm" className="header-book-btn">
              Pick a Time
            </NavButton>
            <button className="header-menu-btn" aria-label="Open menu" onClick={() => setDrawerOpen(true)}>
              <Menu size={24} aria-hidden="true" />
            </button>
          </div>
        </Container>
      </header>
      <MobileDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />
    </>
  )
}
