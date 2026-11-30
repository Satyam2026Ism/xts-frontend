import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'
import toast from 'react-hot-toast'
import axios from 'axios'
import { Link, useSearchParams } from 'react-router-dom'
import { FaArrowRight, FaCheckCircle, FaUpload, FaLinkedin, FaGlobe, FaBriefcase } from 'react-icons/fa'
import styles from './LandingCandidates.module.css'

const fadeUp = { hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5 } } }
const stagger = { visible: { transition: { staggerChildren: 0.1 } } }

const schema = z.object({
  name:              z.string().min(2, 'Name is required'),
  email:             z.string().email('Valid email required'),
  phone:             z.string().min(6, 'Phone is required'),
  city:              z.string().optional(),
  currentRole:       z.string().optional(),
  yearsOfExperience: z.string().optional(),
  workArrangement:   z.string().optional(),
  employmentType:    z.string().optional(),
  linkedinUrl:       z.string().optional(),
})

const benefits = [
  { icon: <FaGlobe />,       title: 'Global Opportunities', desc: 'Access roles across India, APAC, and North America — remote and on-site.' },
  { icon: <FaBriefcase />,   title: 'Leadership Mandates',  desc: 'Discreet access to senior and executive roles not advertised publicly.' },
  { icon: <FaCheckCircle />, title: 'Precision Matching',   desc: 'Behavioral and competency assessment for the right long-term role fit.' },
  { icon: <FaArrowRight />,  title: 'Fast Track Process',   desc: 'Pre-vetted profiles are presented directly to hiring leaders within days.' },
]

export default function LandingCandidates() {
  const [searchParams] = useSearchParams()
  const prefilledRole = searchParams.get('role') || ''
  const [loading, setLoading] = useState(false)
  const [cvFile, setCvFile] = useState(null)

  const { register, handleSubmit, reset, setValue, formState: { errors } } = useForm({
    resolver: zodResolver(schema),
    defaultValues: { currentRole: prefilledRole },
  })

  useEffect(() => {
    if (prefilledRole) setValue('currentRole', prefilledRole)
  }, [prefilledRole, setValue])

  const onSubmit = async (data) => {
    setLoading(true)
    try {
      await axios.post('/api/leads/candidate', { ...data, cvUrl: cvFile ? cvFile.name : '' })
      toast.success('Profile received! We will be in touch with matching opportunities.')
      reset()
      setCvFile(null)
    } catch {
      toast.error('Something went wrong. Please email us directly.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <section className={styles.hero}>
        <div className="container">
          <motion.div className={styles.heroInner} initial="hidden" animate="visible" variants={stagger}>
            <motion.div className={styles.heroContent} variants={fadeUp}>
              <span className={styles.badge}>For Job Seekers &amp; Candidates</span>
              <h1>
                Build What&rsquo;s Next. Connect With{' '}
                <em>High-Growth Leaders &amp; Global Teams.</em>
              </h1>
              <p>
                Access discreet leadership mandates, niche tech, product, and creative roles,
                and flexible contract or remote opportunities across APAC, India, and North America.
              </p>
              <ul className={styles.heroChecks}>
                {[
                  'Discreet leadership mandates',
                  'Tech, product, AI & creative roles',
                  'Remote, hybrid & contract opportunities',
                  'APAC, India & North America',
                ].map((pt, i) => (
                  <li key={i}><FaCheckCircle className={styles.checkIcon} /> {pt}</li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              className={styles.formCard}
              variants={{ hidden: { opacity: 0, x: 24 }, visible: { opacity: 1, x: 0, transition: { duration: 0.6 } } }}
            >
              <div className={styles.formHeader}>
                <h2>Submit Your Profile</h2>
                <p>
                  {prefilledRole
                    ? `Applying for: ${prefilledRole}`
                    : 'Share your details and we will match you to the right opportunities.'}
                </p>
              </div>
              <form onSubmit={handleSubmit(onSubmit)} noValidate>
                <div className={styles.formRow}>
                  <div className="form-group">
                    <label>Full Name *</label>
                    <input {...register('name')} placeholder="Your full name" />
                    {errors.name && <p className="form-error">{errors.name.message}</p>}
                  </div>
                  <div className="form-group">
                    <label>Email *</label>
                    <input {...register('email')} type="email" placeholder="you@email.com" />
                    {errors.email && <p className="form-error">{errors.email.message}</p>}
                  </div>
                </div>
                <div className={styles.formRow}>
                  <div className="form-group">
                    <label>Phone *</label>
                    <input {...register('phone')} placeholder="+91 / +1 ..." />
                    {errors.phone && <p className="form-error">{errors.phone.message}</p>}
                  </div>
                  <div className="form-group">
                    <label>Current City</label>
                    <input {...register('city')} placeholder="e.g. Bengaluru, Singapore, Toronto" />
                  </div>
                </div>
                <div className={styles.formRow}>
                  <div className="form-group">
                    <label>Target / Current Role</label>
                    <input {...register('currentRole')} placeholder="e.g. Senior Full-Stack Developer" />
                  </div>
                  <div className="form-group">
                    <label>Years of Experience</label>
                    <select {...register('yearsOfExperience')}>
                      <option value="">Select range</option>
                      <option>0-2 years</option>
                      <option>2-5 years</option>
                      <option>5-10 years</option>
                      <option>10-15 years</option>
                      <option>15+ years</option>
                    </select>
                  </div>
                </div>
                <div className={styles.formRow}>
                  <div className="form-group">
                    <label>Work Arrangement Preference</label>
                    <select {...register('workArrangement')}>
                      <option value="">Select preference</option>
                      <option>On-Site</option>
                      <option>Hybrid</option>
                      <option>Remote</option>
                      <option>Open to Relocate</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Employment Type Preference</label>
                    <select {...register('employmentType')}>
                      <option value="">Select type</option>
                      <option>Full-Time</option>
                      <option>Contract / Consulting</option>
                      <option>Leadership / Advisory</option>
                    </select>
                  </div>
                </div>
                <div className="form-group">
                  <label><FaLinkedin style={{ marginRight: '0.4rem', color: '#0077b5' }} /> LinkedIn Profile / Portfolio URL</label>
                  <input {...register('linkedinUrl')} placeholder="https://linkedin.com/in/yourname" />
                </div>
                <div className={styles.cvUpload}>
                  <label className={styles.cvLabel}>
                    <FaUpload size={16} />
                    <span>{cvFile ? cvFile.name : 'Attach CV / Resume (PDF or Word)'}</span>
                    <input type="file" accept=".pdf,.doc,.docx" onChange={e => setCvFile(e.target.files[0])} style={{ display: 'none' }} />
                  </label>
                </div>
                <button type="submit" className={`btn btn-primary ${styles.submitBtn}`} disabled={loading}>
                  {loading ? 'Submitting...' : <>Submit My Profile <FaArrowRight size={13} /></>}
                </button>
                <p className={styles.formNote}>Your profile is kept strictly confidential. We never share without your consent.</p>
              </form>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <motion.div className="section-heading" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
            <span className="eyebrow">Candidate Experience</span>
            <h2>Why Register With <em>XTS?</em></h2>
            <p>Your career partner for leadership, tech, and creative roles across borders.</p>
          </motion.div>
          <motion.div className="grid-4" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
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

      <section className={styles.ctaSection}>
        <div className="container">
          <motion.div className={styles.ctaInner} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
            <h2>Ready to Take the Next Step?</h2>
            <p>Submit your profile above or browse our active openings to find your next opportunity.</p>
            <div className={styles.ctaBtns}>
              <Link to="/jobs" className="btn btn-primary">Browse Open Roles <FaArrowRight size={12} /></Link>
              <a href="https://wa.me/918105974986" target="_blank" rel="noreferrer" className="btn btn-outline-white">Chat on WhatsApp</a>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  )
}
