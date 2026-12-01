import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaChevronDown } from 'react-icons/fa'
import styles from './FaqAccordion.module.css'

export const XTS_FAQS = [
  {
    q: 'What regions and markets does Xclusive Talent Solutions (XTS) serve?',
    a: 'XTS operates across India, Asia-Pacific (APAC), and North America (US & Canada), combining APAC & India executive TA leadership with our Canadian Managing Partner’s commercial footprint across North America.',
  },
  {
    q: 'What is the difference between Direct Contingency Search and Retained Search?',
    a: 'Direct Contingency Search provides fast access to pre-vetted, market-ready specialists with zero upfront cost — fees are payable only upon a successful hire. Leadership & Discreet Retained Search is built for confidential C-Suite, VP, and succession-critical mandates targeting passive executive talent pools.',
  },
  {
    q: 'How does XTS Employer of Record (EOR) simplify cross-border remote hiring?',
    a: 'Our Remote Workforce & EOR model lets you hire specialists across India, APAC, and North America directly under XTS payroll, including full onboarding and statutory compliance — eliminating the cost and delay of setting up a local legal entity.',
  },
  {
    q: 'How quickly can XTS deliver tech, AI/ML, and product shortlists?',
    a: 'Under our Tech & AI Surge and Contract Staff Augmentation programs, pre-screened, interview-ready shortlists for AI/ML, full-stack, QA automation, UX/UI, and data roles are typically delivered within 48 hours.',
  },
  {
    q: 'How does XTS vet candidates beyond keyword matching?',
    a: 'Every candidate goes through deep regional market intelligence mapping combined with structured behavioral and competency precision assessments tailored to your role requirements, leadership bar, and team culture.',
  },
]

export default function FaqAccordion({ items = XTS_FAQS }) {
  const [openIdx, setOpenIdx] = useState(0)

  return (
    <div className={styles.list}>
      {items.map((item, idx) => {
        const isOpen = openIdx === idx
        return (
          <div key={idx} className={`${styles.item} ${isOpen ? styles.open : ''}`}>
            <button
              type="button"
              className={styles.trigger}
              onClick={() => setOpenIdx(isOpen ? -1 : idx)}
              aria-expanded={isOpen}
            >
              <span>{item.q}</span>
              <FaChevronDown
                size={14}
                className={`${styles.chevron} ${isOpen ? styles.chevronOpen : ''}`}
              />
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  className={styles.bodyWrap}
                >
                  <p className={styles.answer}>{item.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )
      })}
    </div>
  )
}
