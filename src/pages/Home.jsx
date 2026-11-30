import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  FaSearch, FaHandshake, FaRocket, FaShieldAlt,
  FaArrowRight, FaStar, FaTrophy, FaGlobe, FaUsers
} from 'react-icons/fa'
import styles from './Home.module.css'

// ── Animation helpers ─────────────────────────────────────────
const fadeUp = {
  hidden:  { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}
const stagger = { visible: { transition: { staggerChildren: 0.15 } } }

// ── Data ──────────────────────────────────────────────────────
const valuePillars = [
  {
    icon: <FaSearch size={28} />,
    title: 'Precision Talent Curation',
    desc: 'Deep market intelligence matching vetted specialists to your culture and business goals.',
  },
  {
    icon: <FaRocket size={28} />,
    title: 'Accelerated Time-to-Hire',
    desc: 'Rigorous technical screening delivers ready-to-interview shortlists fast.',
  },
  {
    icon: <FaShieldAlt size={28} />,
    title: 'Speed & Predictability',
    desc: 'Pre-vetted specialists reduce time-to-hire dramatically and eliminate surprise.',
  },
  {
    icon: <FaHandshake size={28} />,
    title: 'End-to-End Ownership',
    desc: 'Seamless sourcing, compliance, and workforce management under one roof.',
  },
]

const engagementModels = [
  {
    tag: 'Zero Risk',
    title: 'Contingency Search',
    desc: 'Rapid, zero-risk access to pre-vetted, market-ready specialists. Fees payable only upon a successful hire.',
    bullets: ['Pay only on success', 'Fast ready-to-interview shortlists', 'Pre-screened quality'],
  },
  {
    tag: 'Senior Focus',
    title: 'Retained Search',
    desc: 'Dedicated, confidential headhunting to tap passive executive talent pools and build resilient succession pipelines.',
    bullets: ['C-Suite & leadership', 'Passive talent access', 'Succession planning'],
  },
  {
    tag: 'Agile',
    title: 'Contract & Staff Augmentation',
    desc: 'On-demand project specialists across tech, digital, product, and functional domains with day-one impact.',
    bullets: ['Zero permanent overhead', 'Plug critical skill gaps', 'Instant deployment'],
  },
  {
    tag: 'Global',
    title: 'Remote Workforce & EOR',
    desc: 'Seamless cross-border hiring across India, APAC, and North America — managed under XTS payroll.',
    bullets: ['Full onboarding & compliance', 'Eliminate entity setup costs', 'Flexible tenure'],
  },
]

const talentDomains = [
  'AI / ML Engineers', 'Full-Stack Developers', 'Cloud Architects',
  'UX / UI Designers', 'QA Automation', 'Data Analysts',
  'Product Managers', 'Scrum Masters', 'C-Suite Leadership',
  'Marketing & Creative', 'Finance & Operations', 'HR & Talent'
]

const stats = [
  { icon: <FaTrophy />, value: '20+', label: 'Years APAC & India Leadership' },
  { icon: <FaGlobe />,  value: '10+', label: 'Cross-Border Markets Served' },
  { icon: <FaUsers />,  value: '500+', label: 'Leaders & Specialists Placed' },
  { icon: <FaStar />,   value: '2×',   label: 'Award-Winning HR Leadership' },
]

export default function Home() {
  return (
    <>
      {/* ════════ HERO ════════ */}
      <section className={styles.hero}>
        <div className={`container ${styles.heroInner}`}>
          <motion.div
            className={styles.heroContent}
            initial="hidden"
            animate="visible"
            variants={stagger}
          >
            <motion.span variants={fadeUp} className={styles.heroBadge}>
              India &nbsp;•&nbsp; APAC &nbsp;•&nbsp; North America
            </motion.span>
            <motion.h1 variants={fadeUp} className={styles.heroHeading}>
              Precision Hiring for <span className={styles.accent}>High-Growth</span> Organizations
            </motion.h1>
            <motion.p variants={fadeUp} className={styles.heroSub}>
              We bridge the gap between ambitious organizations and exceptional talent.
              Deep regional market intelligence meets rigorous behavioral assessments
              to build teams that deliver measurable business impact.
            </motion.p>
            <motion.div variants={fadeUp} className={styles.heroCtas}>
              <Link to="/hire"       className="btn btn-primary">
                Hire Talent <FaArrowRight size={14} />
              </Link>
              <Link to="/candidates" className="btn btn-outline-white">
                Find Opportunities
              </Link>
            </motion.div>
            <motion.div variants={fadeUp} className={styles.heroTrust}>
              <span>Trusted by global leaders in</span>
              <span className={styles.trustTags}>
                Technology · Finance · Creative · Healthcare
              </span>
            </motion.div>
          </motion.div>

          {/* Hero visual */}
          <motion.div
            className={styles.heroVisual}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <img
              src="/assets/logos/xts-logo-icon.png"
              alt="XTS"
              className={styles.heroLogo}
            />
            <div className={styles.heroBubble1}>Leadership Search</div>
            <div className={styles.heroBubble2}>Contract & EOR</div>
            <div className={styles.heroBubble3}>Tech & AI Talent</div>
          </motion.div>
        </div>

        {/* Wave divider */}
        <div className={styles.heroWave}>
          <svg viewBox="0 0 1440 80" xmlns="http://www.w3.org/2000/svg">
            <path fill="#ffffff" d="M0,40 C360,80 1080,0 1440,40 L1440,80 L0,80 Z"/>
          </svg>
        </div>
      </section>

      {/* ════════ STATS ════════ */}
      <section className="section">
        <div className="container">
          <div className={styles.statsGrid}>
            {stats.map((s, i) => (
              <motion.div
                key={i}
                className={styles.statCard}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <span className={styles.statIcon}>{s.icon}</span>
                <span className={styles.statValue}>{s.value}</span>
                <span className={styles.statLabel}>{s.label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════ WHO WE ARE ════════ */}
      <section className="section section--alt">
        <div className="container">
          <motion.div
            className="section-heading"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            <div className="accent-line" />
            <h2>On-Demand Talent. Exceptional Delivery.</h2>
            <p>
              At Xclusive Talent Solutions, we combine deep regional market
              intelligence with rigorous behavioral and competency assessments
              to build teams that deliver immediate, measurable business impact.
            </p>
          </motion.div>

          <motion.div
            className="grid-4"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
          >
            {valuePillars.map((p, i) => (
              <motion.div key={i} className={`card ${styles.pillarCard}`} variants={fadeUp}>
                <span className={styles.pillarIcon}>{p.icon}</span>
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ════════ ENGAGEMENT MODELS ════════ */}
      <section className="section">
        <div className="container">
          <motion.div
            className="section-heading"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            <div className="accent-line" />
            <h2>Our Recruitment &amp; Workforce Services</h2>
            <p>
              Flexible engagement models that adapt to your exact workforce
              strategy — from leadership headhunting to cross-border EOR.
            </p>
          </motion.div>

          <motion.div
            className="grid-2"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
          >
            {engagementModels.map((m, i) => (
              <motion.div key={i} className={`card ${styles.modelCard}`} variants={fadeUp}>
                <span className={styles.modelTag}>{m.tag}</span>
                <h3>{m.title}</h3>
                <p>{m.desc}</p>
                <ul>
                  {m.bullets.map((b, j) => (
                    <li key={j}><span className={styles.bullet}>✓</span> {b}</li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </motion.div>

          <div className={styles.modelsCta}>
            <Link to="/services" className="btn btn-outline">
              View All Services <FaArrowRight size={13} />
            </Link>
          </div>
        </div>
      </section>

      {/* ════════ TALENT POOL ════════ */}
      <section className="section section--alt">
        <div className="container">
          <motion.div
            className="section-heading"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            <div className="accent-line" />
            <h2>Specialized Talent Pool</h2>
            <p>From niche technical experts to transformational executives — we deliver across every domain.</p>
          </motion.div>

          <motion.div
            className={styles.domainGrid}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
          >
            {talentDomains.map((d, i) => (
              <motion.span key={i} className={styles.domainTag} variants={fadeUp}>
                {d}
              </motion.span>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ════════ LEADERSHIP ════════ */}
      <section className="section">
        <div className="container">
          <motion.div
            className="section-heading"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            <div className="accent-line" />
            <h2>Founder &amp; Leadership Pedigree</h2>
          </motion.div>

          <motion.div
            className={styles.leaderCard}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            <div className={styles.leaderAvatar}>
              <span>RA</span>
            </div>
            <div className={styles.leaderContent}>
              <div className={styles.leaderMeta}>
                <span className={styles.leaderBadge}>
                  <FaTrophy size={12} /> World HRD Congress Most Iconic HR Leader 2024
                </span>
                <span className={styles.leaderBadge}>
                  <FaStar size={12} /> HR Director of the Year 2021
                </span>
              </div>
              <h3>Ramani Amar</h3>
              <p className={styles.leaderTitle}>Strategic Talent Leader — APAC & India</p>
              <p>
                An award-winning Talent Acquisition leader with <strong>20+ years of experience</strong> at
                global powerhouses including <em>Star Alliance, WPP, and McCann</em>. With a track record
                spanning 10+ cross-border markets and C-Suite to niche tech & creative search, Ramani
                brings executive-level insight and behavioral precision to every mandate.
              </p>
              <div className={styles.leaderStats}>
                <div><strong>20+ Yrs</strong><span>APAC & India leadership</span></div>
                <div><strong>10+ Markets</strong><span>Cross-border hiring</span></div>
                <div><strong>C-Suite</strong><span>To niche tech & creative</span></div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ════════ TESTIMONIALS PLACEHOLDER ════════ */}
      <section className="section section--alt">
        <div className="container">
          <motion.div
            className="section-heading"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            <div className="accent-line" />
            <h2>Client Testimonials</h2>
            <p>Hear from the leaders we've partnered with.</p>
          </motion.div>
          <motion.div
            className={styles.testimonialPlaceholder}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <p>✦ Testimonials will be displayed here once client content is received. ✦</p>
            <p className="text-muted" style={{ fontSize: '0.875rem', marginTop: '0.5rem' }}>
              Hiring Partner logos will also appear in this section.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ════════ CTA BANNER ════════ */}
      <section className={styles.ctaBanner}>
        <div className="container">
          <motion.div
            className={styles.ctaInner}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            <h2>Ready to Scale Your Team?</h2>
            <p>
              Partner with Xclusive Talent Solutions for agile, tailored hiring across
              leadership, tech, creative, and remote workforce solutions.
            </p>
            <div className={styles.ctaBtns}>
              <Link to="/hire"       className="btn btn-primary">Hire Talent Now</Link>
              <Link to="/candidates" className="btn btn-outline-white">I'm Looking for Work</Link>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  )
}
