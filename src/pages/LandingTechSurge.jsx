import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { motion } from 'framer-motion'
import { useState } from 'react'
import toast from 'react-hot-toast'
import axios from 'axios'
import { Link } from 'react-router-dom'
import { FaArrowRight, FaBolt, FaCheckCircle, FaWhatsapp } from 'react-icons/fa'
import SeoHead from '../components/SeoHead'
import { trackMetaLead } from '../utils/metaPixel'
import styles from './LandingTechSurge.module.css'

const fadeUp = { hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5 } } }
const stagger = { visible: { transition: { staggerChildren: 0.1 } } }

const schema = z.object({
  name:            z.string().min(2, 'Name is required'),
  company:         z.string().min(2, 'Company is required'),
  email:           z.string().email('Valid email required'),
  phone:           z.string().min(6, 'Phone is required'),
  techRolesNeeded: z.string().optional(),
  teamSize:        z.string().optional(),
  engagementModel: z.string().optional(),
  targetGeography: z.string().optional(),
  hiringUrgency:   z.string().optional(),
  notes:           z.string().optional(),
})

const techRoles = [
  { num: '01', tag: 'AI & DATA',   label: 'AI / ML Engineers',     desc: 'Generative AI, LLM pipelines, MLOps, and predictive data science.', image: '/assets/images/domain-ai-ml.jpg' },
  { num: '02', tag: 'FULL-STACK',  label: 'Full-Stack & Cloud',    desc: 'React, Node.js, scalable cloud architectures, and DevOps.', image: '/assets/images/service-contract.jpg' },
  { num: '03', tag: 'UX & PRODUCT',label: 'UX / UI & Product',     desc: 'Figma systems, user research, product leads, and Agile delivery.', image: '/assets/images/domain-ux-product.jpg' },
  { num: '04', tag: 'REMOTE EOR',  label: 'Distributed Tech Pods', desc: 'QA, engineering & data pods across India managed under XTS payroll.', image: '/assets/images/domain-remote-india.jpg' },
]

const stats = [
  { v: '48hr', l: 'Shortlist delivery' },
  { v: '100%', l: 'Pre-vetted talent' },
  { v: '8+',   l: 'Tech verticals' },
  { v: '0',    l: 'Upfront risk' },
]

export default function LandingTechSurge() {
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const { register, handleSubmit, reset, formState: { errors } } = useForm({ resolver: zodResolver(schema) })

  const onSubmit = async (data) => {
    setLoading(true)
    try {
      await axios.post('/api/leads/tech-surge', data)
      trackMetaLead('Tech & AI Surge Form')
      toast.success('Thanks! Our tech hiring specialist will contact you within 24 hours.')
      setSubmitted(true)
      reset()
    } catch {
      toast.error('Something went wrong. Please try again or email us directly.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <SeoHead
        title="Tech & AI Surge: 48-Hour Tech Shortlists"
        description="Scale AI/ML, full-stack, cloud, QA automation, UX/UI, and data product teams fast with Xclusive Talent Solutions with 48-hour vetted tech shortlists."
        path="/tech-surge"
      />
      <section className={styles.hero}>
        <div className="container">
          <motion.div className={styles.heroInner} initial="hidden" animate="visible" variants={stagger}>
            <motion.div className={styles.heroContent} variants={fadeUp}>
              <span className={styles.badge}><FaBolt size={12} /> Tech &amp; AI Surge Campaign</span>
              <h1>
                Scaling <em>Tech, AI &amp; Product Teams</em> Fast
              </h1>
              <p>
                Built for hiring leaders who need AI/ML engineers, full-stack developers, QA automation,
                UX/UI designers, or data and product specialists on contract or direct hire.
              </p>
              <div className={styles.statsRow}>
                {stats.map((s, i) => (
                  <div key={i} className={styles.statBox}>
                    <strong>{s.v}</strong>
                    <span>{s.l}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              className={styles.formCard}
              variants={{ hidden: { opacity: 0, x: 24 }, visible: { opacity: 1, x: 0, transition: { duration: 0.6 } } }}
            >
              <div className={styles.formHeader}>
                <span className={styles.formBadge}>Fast-Track Tech Hiring</span>
                <h2>Find Your Tech Specialist</h2>
                <p>Tell us what you need; shortlists delivered within 48 hours.</p>
              </div>
              {submitted ? (
                <div className="form-success-box">
                  <span className="form-success-icon"><FaCheckCircle /></span>
                  <h3>Tech Surge Brief Received</h3>
                  <p>
                    Our tech hiring specialist has your requirements and will reach out
                    within 24 hours with a 48-hour shortlist plan.
                  </p>
                  <div className="form-success-actions">
                    <button type="button" className="btn btn-primary" onClick={() => setSubmitted(false)}>
                      Submit Another Request
                    </button>
                    <a href="https://wa.me/918105974986" target="_blank" rel="noreferrer" className="btn btn-outline">
                      <FaWhatsapp /> Fast-Track on WhatsApp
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
                    <input {...register('phone')} placeholder="+91 / +1 ..." />
                    {errors.phone && <p className="form-error">{errors.phone.message}</p>}
                  </div>
                </div>
                <div className="form-group">
                  <label>Tech Roles Needed</label>
                  <input {...register('techRolesNeeded')} placeholder="e.g. AI/ML Engineer, Full-Stack Dev, QA Lead" />
                </div>
                <div className={styles.formRow}>
                  <div className="form-group">
                    <label>Team Size Needed</label>
                    <select {...register('teamSize')}>
                      <option value="">Select range</option>
                      <option>1-2 specialists</option>
                      <option>3-5 specialists</option>
                      <option>6-10 specialists</option>
                      <option>10+ specialists</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Engagement Model</label>
                    <select {...register('engagementModel')}>
                      <option value="">Select model</option>
                      <option>Contract / Staff Augmentation</option>
                      <option value="Contingency Hiring">Direct / Contingency Hire</option>
                      <option>Remote Workforce / EOR</option>
                      <option>Not Sure / Need Advice</option>
                    </select>
                  </div>
                </div>
                <div className={styles.formRow}>
                  <div className="form-group">
                    <label>Target Geography</label>
                    <select {...register('targetGeography')}>
                      <option value="">Select India location</option>
                      <option>PAN India (Remote / Hybrid)</option>
                      <option>Bengaluru</option>
                      <option>Mumbai / Pune</option>
                      <option>Delhi NCR</option>
                      <option>Hyderabad / Chennai</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Hiring Urgency</label>
                    <select {...register('hiringUrgency')}>
                      <option value="">Select timeline</option>
                      <option value="Immediate">Immediate (this week)</option>
                      <option>Within 30 Days</option>
                      <option>Quarterly Pipeline</option>
                    </select>
                  </div>
                </div>
                <div className="form-group">
                  <label>Additional Notes</label>
                  <textarea {...register('notes')} rows={2} placeholder="Tech stack, project details, timeline..." />
                </div>
                <button type="submit" className={`btn btn-primary ${styles.submitBtn}`} disabled={loading}>
                  {loading ? 'Submitting...' : <>Get 48hr Shortlist <FaArrowRight size={13} /></>}
                </button>
                <p className={styles.formNote}>48-hour shortlist turnaround on core tech roles.</p>
              </form>
              )}
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <motion.div className="section-heading" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
            <span className="eyebrow">Specialized Tech Verticals</span>
            <h2>Tech Talent We <em>Place Fast</em></h2>
            <p>From Generative AI engineers to UX product designers, pre-vetted and ready to deploy.</p>
          </motion.div>
          <motion.div className={styles.techPhotoGrid} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
            {techRoles.map(r => (
              <motion.div key={r.num} className={styles.techPhotoCard} variants={fadeUp}>
                <div className={styles.techMedia}>
                  <img src={r.image} alt={r.label} loading="lazy" />
                  <span className={styles.techNum}>{r.num}</span>
                  <span className={styles.techTag}>{r.tag}</span>
                </div>
                <div className={styles.techContent}>
                  <h3>{r.label}</h3>
                  <p>{r.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <motion.div className={styles.processGrid} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
            <motion.div className={styles.processHeader} variants={fadeUp}>
              <span className="eyebrow">Rapid Delivery</span>
              <h2>How Our 48-Hour Surge Works</h2>
            </motion.div>
            {[
              { step: '01', title: 'Submit Your Brief',   desc: 'Share your tech stack, seniority bar, and engagement model.' },
              { step: '02', title: 'Specialist Review',   desc: 'Our tech TA lead maps active & passive engineers within hours.' },
              { step: '03', title: 'Rigorous Vetting',    desc: 'Competency, system-design & communication screening completed.' },
              { step: '04', title: 'Shortlist Delivered', desc: 'Interview-ready profiles delivered directly to your inbox in 48 hours.' },
            ].map((p, i) => (
              <motion.div key={i} className={styles.processStep} variants={fadeUp}>
                <span className={styles.stepNum}>{p.step}</span>
                <h4>{p.title}</h4>
                <p>{p.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className={styles.ctaSection}>
        <div className="container">
          <motion.div className={styles.ctaInner} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
            <span className={styles.ctaBadge}><FaBolt size={12} /> Fast-Track Tech Hiring</span>
            <h2>Ready to Surge Your Tech Team?</h2>
            <p>Fill in the form above or connect directly with our tech hiring specialist.</p>
            <div className={styles.ctaBtns}>
              <a href="https://wa.me/918105974986" target="_blank" rel="noreferrer" className="btn btn-primary">Chat on WhatsApp</a>
              <Link to="/contact" className="btn btn-outline-white">Talk to a Specialist</Link>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  )
}
