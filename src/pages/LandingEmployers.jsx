import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { motion } from 'framer-motion'
import { useState } from 'react'
import toast from 'react-hot-toast'
import axios from 'axios'
import { Link } from 'react-router-dom'
import { FaArrowRight, FaCheckCircle, FaWhatsapp } from 'react-icons/fa'
import SeoHead from '../components/SeoHead'
import { trackMetaLead } from '../utils/metaPixel'
import styles from './LandingEmployers.module.css'

const fadeUp = { hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5 } } }
const stagger = { visible: { transition: { staggerChildren: 0.1 } } }

const schema = z.object({
  name:              z.string().min(2, 'Name is required'),
  company:           z.string().min(2, 'Company is required'),
  email:             z.string().email('Valid email required'),
  phone:             z.string().min(6, 'Phone is required'),
  rolesHiring:       z.string().optional(),
  numberOfPositions: z.string().optional(),
  engagementModel:   z.string().optional(),
  targetGeography:   z.string().optional(),
  hiringUrgency:     z.string().optional(),
  notes:             z.string().optional(),
})

const whyPoints = [
  { num: '01', tag: 'CONTINGENCY', title: 'Zero Risk Hiring', desc: 'Contingency model with fees payable only upon a successful hire.', image: '/assets/images/service-contingency.jpg' },
  { num: '02', tag: 'RETAINED',    title: 'Leadership Precision', desc: 'Discreet retained search for C-Suite and senior mandates.', image: '/assets/images/service-retained.jpg' },
  { num: '03', tag: 'CONTRACT',    title: 'Pre-Vetted Shortlists', desc: 'Ready-to-interview tech & product specialists delivered fast.', image: '/assets/images/service-contract.jpg' },
  { num: '04', tag: 'REMOTE & EOR', title: 'Managed India Payroll', desc: 'Build distributed teams across India under XTS payroll & compliance.', image: '/assets/images/domain-remote-india.jpg' },
]

const countries = [
  'PAN India (Remote / Hybrid)', 'Bengaluru', 'Mumbai', 'Delhi NCR',
  'Hyderabad', 'Pune', 'Chennai', 'Kolkata', 'Ahmedabad', 'Other India City',
]

export default function LandingEmployers() {
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const { register, handleSubmit, reset, formState: { errors } } = useForm({ resolver: zodResolver(schema) })

  const onSubmit = async (data) => {
    setLoading(true)
    try {
      await axios.post('/api/leads/employer', data)
      trackMetaLead('Hire Form')
      toast.success('Thank you! Our team will be in touch within 24 hours.')
      setSubmitted(true)
      reset()
    } catch {
      toast.error('Something went wrong. Please email us directly.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <SeoHead
        title="For Employers: Precision Hiring & Remote EOR"
        description="Partner with Xclusive Talent Solutions for retained executive search, zero-risk contingency hiring, contract staff augmentation, and compliant remote EOR across India."
        path="/hire"
      />
      <section className={styles.hero}>
        <div className="container">
          <motion.div className={styles.heroInner} initial="hidden" animate="visible" variants={stagger}>
            <motion.div className={styles.heroContent} variants={fadeUp}>
              <span className={styles.badge}>For Employers &amp; Hiring Partners</span>
              <h1>
                Precision Hiring Across{' '}
                <em>Leadership, Creative, Tech &amp; Remote Teams</em>
              </h1>
              <p>
                Access discreet retained search, direct contingency hiring, contract staff augmentation,
                and compliant remote/EOR workforces with fast, pre-vetted shortlists delivered to your inbox.
              </p>
              <ul className={styles.heroChecks}>
                {[
                  'Zero-risk contingency model',
                  'C-Suite to specialist roles',
                  'PAN-India remote, hybrid & executive coverage',
                  'Competency & behavioral precision casting',
                ].map((pt, i) => (
                  <li key={i}><FaCheckCircle className={styles.checkIcon} /> {pt}</li>
                ))}
              </ul>
              <div className={styles.heroImageCard}>
                <img src="/assets/images/hero-leadership.jpg" alt="XTS Executive Hiring Partners" />
                <div>
                  <strong>20+ Years Executive TA Pedigree</strong>
                  <span>Ex-Star Alliance · WPP · McCann · Deloitte Network</span>
                </div>
              </div>
            </motion.div>

            <motion.div
              className={styles.formCard}
              variants={{ hidden: { opacity: 0, x: 24 }, visible: { opacity: 1, x: 0, transition: { duration: 0.6 } } }}
            >
              <div className={styles.formHeader}>
                <h2>Start Your Search</h2>
                <p>Tell us what you need and we will respond within 24 hours.</p>
              </div>
              {submitted ? (
                <div className="form-success-box">
                  <span className="form-success-icon"><FaCheckCircle /></span>
                  <h3>Hiring Brief Received</h3>
                  <p>
                    Thank you! An XTS talent advisor will review your hiring mandate and
                    reach out within 24 hours.
                  </p>
                  <div className="form-success-actions">
                    <button type="button" className="btn btn-primary" onClick={() => setSubmitted(false)}>
                      Submit Another Role
                    </button>
                    <a href="https://wa.me/918105974986" target="_blank" rel="noreferrer" className="btn btn-outline">
                      <FaWhatsapp /> Chat on WhatsApp
                    </a>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} noValidate>
                <div className={styles.formRow}>
                  <div className="form-group">
                    <label>Your Name *</label>
                    <input {...register('name')} placeholder="Full name" />
                    {errors.name && <p className="form-error">{errors.name.message}</p>}
                  </div>
                  <div className="form-group">
                    <label>Company *</label>
                    <input {...register('company')} placeholder="Company name" />
                    {errors.company && <p className="form-error">{errors.company.message}</p>}
                  </div>
                </div>
                <div className={styles.formRow}>
                  <div className="form-group">
                    <label>Work Email *</label>
                    <input {...register('email')} type="email" placeholder="you@company.com" />
                    {errors.email && <p className="form-error">{errors.email.message}</p>}
                  </div>
                  <div className="form-group">
                    <label>Phone *</label>
                    <input {...register('phone')} placeholder="+91 98XXX XXXXX" />
                    {errors.phone && <p className="form-error">{errors.phone.message}</p>}
                  </div>
                </div>
                <div className={styles.formRow}>
                  <div className="form-group">
                    <label>Roles You Are Hiring For</label>
                    <input {...register('rolesHiring')} placeholder="e.g. VP Engineering, Full-Stack Dev" />
                  </div>
                  <div className="form-group">
                    <label>Number of Positions</label>
                    <input {...register('numberOfPositions')} placeholder="e.g. 3" />
                  </div>
                </div>
                <div className="form-group">
                  <label>Engagement Model</label>
                  <select {...register('engagementModel')}>
                    <option value="">Select an option</option>
                    <option>Retained / Leadership Search</option>
                    <option>Contingency Hiring</option>
                    <option>Contract / Staff Augmentation</option>
                    <option>Remote Workforce / EOR</option>
                    <option>Not Sure / Need Advice</option>
                  </select>
                </div>
                <div className={styles.formRow}>
                  <div className="form-group">
                    <label>Target Geography</label>
                    <select {...register('targetGeography')}>
                      <option value="">Select India location</option>
                      {countries.map(c => <option key={c}>{c}</option>)}
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Hiring Urgency</label>
                    <select {...register('hiringUrgency')}>
                      <option value="">Select timeline</option>
                      <option>Immediate</option>
                      <option>Within 30 Days</option>
                      <option>Quarterly Pipeline</option>
                    </select>
                  </div>
                </div>
                <div className="form-group">
                  <label>Brief Notes / Specific Requirements</label>
                  <textarea {...register('notes')} rows={3} placeholder="Any specific details about the role or requirements..." />
                </div>
                <button type="submit" className={`btn btn-primary ${styles.submitBtn}`} disabled={loading}>
                  {loading ? 'Submitting...' : <>Get Matched Now <FaArrowRight size={13} /></>}
                </button>
                <p className={styles.formNote}>We respond within 24 hours. No spam, ever.</p>
              </form>
              )}
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <motion.div className="section-heading" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
            <span className="eyebrow">Hiring Partner Advantage</span>
            <h2>Why Partner With <em>XTS?</em></h2>
            <p>Speed, precision, and Pan-India reach built for high-growth organizations.</p>
          </motion.div>
          <motion.div className={styles.whyPhotoGrid} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
            {whyPoints.map(w => (
              <motion.div key={w.num} className={styles.whyPhotoCard} variants={fadeUp}>
                <div className={styles.whyMedia}>
                  <img src={w.image} alt={w.title} loading="lazy" />
                  <span className={styles.whyNum}>{w.num}</span>
                  <span className={styles.whyTag}>{w.tag}</span>
                </div>
                <div className={styles.whyContent}>
                  <h3>{w.title}</h3>
                  <p>{w.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <motion.div className={styles.proofBanner} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
            <div className={styles.proofStat}><strong>20+</strong><span>Years India TA Expertise</span></div>
            <div className={styles.proofDivider} />
            <div className={styles.proofStat}><strong>8+</strong><span>Tech &amp; Functional Verticals</span></div>
            <div className={styles.proofDivider} />
            <div className={styles.proofStat}><strong>500+</strong><span>Leaders &amp; Specialists Placed</span></div>
            <div className={styles.proofDivider} />
            <div className={styles.proofStat}><strong>24hr</strong><span>Average Response Time</span></div>
          </motion.div>
        </div>
      </section>

      <section className={styles.ctaSection}>
        <div className="container">
          <motion.div className={styles.ctaInner} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
            <h2>Ready to Build Your Dream Team?</h2>
            <p>Fill in the form above or reach us directly. Our talent specialists are ready.</p>
            <div className={styles.ctaBtns}>
              <a href="https://wa.me/918105974986" target="_blank" rel="noreferrer" className="btn btn-primary">Chat on WhatsApp</a>
              <Link to="/contact" className="btn btn-outline-white">Send an Email</Link>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  )
}
