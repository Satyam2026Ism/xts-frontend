import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { motion } from 'framer-motion'
import { useState } from 'react'
import toast from 'react-hot-toast'
import axios from 'axios'
import { Link } from 'react-router-dom'
import {
  FaPhone, FaEnvelope, FaWhatsapp, FaMapMarkerAlt,
  FaPaperPlane, FaCheckCircle, FaArrowRight, FaLinkedinIn, FaInstagram
} from 'react-icons/fa'
import SeoHead from '../components/SeoHead'
import { LINKEDIN_URL, INSTAGRAM_URL } from '../config/links'
import { trackMetaLead } from '../utils/metaPixel'
import styles from './Contact.module.css'

const fadeUp = {
  hidden:  { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
}
const stagger = { visible: { transition: { staggerChildren: 0.1 } } }

const schema = z.object({
  name:    z.string().min(2, 'Name is required'),
  email:   z.string().email('Valid email required'),
  phone:   z.string().optional(),
  subject: z.string().min(2, 'Subject is required'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
})

const contactDetails = [
  { icon: <FaPhone size={20} />,        label: 'Phone',   value: '+91 81059 74986',                     href: 'tel:+918105974986' },
  { icon: <FaEnvelope size={20} />,     label: 'Email',   value: 'contact@xclusivetalentsolutions.com', href: 'mailto:contact@xclusivetalentsolutions.com' },
  { icon: <FaWhatsapp size={20} />,     label: 'WhatsApp',value: '+91 81059 74986',                     href: 'https://wa.me/918105974986' },
  { icon: <FaMapMarkerAlt size={20} />, label: 'Regions', value: 'PAN India (Remote, Hybrid & On-Site)', href: null },
]

export default function Contact() {
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const { register, handleSubmit, reset, formState: { errors } } = useForm({ resolver: zodResolver(schema) })

  const onSubmit = async (data) => {
    setLoading(true)
    try {
      await axios.post('/api/contact', data)
      trackMetaLead('Contact Form')
      toast.success("Message sent! We'll respond within 24 hours.")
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
        title="Contact Xclusive Talent Solutions"
        description="Reach XTS for executive retained search, contingency hiring, contract staffing, Remote & EOR solutions, or candidate inquiries across India."
        path="/contact"
      />

      <section className={styles.pageHeader}>
        <div className="container">
          <motion.div className={styles.headerContent} initial="hidden" animate="visible" variants={stagger}>
            <motion.span variants={fadeUp} className={styles.breadcrumb}>Contact Desk</motion.span>
            <motion.h1 variants={fadeUp}>Let&rsquo;s Start a <em>Conversation</em></motion.h1>
            <motion.p variants={fadeUp}>
              Whether you need to hire leadership &amp; tech talent, explore roles across Indian cities,
              or discuss a remote EOR workforce, our advisors respond within 24 business hours.
            </motion.p>
          </motion.div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className={styles.layout}>
            <motion.div className={styles.infoPanel} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
              <span className="eyebrow">Direct Channels</span>
              <h2>Get in Touch</h2>
              <p>Reach out via any channel below, or use the inquiry form and a specialist will follow up within 24 hours.</p>

              <div className={styles.contactList}>
                {contactDetails.map((c, i) => (
                  <div key={i} className={styles.contactItem}>
                    <span className={styles.contactIcon}>{c.icon}</span>
                    <div>
                      <span className={styles.contactLabel}>{c.label}</span>
                      {c.href ? (
                        <a href={c.href} target={c.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">
                          {c.value}
                        </a>
                      ) : (
                        <span>{c.value}</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div className={styles.socialActions}>
                <a href="https://wa.me/918105974986" target="_blank" rel="noreferrer" className={styles.waCta}>
                  <FaWhatsapp size={20} /> Chat Instantly on WhatsApp
                </a>
                <div className={styles.socialLinksRow}>
                  <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" aria-label="XTS on LinkedIn" className={styles.liBtn}>
                    <FaLinkedinIn size={16} /> LinkedIn
                  </a>
                  <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" aria-label="XTS on Instagram" className={styles.igBtn}>
                    <FaInstagram size={17} /> Instagram
                  </a>
                </div>
              </div>

              <div className={styles.quickLinks}>
                <p className={styles.quickLabel}>Dedicated Portals</p>
                <Link to="/hire" className={styles.quickLink}>
                  <span>I want to hire talent</span>
                  <FaArrowRight size={12} />
                </Link>
                <Link to="/candidates" className={styles.quickLink}>
                  <span>I&rsquo;m looking for a job</span>
                  <FaArrowRight size={12} />
                </Link>
                <Link to="/jobs" className={styles.quickLink}>
                  <span>Browse active job openings</span>
                  <FaArrowRight size={12} />
                </Link>
              </div>
            </motion.div>

            <motion.div
              className={styles.formPanel}
              initial={{ opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.55 }}
            >
              {submitted ? (
                <div className="form-success-box">
                  <span className="form-success-icon"><FaCheckCircle /></span>
                  <h3>Message Received</h3>
                  <p>
                    Thank you for reaching out to Xclusive Talent Solutions. A talent specialist
                    will reply within 24 business hours.
                  </p>
                  <div className="form-success-actions">
                    <button type="button" className="btn btn-primary" onClick={() => setSubmitted(false)}>
                      Send Another Message
                    </button>
                    <a href="https://wa.me/918105974986" target="_blank" rel="noreferrer" className="btn btn-outline">
                      <FaWhatsapp /> WhatsApp Us
                    </a>
                  </div>
                </div>
              ) : (
                <>
                  <h2>Send a Message</h2>
                  <form onSubmit={handleSubmit(onSubmit)} noValidate>
                    <div className={styles.formRow}>
                      <div className="form-group">
                        <label>Full Name *</label>
                        <input {...register('name')} placeholder="Your name" />
                        {errors.name && <p className="form-error">{errors.name.message}</p>}
                      </div>
                      <div className="form-group">
                        <label>Email Address *</label>
                        <input {...register('email')} type="email" placeholder="you@company.com" />
                        {errors.email && <p className="form-error">{errors.email.message}</p>}
                      </div>
                    </div>
                    <div className={styles.formRow}>
                      <div className="form-group">
                        <label>Phone Number</label>
                        <input {...register('phone')} placeholder="+91 00000 00000" />
                      </div>
                      <div className="form-group">
                        <label>Subject *</label>
                        <input {...register('subject')} placeholder="How can we help?" />
                        {errors.subject && <p className="form-error">{errors.subject.message}</p>}
                      </div>
                    </div>
                    <div className="form-group">
                      <label>Message *</label>
                      <textarea {...register('message')} rows={5} placeholder="Tell us more about what you need..." />
                      {errors.message && <p className="form-error">{errors.message.message}</p>}
                    </div>
                    <button type="submit" className={`btn btn-primary ${styles.submitBtn}`} disabled={loading}>
                      {loading ? 'Sending…' : <><FaPaperPlane size={14} /> Send Message</>}
                    </button>
                  </form>
                </>
              )}
            </motion.div>
          </div>

          {/* What Happens Next Strip */}
          <div className={styles.nextStepsGrid}>
            {[
              { step: '01', title: 'We Review Your Brief', desc: 'Your inquiry goes directly to our talent advisory desk.' },
              { step: '02', title: 'Specialist Assigned', desc: 'Matched to a dedicated Pan-India domain and industry lead.' },
              { step: '03', title: '24-Hour Action Plan', desc: 'You receive clear timeline, engagement options & next steps.' },
            ].map(item => (
              <div key={item.step} className={styles.nextStepCard}>
                <span>{item.step}</span>
                <h4>{item.title}</h4>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
