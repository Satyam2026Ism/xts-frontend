import { useState, useEffect } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { FaBars, FaTimes, FaWhatsapp } from 'react-icons/fa'
import styles from './Navbar.module.css'

const navLinks = [
  { label: 'Home',     to: '/' },
  { label: 'Services', to: '/services' },
  { label: 'Jobs',     to: '/jobs' },
  { label: 'Contact',  to: '/contact' },
]

export default function Navbar() {
  const [isOpen,     setIsOpen]     = useState(false)
  const [scrolled,   setScrolled]   = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`}>
      <div className={`container ${styles.inner}`}>
        {/* Logo */}
        <Link to="/" className={styles.logo} onClick={() => setIsOpen(false)}>
          <img
            src="/assets/logos/xts-logo-full.png"
            alt="Xclusive Talent Solutions"
            height={52}
          />
        </Link>

        {/* Desktop nav */}
        <nav className={styles.desktopNav}>
          {navLinks.map(l => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === '/'}
              className={({ isActive }) =>
                `${styles.navLink} ${isActive ? styles.active : ''}`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        {/* Desktop CTAs */}
        <div className={styles.ctaGroup}>
          <a
            href="https://wa.me/918105974986"
            target="_blank"
            rel="noreferrer"
            className={styles.waBtn}
            aria-label="WhatsApp"
          >
            <FaWhatsapp size={18} />
            <span>WhatsApp</span>
          </a>
          <Link to="/hire" className="btn btn-primary">
            Hire Talent
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button
          className={styles.hamburger}
          onClick={() => setIsOpen(o => !o)}
          aria-label="Toggle menu"
        >
          {isOpen ? <FaTimes size={22} /> : <FaBars size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className={styles.mobileMenu}>
          {navLinks.map(l => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === '/'}
              className={({ isActive }) =>
                `${styles.mobileLink} ${isActive ? styles.active : ''}`
              }
              onClick={() => setIsOpen(false)}
            >
              {l.label}
            </NavLink>
          ))}
          <div className={styles.mobileCtas}>
            <Link to="/hire"       className="btn btn-primary"       onClick={() => setIsOpen(false)}>Hire Talent</Link>
            <Link to="/candidates" className="btn btn-outline"       onClick={() => setIsOpen(false)}>Find Jobs</Link>
          </div>
        </div>
      )}
    </header>
  )
}
