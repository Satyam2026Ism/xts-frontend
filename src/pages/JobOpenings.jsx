import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import axios from 'axios'
import {
  FaMapMarkerAlt, FaBriefcase, FaClock,
  FaArrowRight, FaFilter, FaSearch
} from 'react-icons/fa'
import SeoHead from '../components/SeoHead'
import styles from './JobOpenings.module.css'

const fadeUp = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.42 } } }
const CATEGORIES = ['All', 'Leadership', 'Technology', 'Design', 'Data', 'Product', 'Other']
const TYPES = ['All', 'Full-Time', 'Contract', 'Retained', 'Remote']

const SAMPLE = [
  {
    _id: '1',
    title: 'VP / Head of Engineering or Product',
    location: 'Bengaluru / Hybrid or Remote (APAC / North America)',
    experience: '12+ years',
    salaryRange: 'Competitive / Confidential',
    type: 'Retained',
    category: 'Leadership',
    tags: ['VP Engineering', 'Leadership', 'APAC', 'North America'],
    description: 'Senior leadership role for a visionary engineering or product leader to drive technical strategy and cross-border team growth.',
  },
  {
    _id: '2',
    title: 'Full-Stack / Cloud Web Developer',
    location: 'Remote / Bengaluru',
    experience: '4–7 years',
    salaryRange: 'Market / Role-Dependent',
    type: 'Contract',
    category: 'Technology',
    tags: ['Full-Stack', 'Cloud', 'React', 'Node.js'],
    description: 'Build and scale cloud-native web architectures for high-growth product companies.',
  },
  {
    _id: '3',
    title: 'AI / ML or Data Specialist',
    location: 'Hybrid / Remote',
    experience: '4–8 years',
    salaryRange: 'Market / Role-Dependent',
    type: 'Full-Time',
    category: 'Data',
    tags: ['AI', 'Machine Learning', 'Data Science', 'Python'],
    description: 'Join cutting-edge teams building AI/ML models and data pipelines across APAC and North America.',
  },
  {
    _id: '4',
    title: 'UX / UI Designer',
    location: 'Remote / Mumbai or Bengaluru',
    experience: '3–6 years',
    salaryRange: 'Market / Role-Dependent',
    type: 'Full-Time',
    category: 'Design',
    tags: ['UX', 'UI', 'Figma', 'Product Design'],
    description: 'Design intuitive product interfaces and conduct user research for digital-first companies.',
  },
  {
    _id: '5',
    title: 'Agile Project Manager / Scrum Lead',
    location: 'Hybrid / Remote',
    experience: '6–10 years',
    salaryRange: 'Market / Role-Dependent',
    type: 'Full-Time',
    category: 'Product',
    tags: ['Agile', 'Scrum', 'Project Management', 'SAFe'],
    description: 'Lead agile delivery across global distributed teams with a strong track record in scrum methodology.',
  },
  {
    _id: '6',
    title: 'Quality Analysts',
    location: 'Hybrid / Remote (Bengaluru / Mumbai)',
    experience: '3–6 years',
    salaryRange: 'Market / Role-Dependent',
    type: 'Full-Time',
    category: 'Technology',
    tags: ['QA', 'Quality Assurance', 'Automation Testing', 'Manual QA'],
    description: 'Drive test planning, API/UI automation frameworks, and release quality validation across web, mobile, and enterprise platforms.',
  },
]

const QA_FALLBACK = SAMPLE[5]

export default function JobOpenings() {
  const [jobs, setJobs] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [catFilter, setCatFilter] = useState('All')
  const [typeFilter, setTypeFilter] = useState('All')

  useEffect(() => {
    axios.get('/api/jobs')
      .then(r => {
        if (Array.isArray(r.data) && r.data.length > 0) {
          const hasQa = r.data.some(j => /quality analyst/i.test(j.title))
          setJobs(hasQa ? r.data : [...r.data, QA_FALLBACK])
        } else {
          setJobs(SAMPLE)
        }
      })
      .catch(() => setJobs(SAMPLE))
      .finally(() => setLoading(false))
  }, [])

  const filtered = jobs.filter(j => {
    const catOk = catFilter === 'All' || j.category === catFilter
    const typeOk = typeFilter === 'All' || j.type === typeFilter
    const q = search.trim().toLowerCase()
    const searchOk = !q ||
      (j.title || '').toLowerCase().includes(q) ||
      (j.location || '').toLowerCase().includes(q) ||
      (j.tags || []).some(t => t.toLowerCase().includes(q))
    return catOk && typeOk && searchOk
  })

  const jobsSchema = jobs.length > 0 ? {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: jobs.map((j, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      item: {
        '@type': 'JobPosting',
        title: j.title,
        description: j.description || j.title,
        employmentType: j.type === 'Contract' ? 'CONTRACTOR' : 'FULL_TIME',
        hiringOrganization: {
          '@type': 'Organization',
          name: 'Xclusive Talent Solutions LLP',
          sameAs: 'https://xclusivetalentsolutions.com',
        },
        jobLocation: {
          '@type': 'Place',
          address: { '@type': 'PostalAddress', addressLocality: j.location },
        },
      },
    })),
  } : null

  return (
    <>
      <SeoHead
        title="Active Job Openings & Executive Mandates"
        description="Browse live leadership, AI/ML, full-stack, cloud, UX/UI, and agile product roles across India, APAC, and North America at Xclusive Talent Solutions."
        path="/jobs"
        jsonLd={jobsSchema}
      />
      <section className={styles.pageHeader}>
        <div className="container">
          <motion.div
            className={styles.headerContent}
            initial="hidden" animate="visible"
            variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
          >
            <motion.span variants={fadeUp} className={styles.breadcrumb}>Active Mandates</motion.span>
            <motion.h1 variants={fadeUp}>Current <em>Job Openings</em></motion.h1>
            <motion.p variants={fadeUp}>
              Explore live leadership, technology, design, and product mandates across India,
              APAC, and North America. Submit your profile for immediate consideration.
            </motion.p>
          </motion.div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <motion.div
            className={styles.filters}
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
          >
            <div className={styles.searchBox}>
              <FaSearch size={14} className={styles.searchIcon} />
              <input
                type="text"
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search by role title, skill, or location (e.g. React, Bengaluru, Remote)..."
                aria-label="Search open roles"
              />
            </div>

            <div className={styles.filterGroup}>
              <FaFilter size={13} /> <span>Category:</span>
              {CATEGORIES.map(c => (
                <button
                  key={c}
                  type="button"
                  className={`${styles.filterBtn} ${catFilter === c ? styles.active : ''}`}
                  onClick={() => setCatFilter(c)}
                >
                  {c}
                </button>
              ))}
            </div>

            <div className={styles.filterGroup}>
              <span>Engagement:</span>
              {TYPES.map(t => (
                <button
                  key={t}
                  type="button"
                  className={`${styles.filterBtn} ${typeFilter === t ? styles.active : ''}`}
                  onClick={() => setTypeFilter(t)}
                >
                  {t}
                </button>
              ))}
            </div>
          </motion.div>

          <p className={styles.resultCount}>
            {loading ? 'Loading active roles...' : `Showing ${filtered.length} open role${filtered.length !== 1 ? 's' : ''}`}
          </p>

          {loading ? (
            <div className={styles.loadingGrid}>
              {[1, 2, 3].map(i => <div key={i} className={styles.skeleton} />)}
            </div>
          ) : (
            <AnimatePresence mode="wait">
              <motion.div
                className={styles.jobGrid}
                key={catFilter + typeFilter + search}
                initial="hidden" animate="visible"
                variants={{ visible: { transition: { staggerChildren: 0.08 } } }}
              >
                {filtered.length === 0 ? (
                  <div className={styles.empty}>
                    <p>
                      No roles match your filters.{' '}
                      <button type="button" onClick={() => { setCatFilter('All'); setTypeFilter('All'); setSearch('') }}>
                        Reset filters
                      </button>
                    </p>
                  </div>
                ) : filtered.map(job => (
                  <motion.div key={job._id} className={styles.jobCard} variants={fadeUp} layout>
                    <div className={styles.jobCardTop}>
                      <div className={styles.badgeRow}>
                        <span className={`${styles.typeBadge} ${styles[`type_${(job.type || '').replace(/[\s/]/g, '_')}`]}`}>
                          {job.type}
                        </span>
                        <span className={styles.catBadge}>{job.category}</span>
                      </div>
                      <h3 className={styles.jobTitle}>{job.title}</h3>
                      <div className={styles.jobMeta}>
                        <span><FaMapMarkerAlt size={12} /> {job.location}</span>
                        <span><FaClock size={12} /> {job.experience}</span>
                        <span><FaBriefcase size={12} /> {job.salaryRange}</span>
                      </div>
                    </div>
                    <p className={styles.jobDesc}>{job.description}</p>
                    <div className={styles.jobTags}>
                      {(job.tags || []).slice(0, 4).map((t, i) => (
                        <span key={i} className={styles.tag}>{t}</span>
                      ))}
                    </div>
                    <div className={styles.jobActions}>
                      <Link
                        to={`/candidates?role=${encodeURIComponent(job.title)}`}
                        className="btn btn-primary"
                      >
                        Apply Now <FaArrowRight size={12} />
                      </Link>
                      <Link to="/contact" className="btn btn-outline">Enquire</Link>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </AnimatePresence>
          )}

          <motion.div
            className={styles.jobsCta}
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
          >
            <h3>Don&rsquo;t see the exact mandate?</h3>
            <p>Many of our senior searches are confidential. Submit your profile and our team will match you proactively.</p>
            <Link to="/candidates" className="btn btn-primary">
              Submit Confidential Profile <FaArrowRight size={12} />
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  )
}
