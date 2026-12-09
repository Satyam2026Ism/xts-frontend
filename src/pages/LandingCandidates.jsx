import { motion } from 'framer-motion'
import { Link, useSearchParams } from 'react-router-dom'
import {
  FaArrowRight, FaCheckCircle, FaExternalLinkAlt,
  FaGlobe, FaBriefcase, FaUserTie, FaWhatsapp
} from 'react-icons/fa'
import { CANDIDATE_FORM_URL } from '../config/links'
import { trackMetaLead } from '../utils/metaPixel'
import SeoHead from '../components/SeoHead'
import styles from './LandingCandidates.module.css'

const fadeUp = {
  hidden:  { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
}
const stagger = { visible: { transition: { staggerChildren: 0.1 } } }

const highlightCards = [
  {
    title: 'Impact Global Teams',
    image: '/assets/images/service-eor.jpg',
  },
  {
    title: 'Collaborative Excellence',
    image: '/assets/images/service-contingency.jpg',
  },
  {
    title: 'Career & Leadership Growth',
    image: '/assets/images/service-retained.jpg',
  },
]

const benefits = [
  { icon: <FaGlobe />,       title: 'PAN-India Opportunities', desc: 'Access roles across leading Indian cities and tech hubs in remote, hybrid, and on-site setups.' },
  { icon: <FaBriefcase />,   title: 'Leadership Mandates',  desc: 'Discreet access to senior and executive roles not advertised publicly.' },
  { icon: <FaCheckCircle />, title: 'Precision Matching',   desc: 'Behavioral and competency assessment for the right long-term role fit.' },
  { icon: <FaUserTie />,     title: 'Direct Exposure',      desc: 'Pre-vetted profiles are presented directly to CEOs and hiring leaders fast.' },
]

export default function LandingCandidates() {
  const [searchParams] = useSearchParams()
  const selectedRole = searchParams.get('role') || ''

  return (
    <>
      <SeoHead
        title="For Candidates: Join the XTS Talent Network"
        description="Connect with high-growth leaders and scaling teams across India for discreet leadership, tech, AI, product, and remote roles."
        path="/candidates"
      />
      {/* ════════ HERO BANNER ════════ */}
      <section className={styles.hero}>
        <div className="container">
          <motion.div className={styles.heroInner} initial="hidden" animate="visible" variants={stagger}>
            <motion.div className={styles.heroContent} variants={fadeUp}>
              <span className={styles.badge}>For Job Seekers &amp; Candidates</span>
              <h1>
                Build What&rsquo;s Next. Connect With{' '}
                <em>High-Growth Leaders &amp; Scaling Teams.</em>
              </h1>
              <p>
                Access discreet leadership mandates, niche tech, product, and creative roles,
                and flexible contract or remote opportunities across India.
              </p>

              {selectedRole && (
                <div className={styles.roleSelectedPill}>
                  Selected Opportunity: <strong>{selectedRole}</strong>
                </div>
              )}

              <ul className={styles.heroChecks}>
                {[
                  'Discreet leadership & executive mandates',
                  'Tech, AI, product, UX/UI & creative roles',
                  'On-Site, Hybrid, Remote & Contract opportunities',
                  'PAN-India remote, hybrid & on-site roles',
                ].map((pt, i) => (
                  <li key={i}><FaCheckCircle className={styles.checkIcon} /> {pt}</li>
                ))}
              </ul>

              <div className={styles.heroActions}>
                <a
                  href={CANDIDATE_FORM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackMetaLead('Candidate Google Form Hero')}
                  className="btn btn-primary"
                >
                  Fill The Form <FaExternalLinkAlt size={12} />
                </a>
                <Link to="/jobs" className="btn btn-outline-white">
                  Browse Open Roles
                </Link>
              </div>
            </motion.div>

            {/* Right Editorial Application Card */}
            <motion.div
              className={styles.applyCard}
              variants={{ hidden: { opacity: 0, x: 24 }, visible: { opacity: 1, x: 0, transition: { duration: 0.6 } } }}
            >
              <div className={styles.applyCardMedia}>
                <img src="/assets/images/hero-leadership.jpg" alt="Join XTS Talent Network" />
                <span className={styles.applyMediaTag}>2-Minute Registration</span>
              </div>
              <div className={styles.applyCardBody}>
                <h2>Ready to Submit Your Profile?</h2>
                <p>
                  Share your experience, preferred work arrangement (On-Site, Hybrid, Remote),
                  LinkedIn/Portfolio URL, and CV via our official candidate intake form.
                </p>
                <div className={styles.prefPills}>
                  <span>Full-Time</span>
                  <span>Contract / Consulting</span>
                  <span>Leadership / Advisory</span>
                </div>
                <a
                  href={CANDIDATE_FORM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackMetaLead('Candidate Google Form Card')}
                  className={`btn btn-primary ${styles.cardBtn}`}
                >
                  Fill The Form <FaArrowRight size={13} />
                </a>
                <span className={styles.cardNote}>
                  Opens our Google Form in a new tab. Kept strictly confidential.
                </span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ════════ CULTURE & BENEFITS (my1hour.com Reference Layout) ════════ */}
      <section className="section">
        <div className="container">
          <motion.div
            className="section-heading"
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
          >
            <span className="eyebrow">Our Network &amp; Benefits</span>
            <h2>Why Join the <em>XTS Talent Network</em></h2>
            <p>
              At Xclusive Talent Solutions, we connect ambitious specialists and executives with
              high-growth organizations across India, giving you direct
              visibility to opportunities that match your ambition.
            </p>
          </motion.div>

          <motion.div
            className={styles.cultureGrid}
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}
          >
            {highlightCards.map((card, i) => (
              <motion.a
                key={i}
                href={CANDIDATE_FORM_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackMetaLead(`Candidate Highlight - ${card.title}`)}
                className={styles.cultureCard}
                variants={fadeUp}
              >
                <img src={card.image} alt={card.title} loading="lazy" />
                <div className={styles.cultureBanner}>
                  <span>{card.title}</span>
                </div>
              </motion.a>
            ))}
          </motion.div>

          <div className={styles.centerCta}>
            <a
              href={CANDIDATE_FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackMetaLead('Candidate Google Form Section')}
              className="btn btn-primary"
            >
              Fill The Form <FaArrowRight size={13} />
            </a>
          </div>
        </div>
      </section>

      {/* ════════ 4 CANDIDATE PILLARS ════════ */}
      <section className="section section--alt">
        <div className="container">
          <motion.div
            className="section-heading"
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
          >
            <span className="eyebrow">Candidate Experience</span>
            <h2>Built Around Your <em>Next Career Move</em></h2>
            <p>Your career partner for leadership, tech, and creative roles across India.</p>
          </motion.div>
          <motion.div
            className="grid-4"
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}
          >
            {benefits.map((b, i) => (
              <motion.div key={i} className={`card ${styles.benefitCard}`} variants={fadeUp}>
                <span className={styles.benefitIcon}>{b.icon}</span>
                <h3>{b.title}</h3>
                <p>{b.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ════════ FINAL CTA ════════ */}
      <section className={styles.ctaSection}>
        <div className="container">
          <motion.div
            className={styles.ctaInner}
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
          >
            <h2>Ready to Take the Next Step?</h2>
            <p>
              Fill out the candidate registration form or explore our current open mandates.
            </p>
            <div className={styles.ctaBtns}>
              <a
                href={CANDIDATE_FORM_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackMetaLead('Candidate Google Form Footer CTA')}
                className="btn btn-primary"
              >
                Fill The Form <FaExternalLinkAlt size={12} />
              </a>
              <Link to="/jobs" className="btn btn-outline-white">
                Browse Open Roles <FaArrowRight size={12} />
              </Link>
              <a
                href="https://wa.me/918105974986"
                target="_blank"
                rel="noreferrer"
                className="btn btn-outline-white"
              >
                <FaWhatsapp size={15} /> WhatsApp
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  )
}
