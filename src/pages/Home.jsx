import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import axios from 'axios'
import {
  FaArrowRight, FaStar, FaTrophy, FaCheckCircle,
  FaWhatsapp, FaEnvelope, FaPhone, FaBolt,
  FaMapMarkerAlt, FaClock, FaBriefcase, FaMedal, FaUsers, FaQuoteLeft,
  FaLinkedinIn, FaInstagram
} from 'react-icons/fa'
import SeoHead from '../components/SeoHead'
import FaqAccordion, { XTS_FAQS } from '../components/FaqAccordion'
import { LINKEDIN_URL, INSTAGRAM_URL } from '../config/links'
import styles from './Home.module.css'

const fadeUp = {
  hidden:  { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
}
const stagger = { visible: { transition: { staggerChildren: 0.1 } } }

const heroPillars = [
  { tag: 'XCLUSIVE SEARCH',   label: 'Vetted, Screened Talent' },
  { tag: '48-HR TURNAROUND',  label: 'Best-Fit Resumes' },
  { tag: 'LEADERSHIP SEARCH', label: 'Discreet Retainers' },
  { tag: 'INDIA WORKFORCE',   label: 'Contract, FTE & EOR' },
]

const engagementModels = [
  {
    code: 'M1',
    step: 'CONTINGENCY',
    eyebrow: 'ZERO-RISK PLACEMENT',
    title: 'Direct Contingency Search',
    headerColor: 'azure',
    fee: 'Pay only on hire',
    speed: '3–7 business days',
    idealFor: 'Mid-to-Senior Tech, Product & Functional Roles',
    compliance: 'Client Payroll',
    desc: 'Rapid, zero-risk access to pre-vetted, market-ready specialists, delivering interview-ready shortlists fast with fees payable only on hire.',
    bullets: [
      'Pay only upon successful hire',
      'Fast ready-to-interview shortlists',
      'Technical & behavioral pre-screening',
      'Ideal for tech, product & functional roles',
    ],
  },
  {
    code: 'M2',
    step: 'RETAINED',
    eyebrow: 'EXECUTIVE HEADHUNTING',
    title: 'Leadership & Retained Search',
    headerColor: 'olive',
    fee: 'Dedicated Executive Mandate',
    speed: '2–3 weeks curated slate',
    idealFor: 'C-Suite, VP, Head of Engineering / Product',
    compliance: 'Discreet & Confidential',
    desc: 'Dedicated, confidential headhunting to tap passive executive talent pools and build resilient succession pipelines for C-Suite & senior roles.',
    bullets: [
      'Confidential C-Suite & VP search',
      'Passive leadership market mapping',
      'Deep competency & culture casting',
      'Long-term succession pipelines',
    ],
  },
  {
    code: 'M3',
    step: 'CONTRACT',
    eyebrow: 'AGILE SCALING',
    title: 'Contract & Staff Augmentation',
    headerColor: 'teal',
    fee: 'Flexible Monthly / Hourly',
    speed: '48-hour tech shortlists',
    idealFor: 'AI/ML, Full-Stack, QA Automation & UX/UI Pods',
    compliance: 'Zero Permanent Overhead',
    desc: 'Deploy on-demand project specialists across AI, engineering, design, and agile delivery to plug critical skill gaps with day-one impact.',
    bullets: [
      'Plug critical skill gaps immediately',
      'Zero permanent headcount overhead',
      'Tech, QA, UX/UI & delivery specialists',
      'Flexible short-to-long engagements',
    ],
  },
  {
    code: 'M4',
    step: 'REMOTE',
    eyebrow: 'REMOTE & FLEXIBLE WORKFORCE',
    title: 'Remote & EOR Solutions',
    headerColor: 'deep',
    fee: 'Managed Under XTS Payroll',
    speed: 'Fast Onboarding (No Local Entity)',
    idealFor: 'Remote & Multi-City Indian Teams',
    compliance: 'India Statutory Compliance',
    desc: 'Build distributed teams across India with seamless onboarding, statutory compliance, and payroll management handled under XTS.',
    bullets: [
      'XTS payroll & statutory compliance in India',
      'No local entity setup required',
      'Built for remote & multi-city Indian teams',
      'Smooth onboarding & ongoing employee support',
    ],
  },
]

const marqueeItems = [
  'PAN-India Talent Advisory',
  'Executive Retained Search',
  'AI / ML & Data Engineering',
  '48-Hour Tech Shortlists',
  'Full-Stack & Cloud Architects',
  'Employer of Record (EOR)',
  'UX / UI & Product Design',
  'Zero-Risk Contingency Search',
]

const talentVerticals = [
  {
    num: '01',
    badge: 'AI & DATA',
    title: 'AI, ML & Data Science Experts',
    desc: 'Generative AI builders, LLM engineers, MLOps architects, and predictive BI analysts driving modern product intelligence.',
    image: '/assets/images/domain-ai-ml.jpg',
  },
  {
    num: '02',
    badge: 'ENGINEERING',
    title: 'Full-Stack, Cloud & QA Teams',
    desc: 'React, Node.js, cloud-native architects, DevOps, and QA automation specialists ready to ship scalable systems.',
    image: '/assets/images/service-contract.jpg',
  },
  {
    num: '03',
    badge: 'DESIGN & PRODUCT',
    title: 'UX / UI Designers & Product Leads',
    desc: 'User researchers, design-system leads, product managers, and Scrum Masters crafting intuitive digital experiences.',
    image: '/assets/images/domain-ux-product.jpg',
  },
  {
    num: '04',
    badge: 'EXECUTIVE',
    title: 'C-Suite & Functional Leadership',
    desc: 'Discreetly sourced VPs, Heads of Engineering, Finance, HR, and Creative leaders tailored to your growth stage.',
    image: '/assets/images/domain-leadership.jpg',
  },
  {
    num: '05',
    badge: 'FAST-TRACK',
    title: 'Market-Ready Contingency Talent',
    desc: 'Pre-vetted specialists across core business verticals who pass rigorous competency and cultural fit evaluation.',
    image: '/assets/images/service-contingency.jpg',
  },
  {
    num: '06',
    badge: 'PAN-INDIA REMOTE',
    title: 'Distributed Remote & EOR Teams',
    desc: 'Compliant remote teams hired across Indian cities with seamless onboarding, statutory compliance, and payroll managed under XTS care.',
    image: '/assets/images/domain-remote-india.jpg',
  },
]

const FALLBACK_JOBS = [
  {
    _id: '2',
    title: 'Full-Stack / Cloud Web Developer',
    location: 'Remote / Bengaluru',
    experience: '4–7 years',
    salaryRange: 'Market / Role-Dependent',
    type: 'Contract',
    category: 'Technology',
  },
  {
    _id: '3',
    title: 'AI / ML or Data Specialist',
    location: 'Hybrid / Remote',
    experience: '4–8 years',
    salaryRange: 'Market / Role-Dependent',
    type: 'Full-Time',
    category: 'Data',
  },
  {
    _id: '4',
    title: 'UX / UI Designer',
    location: 'Remote / Mumbai or Bengaluru',
    experience: '3–6 years',
    salaryRange: 'Market / Role-Dependent',
    type: 'Full-Time',
    category: 'Design',
  },
  {
    _id: '6',
    title: 'Quality Analysts',
    location: 'Hybrid / Remote (Bengaluru / Mumbai)',
    experience: '3–6 years',
    salaryRange: 'Market / Role-Dependent',
    type: 'Full-Time',
    category: 'Technology',
  },
]

const QA_FALLBACK_JOB = FALLBACK_JOBS[3]

export default function Home() {
  const [activeModel, setActiveModel] = useState(0)
  const [featuredJobs, setFeaturedJobs] = useState(FALLBACK_JOBS)
  const [testimonials, setTestimonials] = useState([])

  useEffect(() => {
    axios.get('/api/jobs')
      .then(res => {
        if (Array.isArray(res.data) && res.data.length > 0) {
          const hasQa = res.data.some(j => /quality analyst/i.test(j.title))
          setFeaturedJobs(hasQa ? res.data.slice(0, 4) : [...res.data.slice(0, 3), QA_FALLBACK_JOB])
        }
      })
      .catch(() => {})

    axios.get('/api/testimonials')
      .then(res => {
        if (Array.isArray(res.data) && res.data.length > 0) {
          setTestimonials(res.data)
        }
      })
      .catch(() => {})
  }, [])

  const homeFaqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: XTS_FAQS.map(item => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  }

  const spotlight = engagementModels[activeModel]

  return (
    <>
      <SeoHead
        title="Executive Search, Tech Staffing & Remote EOR"
        description="Xclusive Talent Solutions LLP (XTS) bridges scaling organizations across India with vetted leadership, AI/ML, tech, product, and remote talent."
        path="/"
        jsonLd={homeFaqSchema}
      />
      {/* ════════ 1. HERO (Reference Screenshot 5 Aesthetic) ════════ */}
      <section className={styles.hero}>
        <div className={styles.heroBgGlow} aria-hidden="true" />
        <div className={`container ${styles.heroInner}`}>
          {/* Left Copy & Glassmorphic Pillar Bar */}
          <motion.div
            className={styles.heroContent}
            initial="hidden"
            animate="visible"
            variants={stagger}
          >
            <motion.h1 variants={fadeUp} className={styles.heroHeading}>
              Where Global Teams Find Their{' '}
              <span className={styles.heroAccent}>Perfect Talent Match.</span>
            </motion.h1>

            <motion.div variants={fadeUp} className={styles.heroSubGroup}>
              <p className={styles.heroSub}>
                <strong>Beyond job boards and keywords checklists:</strong> AI-accelerated sourcing,
                behavioral insight for team chemistry, and veteran judgment on who truly intends to excel.
              </p>
              <p className={styles.heroSub}>
                At <strong>Xclusive Talent Solutions</strong>, we pair scaling businesses across India
                with high-signal leaders and specialists, curated from the communities and
                ecosystems where real talent thrives.
              </p>
            </motion.div>

            {/* 4-column glassmorphic mini-pillar strip */}
            <motion.div variants={fadeUp} className={styles.heroPillars}>
              {heroPillars.map((p, idx) => (
                <div key={idx} className={styles.heroPillarBox}>
                  <span className={styles.pillarTag}>{p.tag}</span>
                  <strong>{p.label}</strong>
                </div>
              ))}
            </motion.div>

            <motion.div variants={fadeUp} className={styles.heroCtas}>
              <Link to="/hire" className="btn btn-primary">
                Start Hiring Now <FaArrowRight size={13} />
              </Link>
              <Link to="/jobs" className="btn btn-outline-white">
                Explore Open Roles
              </Link>
            </motion.div>
          </motion.div>

          {/* Right Editorial Leadership Photo + Floating Glassmorphic Card */}
          <motion.div
            className={styles.heroVisual}
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className={styles.heroPhotoFrame}>
              <img
                src="/assets/images/hero-leadership.jpg"
                alt="Xclusive Talent Solutions Executive Leadership"
                className={styles.heroPhoto}
                loading="eager"
              />
              <div className={styles.heroPhotoFade} />
            </div>

            {/* Floating Credibility / Impact Card (Screenshot 5 overlap card) */}
            <motion.div
              className={styles.floatingCard}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45, duration: 0.6 }}
            >
              <div className={styles.floatingCardHeader}>
                <span className={styles.floatingIcon}><FaStar size={14} /></span>
                <div>
                  <strong>Precision Talent Casting</strong>
                  <span>PAN-India Executive &amp; Tech Advisory</span>
                </div>
              </div>
              <p>
                &ldquo;Deep regional market intelligence combined with rigorous behavioral
                and competency assessments, building teams that deliver immediate,
                measurable business impact.&rdquo;
              </p>
              <div className={styles.floatingStars}>
                {[...Array(5)].map((_, i) => <FaStar key={i} size={12} />)}
                <span>20+ Yrs Executive TA Pedigree</span>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Smooth Global Corridor & Capabilities Marquee */}
        <div className={styles.marqueeBar} aria-hidden="true">
          <div className={styles.marqueeTrack}>
            {[...marqueeItems, ...marqueeItems].map((label, idx) => (
              <span key={idx} className={styles.marqueeChip}>
                <span className={styles.marqueeDot} /> {label}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ════════ 2. ENGAGEMENT MODELS — 4-Step Flow & Tall Colored-Header Cards (Screenshot 4) ════════ */}
      <section className="section section--cream" id="engagement-models">
        <div className="container">
          <motion.div
            className="section-heading"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            variants={fadeUp}
          >
            <span className="eyebrow">Tailored Engagement Models</span>
            <h2>
              Built for Organizations Scaling{' '}
              <em>In India</em>
            </h2>
            <p>
              From high-growth Indian startups to established enterprises navigating leadership
              transitions, our hiring models adapt seamlessly to your workforce goals.
            </p>
          </motion.div>

          {/* Horizontal Interactive Flow Stepper */}
          <div className={styles.flowStepper} role="tablist" aria-label="Engagement Models">
            {engagementModels.map((m, idx) => (
              <div key={m.code} className={styles.flowStepWrap}>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeModel === idx}
                  className={`${styles.flowStep} ${activeModel === idx ? styles.flowStepActive : ''}`}
                  onClick={() => setActiveModel(idx)}
                >
                  <span className={`${styles.stepCode} ${styles[`code_${m.headerColor}`]}`}>{m.code}</span>
                  <span>{m.step}</span>
                </button>
                {idx < engagementModels.length - 1 && <span className={styles.flowChevron}>›</span>}
              </div>
            ))}
          </div>

          {/* Interactive Model Spotlight Bar (responds immediately on click/hover) */}
          <AnimatePresence mode="wait">
            <motion.div
              key={spotlight.code}
              className={styles.spotlightBar}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
            >
              <div className={styles.spotlightMain}>
                <span className={styles.spotlightCode}>{spotlight.code} · {spotlight.step}</span>
                <strong>{spotlight.title}</strong>
              </div>
              <div className={styles.spotlightMeta}>
                <div><span>Cost Structure</span><strong>{spotlight.fee}</strong></div>
                <div><span>Shortlist Speed</span><strong>{spotlight.speed}</strong></div>
                <div><span>Best For</span><strong>{spotlight.idealFor}</strong></div>
                <div><span>Governance</span><strong>{spotlight.compliance}</strong></div>
              </div>
              <Link to="/hire" className="btn btn-primary" style={{ padding: '0.72rem 1.2rem', fontSize: '0.84rem' }}>
                Select Model <FaArrowRight size={11} />
              </Link>
            </motion.div>
          </AnimatePresence>

          {/* 4 Tall Colored-Header Cards */}
          <motion.div
            className={styles.modelsGrid}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-40px' }}
            variants={stagger}
          >
            {engagementModels.map((m, idx) => (
              <motion.div
                key={m.code}
                variants={fadeUp}
                onMouseEnter={() => setActiveModel(idx)}
                className={`${styles.modelCard} ${activeModel === idx ? styles.modelCardActive : ''}`}
              >
                <div className={`${styles.modelHeader} ${styles[`header_${m.headerColor}`]}`}>
                  <div className={styles.modelHeaderTop}>
                    <span className={styles.modelIconDot}>{m.code}</span>
                    <span className={styles.modelCodeBadge}>{m.step}</span>
                  </div>
                  <span className={styles.modelEyebrow}>{m.eyebrow}</span>
                  <h3>{m.title}</h3>
                </div>
                <div className={styles.modelBody}>
                  <p>{m.desc}</p>
                  <ul className={styles.modelChecklist}>
                    {m.bullets.map((b, j) => (
                      <li key={j}>
                        <FaCheckCircle className={styles.checkIcon} />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                  <Link to="/hire" className={styles.modelLink}>
                    Request This Model <FaArrowRight size={12} />
                  </Link>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ════════ 3. PHOTO-BACKED TALENT VERTICALS GRID 01–06 (Screenshot 3) ════════ */}
      <section className="section">
        <div className="container">
          <motion.div
            className="section-heading"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            <span className="eyebrow">Specialized Talent Pool</span>
            <h2>
              Precision Hiring Across{' '}
              <em>Every Core Discipline</em>
            </h2>
            <p>
              From niche AI &amp; cloud specialists to transformational C-Suite executives,
              explore the verticals where XTS delivers immediate impact.
            </p>
          </motion.div>

          <motion.div
            className={styles.photoGrid}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-40px' }}
            variants={stagger}
          >
            {talentVerticals.map(item => (
              <motion.div key={item.num} className={styles.photoCard} variants={fadeUp}>
                <div className={styles.photoCardMedia}>
                  <img src={item.image} alt={item.title} loading="lazy" />
                  <div className={styles.photoFade} />
                  <span className={styles.numBadge}>{item.num}</span>
                  <span className={styles.catPill}>{item.badge}</span>
                </div>
                <div className={styles.photoCardContent}>
                  <span className={styles.miniBar} />
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                  <Link to="/services" className={styles.cardExplore}>
                    Explore Capabilities <FaArrowRight size={11} />
                  </Link>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ════════ 4. WHO WE ARE / STRATEGIC ADVANTAGE ════════ */}
      <section className="section section--alt">
        <div className="container">
          <div className={styles.advantageSplit}>
            <motion.div
              className={styles.advantageVisual}
              initial={{ opacity: 0, x: -28 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className={styles.illustrationBox}>
                <img
                  src="/assets/images/who-we-are-illustration.png"
                  alt="XTS Talent Advisory Strategy"
                />
              </div>
              <div className={styles.metricsStrip}>
                <div className={styles.metricTile}>
                  <strong>20+ Yrs</strong>
                  <span>Talent Leadership Pedigree</span>
                </div>
                <div className={styles.metricTile}>
                  <strong>8+</strong>
                  <span>Tech &amp; Functional Verticals</span>
                </div>
                <div className={styles.metricTile}>
                  <strong>48hr</strong>
                  <span>Curated Resume Turnaround</span>
                </div>
              </div>
            </motion.div>

            <motion.div
              className={styles.advantageCopy}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={stagger}
            >
              <motion.span variants={fadeUp} className="eyebrow">Why Xclusive Talent Solutions</motion.span>
              <motion.h2 variants={fadeUp}>
                Beyond Resume Filtering:{' '}
                <span className="serif-accent">Precision Talent Casting</span>
              </motion.h2>
              <motion.p variants={fadeUp} className={styles.advantageLead}>
                Moving beyond job boards and resume checklists, we combine AI-accelerated screening,
                team-chemistry casting, and seasoned human vetting to place leaders and specialists who truly excel.
              </motion.p>
              <motion.div variants={fadeUp} className={styles.advantageList}>
                {[
                  {
                    title: '01 | Ecosystem Hunting Beyond Job Boards',
                    desc: "We tap niche communities, open-source/product circles, meetups, and trusted referral networks online and offline to reach top Indian practitioners who aren't browsing job sites.",
                  },
                  {
                    title: '02 | AI-Accelerated Speed & Signal',
                    desc: 'Our AI-backed sourcing and screening tools cut through resume noise to deliver sharp, high-probability shortlists within 48 hours.',
                  },
                  {
                    title: '03 | Precision Casting for Team Chemistry',
                    desc: 'We go beyond job-description checklists with behavioral assessments to match how a candidate thinks, collaborates, and elevates your existing team dynamic.',
                  },
                  {
                    title: '04 | Veteran Judgment on Drive & Intent',
                    desc: 'Backed by 20+ years of leadership experience, we look past rehearsed answers and titles to vet genuine ambition, ownership, and intent to excel.',
                  },
                ].map((pt, idx) => (
                  <div key={idx} className={styles.advantageItem}>
                    <FaCheckCircle className={styles.advantageIcon} />
                    <div>
                      <h4>{pt.title}</h4>
                      <p>{pt.desc}</p>
                    </div>
                  </div>
                ))}
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ════════ 5. CONNECT STRIP + LEADERSHIP & RECOGNITION (Screenshot 1) ════════ */}
      <div className={styles.connectStrip}>
        <div className={`container ${styles.connectInner}`}>
          <span className={styles.connectLabel}>CONNECT WITH XTS</span>
          <div className={styles.connectPills}>
            <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className={`${styles.cPill} ${styles.cLinkedin}`}>
              <FaLinkedinIn /> LinkedIn
            </a>
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className={`${styles.cPill} ${styles.cInstagram}`}>
              <FaInstagram /> Instagram
            </a>
            <a href="https://wa.me/918105974986" target="_blank" rel="noreferrer" className={`${styles.cPill} ${styles.cWhatsapp}`}>
              <FaWhatsapp /> WhatsApp
            </a>
            <a href="mailto:contact@xclusivetalentsolutions.com" className={`${styles.cPill} ${styles.cEmail}`}>
              <FaEnvelope /> Email Desk
            </a>
            <a href="tel:+918105974986" className={`${styles.cPill} ${styles.cPhone}`}>
              <FaPhone /> +91 81059 74986
            </a>
            <Link to="/tech-surge" className={`${styles.cPill} ${styles.cSurge}`}>
              <FaBolt /> Tech &amp; AI Surge
            </Link>
            <Link to="/jobs" className={`${styles.cPill} ${styles.cRoles}`}>
              <FaBriefcase /> Browse Open Roles
            </Link>
          </div>
        </div>
      </div>

      <section className={`section section--dark ${styles.leadershipSection}`} id="leadership">
        <div className="container">
          <motion.div
            className="section-heading section-heading--light"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            <span className="eyebrow eyebrow--light">Recognition &amp; Global Leadership</span>
            <h2>
              Award-Winning <em>Talent Pedigree</em>
            </h2>
            <p>
              Anchored by 20+ years of India talent leadership, backed by deep enterprise and consulting experience.
            </p>
          </motion.div>

          <div className={styles.leadershipGrid}>
            {/* Partner 1: Ramani A */}
            <motion.div
              className={styles.leaderDarkCard}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className={styles.partnerTop}>
                <span className={styles.partnerIcon}><FaTrophy size={20} /></span>
                <span className={styles.cornerBadgeAlt}><FaMedal size={15} /></span>
              </div>
              <span className={styles.partnerEyebrow}>TALENT &amp; COMPETENCY LEADERSHIP</span>
              <h3>Ramani A</h3>
              <p className={styles.leaderSub}>New-Gen Recruitment &amp; Talent Specialist · 20+ Years Experience</p>
              <p className={styles.leaderBio}>
                Combining two-plus decades of Pan-India talent leadership with new-gen AI sourcing
                and screening, Ramani pairs data-smart speed with deep behavioral competency insight. She is
                passionate about getting the right people into the right seats shaping cohesive teams that
                elevate culture, execution, and business impact.
              </p>
              <div className={styles.leaderBottom}>
                <div className={styles.leaderHighlightGrid}>
                  <div className={styles.leaderHighlightPill}>
                    <strong>20+ Yrs</strong>
                    <span>Seasoned Talent &amp; HR Pedigree</span>
                  </div>
                  <div className={styles.leaderHighlightPill}>
                    <strong>AI &amp; Competency</strong>
                    <span>Precision Screening &amp; Fit</span>
                  </div>
                  <div className={styles.leaderHighlightPill}>
                    <strong>Effective Teams</strong>
                    <span>Leadership to Niche Tech</span>
                  </div>
                </div>
                <div className={styles.awardPills}>
                  <span className={styles.awardPill}>
                    <FaTrophy size={11} /> Most Iconic HR Leader (World HRD Congress 2024)
                  </span>
                  <span className={styles.awardPill}>
                    <FaMedal size={11} /> HR Director of the Year (2021)
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Partner 2: Kunal K */}
            <motion.div
              className={styles.leaderDarkCard}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.12 }}
            >
              <div className={styles.partnerTop}>
                <span className={styles.partnerIcon}><FaBriefcase size={20} /></span>
                <span className={styles.cornerBadgeAlt}><FaUsers size={15} /></span>
              </div>
              <span className={styles.partnerEyebrow}>BUSINESS &amp; GROWTH LEADERSHIP</span>
              <h3>Kunal K</h3>
              <p className={styles.leaderSub}>Business &amp; Growth Leader · Consulting, Telecom &amp; Digital Learning</p>
              <p className={styles.leaderBio}>
                Driving commercial momentum, strategic partnerships, and operational excellence at Xclusive
                Talent Solutions, Kunal brings a distinguished background spanning Big 4 consulting,
                enterprise telecommunications, and digital learning ecosystems. With sharp business acumen
                and an extensive executive network, he shapes growth strategy, scales client relationships,
                and ensures disciplined execution pairing seamlessly with XTS&apos;s deep talent and assessment
                expertise to turn hiring into a true business advantage.
              </p>
              <div className={styles.leaderBottom}>
                <div className={styles.leaderHighlightGrid}>
                  <div className={styles.leaderHighlightPill}>
                    <strong>Business &amp; Growth</strong>
                    <span>Commercial Strategy &amp; Client Scale</span>
                  </div>
                  <div className={styles.leaderHighlightPill}>
                    <strong>Deloitte &amp; Telecom</strong>
                    <span>Consulting Rigor &amp; Enterprise Acumen</span>
                  </div>
                  <div className={styles.leaderHighlightPill}>
                    <strong>Operational Excellence</strong>
                    <span>Execution, Partnerships &amp; Network</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ════════ 6. LIVE ACTIVE JOB OPENINGS PREVIEW + TESTIMONIALS & PARTNERS ════════ */}
      <section className="section">
        <div className="container">
          <div className={styles.jobsHeaderRow}>
            <div>
              <span className="eyebrow">Active Mandates</span>
              <h2 className={styles.leftHeading}>Current <em>Open Positions</em></h2>
            </div>
            <Link to="/jobs" className="btn btn-outline">
              View All Open Roles <FaArrowRight size={13} />
            </Link>
          </div>

          <div className={styles.previewJobsGrid}>
            {featuredJobs.map(job => (
              <motion.div
                key={job._id}
                className={styles.previewJobCard}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <div className={styles.jobBadges}>
                  <span className={styles.jobTypePill}>{job.type}</span>
                  <span className={styles.jobCatPill}>{job.category}</span>
                </div>
                <h3>{job.title}</h3>
                <div className={styles.jobMetaList}>
                  <span><FaMapMarkerAlt size={12} /> {job.location}</span>
                  <span><FaClock size={12} /> {job.experience}</span>
                  <span><FaBriefcase size={12} /> {job.salaryRange}</span>
                </div>
                <Link to={`/candidates?role=${encodeURIComponent(job.title)}`} className={styles.applyLink}>
                  Apply / Submit Profile <FaArrowRight size={12} />
                </Link>
              </motion.div>
            ))}
          </div>

          {/* Live Client Testimonials (when in DB) OR Verified XTS Delivery Pillars + Industry Corridors */}
          {testimonials.length > 0 ? (
            <div className={styles.testimonialsGrid}>
              {testimonials.slice(0, 3).map(t => (
                <div key={t._id} className={styles.testimonialCard}>
                  <FaQuoteLeft className={styles.quoteIcon} />
                  <p className={styles.testimonialText}>{t.text}</p>
                  <div className={styles.testimonialAuthor}>
                    <strong>{t.author}</strong>
                    <span>{[t.designation, t.company].filter(Boolean).join(' · ')}</span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className={styles.showcaseBox}>
              <div className={styles.showcaseCol}>
                <span className="eyebrow">How XTS Delivers Outcomes</span>
                <h3>Precision Casting Across India</h3>
                <p>
                  Every search blends deep Indian market intelligence and creative community
                  sourcing with AI screening speed and behavioral assessments led by seasoned
                  talent advisors.
                </p>
                <div className={styles.outcomeMetrics}>
                  <div><strong>48hr</strong><span>Curated Shortlist Delivery</span></div>
                  <div><strong>0%</strong><span>Upfront Contingency Fee</span></div>
                  <div><strong>100%</strong><span>Compliant India EOR</span></div>
                </div>
                <Link to="/hire" className={styles.inlineAction}>
                  Start a Hiring Mandate <FaArrowRight size={12} />
                </Link>
              </div>
              <div className={styles.showcaseCol}>
                <span className="eyebrow">Cross-Industry Pedigree</span>
                <h3>Trusted Sectors &amp; Disciplines</h3>
                <div className={styles.sectorPills}>
                  <span>Technology &amp; AI</span>
                  <span>Global Consulting</span>
                  <span>Media &amp; Creative</span>
                  <span>Enterprise Telecom</span>
                  <span>Digital Learning</span>
                  <span>FinTech &amp; SaaS</span>
                </div>
                <p>
                  From stealth C-Suite succession searches to distributed engineering pods,
                  we tailor every search to your growth stage and regional footprint.
                </p>
                <Link to="/services" className={styles.inlineAction}>
                  Explore Engagement Models <FaArrowRight size={12} />
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ════════ 6B. FAQ SECTION (UX + SEO + GEO) ════════ */}
      <section className="section section--alt" id="faq">
        <div className="container">
          <motion.div
            className="section-heading"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            <span className="eyebrow">Answers &amp; Clarity</span>
            <h2>Frequently Asked <em>Questions</em></h2>
            <p>
              Everything hiring leaders and candidates ask about working with Xclusive Talent Solutions.
            </p>
          </motion.div>
          <FaqAccordion />
        </div>
      </section>

      {/* ════════ 7. HIGH-IMPACT FINAL CTA ════════ */}
      <section className={styles.ctaBanner}>
        <div className="container">
          <motion.div
            className={styles.ctaInner}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            <span className="eyebrow eyebrow--light">Ready to Scale Your Team?</span>
            <h2>
              Let&rsquo;s Build Your{' '}
              <em>Dream Team</em>
            </h2>
            <p>
              Partner with Xclusive Talent Solutions for agile, tailored hiring across
              leadership, creative, tech, and compliant remote workforces.
            </p>
            <div className={styles.ctaBtns}>
              <Link to="/hire" className="btn btn-primary">
                Request Talent Shortlist <FaArrowRight size={13} />
              </Link>
              <Link to="/candidates" className="btn btn-outline-white">
                Register as a Candidate
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  )
}
