import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { motion } from 'framer-motion'
import { useState } from 'react'
import toast from 'react-hot-toast'
import axios from 'axios'
import { FaPhone, FaEnvelope, FaWhatsapp, FaMapMarkerAlt, FaPaperPlane } from 'react-icons/fa'
import { CANDIDATE_FORM_URL } from '../config/links'
import styles from './Contact.module.css'

const fadeUp = {
  hidden:  { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
}
const stagger = { visible: { transition: { staggerChildren: 0.12 } } }

const schema = z.object({
  name:    z.string().min(2, 'Name is required'),
  email:   z.string().email('Valid email required'),
  phone:   z.string().optional(),
  subject: z.string().min(2, 'Subject is required'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
})

const contactDetails = [
  { icon: <FaPhone size={22} />,      label: 'Phone',   value: '+91 81059 74986',                       href: 'tel:+918105974986' },
  { icon: <FaEnvelope size={22} />,   label: 'Email',   value: 'contact@xclusivetalentsolutions.com',   href: 'mailto:contact@xclusivetalentsolutions.com' },
  { icon: <FaWhatsapp size={22} />,   label: 'WhatsApp',value: '+91 81059 74986',                       href: 'https://wa.me/918105974986' },
  { icon: <FaMapMarkerAlt size={22}/>, label: 'Regions', value: 'India | APAC | North America',         href: null },
]

export default function Contact() {
  const [loading, setLoading] = useState(false)
  const { register, handleSubmit, reset, formState: { errors } } = useForm({ resolver: zodResolver(schema) })

  const onSubmit = async (data) => {
    setLoading(true)
    try {
      await axios.post('/api/contact', data)
      toast.success("Message sent! We'll respond within 24 hours.")
      reset()
    } catch {
      toast.error('Something went wrong. Please email us directly.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <section className={styles.pageHeader}>
        <div className="container">
          <motion.div className={styles.headerContent} initial="hidden" animate="visible" variants={stagger}>
            <motion.span variants={fadeUp} className={styles.breadcrumb}>Contact Us</motion.span>
            <motion.h1 variants={fadeUp}>Let's Start a Conversation</motion.h1>
            <motion.p variants={fadeUp}>
              Whether you need to hire, want to explore opportunities, or simply have a question — we'd love to hear from you.
            </motion.p>
          </motion.div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className={styles.layout}>

            <motion.div className={styles.infoPanel} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
              <h2>Get in Touch</h2>
              <p>Reach out via any channel below, or use the form and we'll get back to you within 24 business hours.</p>
              <div className={styles.contactList}>
                {contactDetails.map((c, i) => (
                  <div key={i} className={styles.contactItem}>
                    <span className={styles.contactIcon}>{c.icon}</span>
                    <div>
                      <span className={styles.contactLabel}>{c.label}</span>
                      {c.href
                        ? <a href={c.href} target={c.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">{c.value}</a>
                        : <span>{c.value}</span>
                      }
                    </div>
                  </div>
                ))}
              </div>
              <a href="https://wa.me/918105974986" target="_blank" rel="noreferrer" className={styles.waCta}>
                <FaWhatsapp size={20} /> Chat on WhatsApp
              </a>
              <div className={styles.quickLinks}>
                <p className={styles.quickLabel}>Quick Actions</p>
                <a href="/hire"       className={styles.quickLink}>→ I want to hire talent</a>
                <a href={CANDIDATE_FORM_URL} target="_blank" rel="noopener noreferrer" className={styles.quickLink}>→ I'm looking for a job</a>
                <a href="/jobs"       className={styles.quickLink}>→ Browse open positions</a>
              </div>
            </motion.div>

            <motion.div
              className={styles.formPanel}
              initial={{ opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.55 }}
            >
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
            </motion.div>
          </div>
        </div>
      </section>
    </>
  )
}
