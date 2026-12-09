import { Link } from 'react-router-dom'
import {
  FaPhone, FaEnvelope, FaWhatsapp,
  FaGlobe, FaArrowRight, FaBolt, FaLinkedinIn, FaInstagram
} from 'react-icons/fa'
import BrandLogo from './BrandLogo'
import { LINKEDIN_URL, INSTAGRAM_URL } from '../config/links'
import styles from './Footer.module.css'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className={styles.footer}>
      {/* Top Diagonal-Striped Quick-Contact Banner (Reference Screenshot 6) */}
      <div className={styles.topStrip}>
        <div className={`container ${styles.stripInner}`}>
          <a href="tel:+918105974986" className={styles.stripItem}>
            <FaPhone size={14} />
            <span>Call Us: <strong>+91 81059 74986</strong></span>
          </a>
          <a href="mailto:contact@xclusivetalentsolutions.com" className={styles.stripItem}>
            <FaEnvelope size={14} />
            <span><strong>contact@xclusivetalentsolutions.com</strong></span>
          </a>
          <span className={styles.stripItem}>
            <FaGlobe size={14} />
            <span><strong>PAN-India Recruitment &amp; Talent Advisory</strong></span>
          </span>
        </div>
      </div>

      {/* Main 4-Column Dark Footer */}
      <div className={`container ${styles.grid}`}>
        {/* Brand column */}
        <div className={styles.brand}>
          <Link to="/" className={styles.logoPill} aria-label="Xclusive Talent Solutions Home">
            <BrandLogo size="footer" />
          </Link>
          <span className={styles.brandEyebrow}>PRECISION TALENT ADVISORY</span>
          <p className={styles.tagline}>
            At <strong>Xclusive Talent Solutions</strong>, we pair scaling businesses across India
            with high-signal leaders and specialists, curated from the communities and ecosystems
            where real talent thrives.
          </p>
          <div className={styles.contactStack}>
            <a href="mailto:contact@xclusivetalentsolutions.com" className={styles.contactItem}>
              <FaEnvelope size={14} /> contact@xclusivetalentsolutions.com
            </a>
            <a href="tel:+918105974986" className={styles.contactItem}>
              <FaPhone size={14} /> +91 81059 74986
            </a>
          </div>
        </div>

        {/* Platform links */}
        <div className={styles.links}>
          <h4>Platform</h4>
          <Link to="/">Home</Link>
          <Link to="/services">Services Overview</Link>
          <Link to="/services#engagement-models">Engagement Models</Link>
          <Link to="/services#industries">Industries Served</Link>
          <Link to="/#leadership">Leadership Pedigree</Link>
        </div>

        {/* Explore links */}
        <div className={styles.links}>
          <h4>Explore</h4>
          <Link to="/jobs">Active Job Openings</Link>
          <Link to="/hire">Employers Portal</Link>
          <Link to="/candidates">Candidate Registration</Link>
          <Link to="/tech-surge">Tech &amp; AI Surge</Link>
          <Link to="/contact">Contact Us</Link>
        </div>

        {/* Quick Actions column */}
        <div className={styles.actionsCol}>
          <h4>Quick Actions</h4>
          <div className={styles.actionBtns}>
            <Link to="/hire" className={styles.actionPrimary}>
              <span>Hire Talent</span>
              <FaArrowRight size={13} />
            </Link>
            <Link to="/candidates" className={styles.actionSecondary}>
              Submit Your CV / Profile
            </Link>
            <Link to="/tech-surge" className={styles.actionSecondary}>
              <FaBolt size={12} /> Tech &amp; AI Surge
            </Link>
          </div>
          <div className={styles.socials}>
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className={styles.socialBtn}
            >
              <FaLinkedinIn size={16} />
            </a>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className={styles.socialBtn}
            >
              <FaInstagram size={17} />
            </a>
            <a
              href="https://wa.me/918105974986"
              target="_blank"
              rel="noreferrer"
              aria-label="WhatsApp"
              className={styles.socialBtn}
            >
              <FaWhatsapp size={17} />
            </a>
            <a
              href="mailto:contact@xclusivetalentsolutions.com"
              aria-label="Email"
              className={styles.socialBtn}
            >
              <FaEnvelope size={16} />
            </a>
            <a
              href="tel:+918105974986"
              aria-label="Call Xclusive Talent Solutions"
              className={styles.socialBtn}
            >
              <FaPhone size={15} />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className={styles.bottom}>
        <div className={`container ${styles.bottomInner}`}>
          <p>© {year} Xclusive Talent Solutions LLP. All rights reserved.</p>
          <div className={styles.bottomLinks}>
            <Link to="/services">Services</Link>
            <Link to="/jobs">Open Roles</Link>
            <Link to="/contact">Contact</Link>
            <Link to="/privacy-policy">Privacy Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
