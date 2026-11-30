import { useState, useEffect } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { FaBars, FaTimes, FaArrowRight, FaBolt } from 'react-icons/fa'
import { CANDIDATE_FORM_URL } from '../config/links'
import styles from './Navbar.module.css'

const navLinks = [
  { label: 'Home',       to: '/' },
  { label: 'Services',   to: '/services' },
  { label: 'Open Roles', to: '/jobs' },
  { label: 'Candidates', href: CANDIDATE_FORM_URL },
  { label: 'Contact',    to: '/contact' },
]

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`}>
      <div className={`container ${styles.inner}`}>
        {/* Brand Logo inside crisp white pill so original Azure + Green brand mark pops */}
        <Link to="/" className={styles.logo} onClick={() => setIsOpen(false)}>
          <img
            src="/assets/logos/xts-logo-full.png"
            alt="Xclusive Talent Solutions"
            height={44}
          />
        </Link>

        {/* Desktop Nav */}
        <nav className={styles.desktopNav} aria-label="Main navigation">
          {navLinks.map(l => (
            l.href ? (
              <a
                key={l.label}
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.navLink}
              >
                {l.label}
                <span className={styles.activeDot} aria-hidden="true" />
              </a>
            ) : (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === '/'}
                className={({ isActive }) =>
                  `${styles.navLink} ${isActive ? styles.active : ''}`
                }
              >
                {l.label}
                <span className={styles.activeDot} aria-hidden="true" />
              </NavLink>
            )
          ))}
        </nav>

        {/* Desktop CTAs matching high-contrast header pattern */}
        <div className={styles.ctaGroup}>
          <Link to="/tech-surge" className={styles.surgeBtn}>
            <FaBolt size={13} />
            <span>Tech &amp; AI Surge</span>
          </Link>
          <Link to="/hire" className={styles.hireBtn}>
            <span>Hire Talent</span>
            <FaArrowRight size={13} />
          </Link>
        </div>

        {/* Mobile Menu Trigger */}
        <button
          className={styles.hamburger}
          onClick={() => setIsOpen(o => !o)}
          aria-label="Toggle navigation menu"
          aria-expanded={isOpen}
        >
          {isOpen ? <FaTimes size={22} /> : <FaBars size={22} />}
        </button>
      </div>

      {/* Animated Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className={styles.mobileMenu}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
          >
            {navLinks.map(l => (
              l.href ? (
                <a
                  key={l.label}
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.mobileLink}
                  onClick={() => setIsOpen(false)}
                >
                  {l.label}
                </a>
              ) : (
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
              )
            ))}
            <div className={styles.mobileCtas}>
              <Link to="/tech-surge" className="btn btn-outline-white" onClick={() => setIsOpen(false)}>
                <FaBolt size={13} /> Tech &amp; AI Surge
              </Link>
              <Link to="/hire" className="btn btn-primary" onClick={() => setIsOpen(false)}>
                Hire Talent <FaArrowRight size={13} />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
