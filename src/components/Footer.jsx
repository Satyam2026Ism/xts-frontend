import { Link } from 'react-router-dom'
import {
  FaPhone, FaEnvelope, FaWhatsapp,
  FaLinkedin, FaMapMarkerAlt
} from 'react-icons/fa'
import styles from './Footer.module.css'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.grid}`}>

        {/* Brand column */}
        <div className={styles.brand}>
          <img
            src="/assets/logos/xts-logo-full.png"
            alt="Xclusive Talent Solutions"
            height={56}
            className={styles.logo}
          />
          <p className={styles.tagline}>
            Precision recruitment and agile workforce solutions across
            India, APAC, and North America.
          </p>
          <div className={styles.socials}>
            <a
              href="https://wa.me/918105974986"
              target="_blank"
              rel="noreferrer"
              aria-label="WhatsApp"
              className={styles.socialIcon}
            >
              <FaWhatsapp size={20} />
            </a>
            {/* LinkedIn — add href when available */}
            <a href="#" aria-label="LinkedIn" className={styles.socialIcon}>
              <FaLinkedin size={20} />
            </a>
          </div>
        </div>

        {/* Quick links */}
        <div className={styles.links}>
          <h4>Quick Links</h4>
          <Link to="/">Home</Link>
          <Link to="/services">Services</Link>
          <Link to="/jobs">Job Openings</Link>
          <Link to="/contact">Contact</Link>
        </div>

        {/* For employers */}
        <div className={styles.links}>
          <h4>For Employers</h4>
          <Link to="/hire">Hire Talent</Link>
          <Link to="/hire#engagement-models">Engagement Models</Link>
          <Link to="/hire#industries">Industries</Link>
          <Link to="/tech-surge">Tech &amp; AI Surge</Link>
        </div>

        {/* For candidates */}
        <div className={styles.links}>
          <h4>For Candidates</h4>
          <Link to="/candidates">Submit Profile</Link>
          <Link to="/jobs">Browse Openings</Link>
        </div>

        {/* Contact info */}
        <div className={styles.contact}>
          <h4>Get in Touch</h4>
          <a href="tel:+918105974986" className={styles.contactItem}>
            <FaPhone size={14} /> +91 81059 74986
          </a>
          <a href="mailto:contact@xclusivetalentsolutions.com" className={styles.contactItem}>
            <FaEnvelope size={14} /> contact@xclusivetalentsolutions.com
          </a>
          <span className={styles.contactItem}>
            <FaMapMarkerAlt size={14} /> India &nbsp;|&nbsp; APAC &nbsp;|&nbsp; North America
          </span>
        </div>
      </div>

      {/* Bottom bar */}
      <div className={styles.bottom}>
        <div className="container">
          <p>© {year} Xclusive Talent Solutions LLP. All rights reserved.</p>
          <p className={styles.bottomRight}>
            Designed &amp; built for&nbsp;
            <span className={styles.highlight}>XTS</span>
          </p>
        </div>
      </div>
    </footer>
  )
}
