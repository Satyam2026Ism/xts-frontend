import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import {
  FaCheckCircle, FaArrowRight, FaGlobe,
  FaBriefcase, FaUserTie, FaCode, FaBuilding
} from 'react-icons/fa'
import SeoHead from '../components/SeoHead'
import styles from './Services.module.css'

const fadeUp = {
  hidden:  { opacity: 0, y: 26 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.52, ease: [0.22, 1, 0.36, 1] } },
}
const stagger = { visible: { transition: { staggerChildren: 0.1 } } }

const models = [
  {
    num: '01',
    tag: 'Zero Risk',
    title: 'Direct Contingency Search',
    headline: 'Rapid access to market-ready specialists — fees only on successful hire.',
    desc: 'Our contingency model gives you immediate access to pre-vetted, market-ready specialists with fees payable only upon a successful hire. No retainer, no risk — just results.',
    bullets: [
      'Zero upfront cost — pay only upon placement',
      'Fast ready-to-interview shortlists',
      'Pre-screened against role, culture & competency',
      'Ideal for mid-level to senior specialist roles',
    ],
    image: '/assets/images/service-contingency.jpg',
    color: 'green',
  },
  {
    num: '02',
    tag: 'Senior Focus',
    title: 'Leadership & Discreet Retained Search',
    headline: 'Dedicated, confidential headhunting for C-Suite and senior leadership.',
    desc: 'Our retained model delivers discreet, dedicated headhunting to tap passive executive talent pools and build resilient succession pipelines for critical leadership mandates.',
    bullets: [
      'Confidential passive executive outreach',
      'C-Suite, VP & Director level mandates',
      'Deep competency & behavioral precision casting',
      'Resilient succession pipeline planning included',
    ],
    image: '/assets/images/service-retained.jpg',
    color: 'azure',
  },
  {
    num: '03',
    tag: 'Agile Scaling',
    title: 'Contract Hiring & Staff Augmentation',
    headline: 'On-demand project specialists with day-one impact.',
    desc: 'Deploy on-demand project specialists across tech, digital, product, and functional domains to plug critical skill gaps with day-one impact and zero permanent headcount overhead.',
    bullets: [
      'AI, full-stack, QA, UX/UI & delivery domains',
      'Day-one onboarding and project velocity',
      'Zero permanent headcount overhead',
      'Flexible short-term to multi-quarter extensions',
    ],
    image: '/assets/images/service-contract.jpg',
    color: 'green',
  },
  {
    num: '04',
    tag: 'Cross-Border',
    title: 'Remote Workforce & Employer of Record (EOR)',
    headline: 'Seamless global hiring managed under XTS payroll.',
    desc: 'Hire across India, APAC, and North America under XTS payroll with full onboarding and statutory compliance. Eliminate the cost and complexity of local entity setup.',
    bullets: [
      'Full payroll, onboarding & statutory compliance',
      'India, APAC & North America regional coverage',
      'Eliminate local entity setup burdens',
      'Effortless cross-border workforce expansion',
    ],
    image: '/assets/images/service-eor.jpg',
    color: 'azure',
  },
]

const industries = [
  { icon: <FaCode />,      label: 'Technology & AI' },
  { icon: <FaBuilding />,  label: 'Finance & Banking' },
  { icon: <FaGlobe />,     label: 'Media & Creative' },
  { icon: <FaUserTie />,   label: 'Professional Services' },
  { icon: <FaBriefcase />, label: 'Healthcare & Life Sciences' },
  { icon: <FaCode />,      label: 'E-Commerce & Retail' },
  { icon: <FaGlobe />,     label: 'Telecommunications' },
  { icon: <FaBuilding />,  label: 'Digital Learning & EdTech' },
]

const roles = [
  'AI / ML Engineers', 'Full-Stack Developers', 'Cloud Architects',
  'UX / UI Designers', 'QA Automation Engineers', 'Data Analysts & Scientists',
  'Product Managers', 'Scrum Masters & Agile Leads', 'C-Suite Leadership',
  'Marketing & Creative Heads', 'Finance & Operations Leaders', 'HR & Talent Leaders',
  'Digital Marketing Specialists', 'DevOps & SRE Engineers', 'Functional Vertical Experts',
]

export default function Services() {
  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    serviceType: 'Executive Search, Recruitment & Employer of Record (EOR)',
    provider: { '@type': 'EmploymentAgency', name: 'Xclusive Talent Solutions LLP' },
    areaServed: ['India', 'APAC', 'North America'],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'XTS Recruitment & Workforce Models',
      itemListElement: models.map(m => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: m.title, description: m.desc },
      })),
    },
  }

  return (
    <>
      <SeoHead
        title="Recruitment Services & Global EOR Models"
        description="Explore XTS engagement models: Direct Contingency Search, Leadership & Discreet Retained Search, Contract Staff Augmentation, and Remote Workforce / EOR across India, APAC, and North America."
        path="/services"
        jsonLd={serviceSchema}
      />
      <section className={styles.pageHeader}>
        <div className="container">
          <motion.div
            className={styles.headerContent}
            initial="hidden" animate="visible" variants={stagger}
          >
            <motion.span variants={fadeUp} className={styles.breadcrumb}>
              Capabilities &amp; Services
            </motion.span>
            <motion.h1 variants={fadeUp}>
              Tailored Recruitment &amp; <em>Workforce Solutions</em>
            </motion.h1>
            <motion.p variants={fadeUp}>
              Whether you are entering new international markets, scaling rapidly, or navigating
              a critical leadership transition — our flexible engagement models adapt to your
              exact workforce strategy.
            </motion.p>
            <motion.div variants={fadeUp} className={styles.headerCtas}>
              <Link to="/hire"    className="btn btn-primary">Hire Talent <FaArrowRight size={13} /></Link>
              <Link to="/contact" className="btn btn-outline-white">Talk to Us</Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section className="section" id="engagement-models">
        <div className="container">
          <motion.div
            className="section-heading"
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
          >
            <span className="eyebrow">Engagement Models</span>
            <h2>Four Ways to <em>Partner With XTS</em></h2>
            <p>Precision search, contract velocity, and compliant cross-border workforce ownership.</p>
          </motion.div>

          <div className={styles.modelsList}>
            {models.map((m, i) => (
              <motion.div
                key={m.num}
                className={`${styles.modelItem} ${i % 2 === 1 ? styles.reverse : ''}`}
                initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
              >
                <div className={styles.modelPhotoWrap}>
                  <img src={m.image} alt={m.title} loading="lazy" />
                  <span className={styles.modelNumBadge}>{m.num}</span>
                </div>
                <div className={styles.modelBody}>
                  <span className={`${styles.modelTag} ${m.color === 'green' ? styles.tagGreen : styles.tagAzure}`}>
                    {m.tag}
                  </span>
                  <h3>{m.title}</h3>
                  <p className={styles.modelHeadline}>{m.headline}</p>
                  <p>{m.desc}</p>
                  <ul className={styles.bulletList}>
                    {m.bullets.map((b, j) => (
                      <li key={j}><FaCheckCircle className={styles.checkIcon} /> {b}</li>
                    ))}
                  </ul>
                  <Link to="/hire" className={styles.modelCtaLink}>
                    Inquire About {m.title} <FaArrowRight size={12} />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Model Comparison Matrix (UX + GEO structured citation block) */}
          <motion.div
            className={styles.compareWrap}
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
          >
            <div className={styles.compareHeader}>
              <h3>Quick Comparison: Which Model Fits Your Mandate?</h3>
              <p>Compare speed, commercial structure, and compliance ownership side-by-side.</p>
            </div>
            <div className={styles.tableScroll}>
              <table className={styles.compareTable}>
                <thead>
                  <tr>
                    <th>Engagement Model</th>
                    <th>Best For</th>
                    <th>Fee Structure</th>
                    <th>Shortlist Speed</th>
                    <th>Payroll &amp; Compliance</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Direct Contingency Search</strong></td>
                    <td>Active specialist &amp; mid-senior hiring</td>
                    <td>Zero upfront — fee only on hire</td>
                    <td>3–7 business days</td>
                    <td>Client entity</td>
                  </tr>
                  <tr>
                    <td><strong>Leadership &amp; Retained Search</strong></td>
                    <td>C-Suite, VP &amp; confidential succession</td>
                    <td>Dedicated executive mandate</td>
                    <td>2–3 weeks curated slate</td>
                    <td>Client entity</td>
                  </tr>
                  <tr>
                    <td><strong>Contract &amp; Staff Augmentation</strong></td>
                    <td>AI, tech, QA, UX/UI &amp; sprint scaling</td>
                    <td>Flexible monthly / hourly</td>
                    <td>48 hours (Tech Surge)</td>
                    <td>Managed contractor</td>
                  </tr>
                  <tr>
                    <td><strong>Remote Workforce &amp; EOR</strong></td>
                    <td>Cross-border teams without local entity</td>
                    <td>Managed XTS payroll</td>
                    <td>Fast onboarding</td>
                    <td>100% XTS statutory care</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="section section--alt" id="industries">
        <div className="container">
          <motion.div className="section-heading" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
            <span className="eyebrow">Vertical Expertise</span>
            <h2>Industries We <em>Serve</em></h2>
            <p>Deep market intelligence across high-growth enterprise and digital sectors.</p>
          </motion.div>
          <motion.div className={styles.industryGrid} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
            {industries.map((ind, i) => (
              <motion.div key={i} className={styles.industryCard} variants={fadeUp}>
                <span className={styles.industryIcon}>{ind.icon}</span>
                <span>{ind.label}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <motion.div className="section-heading" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
            <span className="eyebrow">Functional &amp; Tech Breadth</span>
            <h2>Roles We <em>Place</em></h2>
            <p>From niche technical experts to transformational executives.</p>
          </motion.div>
          <motion.div className={styles.rolesGrid} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
            {roles.map((r, i) => <motion.div key={i} className={styles.roleTag} variants={fadeUp}>{r}</motion.div>)}
          </motion.div>
        </div>
      </section>

      <section className={styles.globalSection}>
        <div className="container">
          <motion.div className={styles.globalInner} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
            <motion.div variants={fadeUp}>
              <span className="eyebrow eyebrow--light">Cross-Continental Execution</span>
              <h2>Global Reach. <em>Local Precision.</em></h2>
              <p>
                XTS operates across three major talent corridors — combining deep regional market
                intelligence with rigorous behavioral and competency assessments to build teams
                that deliver immediate, measurable business impact.
              </p>
              <div className={styles.regions}>
                <span className={styles.regionBadge}>India</span>
                <span className={styles.regionBadge}>APAC</span>
                <span className={styles.regionBadge}>North America</span>
              </div>
              <Link to="/hire" className="btn btn-primary" style={{ marginTop: '2rem', display: 'inline-flex' }}>
                Start a Search <FaArrowRight size={13} />
              </Link>
            </motion.div>
            <motion.div variants={fadeUp} className={styles.globalStats}>
              {[
                { v: '20+', l: 'Years TA Leadership' },
                { v: '10+', l: 'Markets Covered' },
                { v: '48hr', l: 'Tech Shortlist Velocity' },
                { v: '3',   l: 'Global Regions' },
              ].map((s, i) => (
                <div key={i} className={styles.globalStat}>
                  <strong>{s.v}</strong>
                  <span>{s.l}</span>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>
    </>
  )
}
