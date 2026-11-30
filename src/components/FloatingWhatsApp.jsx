import { FaWhatsapp } from 'react-icons/fa'
import styles from './FloatingWhatsApp.module.css'

export default function FloatingWhatsApp() {
  return (
    <a
      href="https://wa.me/918105974986"
      target="_blank"
      rel="noreferrer"
      className={styles.fab}
      aria-label="Chat with Xclusive Talent Solutions on WhatsApp"
      title="Chat on WhatsApp"
    >
      <span className={styles.pulse} aria-hidden="true" />
      <FaWhatsapp size={28} />
    </a>
  )
}
