import { Link } from 'react-router-dom'
import { FaArrowRight, FaCompass } from 'react-icons/fa'
import SeoHead from '../components/SeoHead'
import styles from './NotFound.module.css'

export default function NotFound() {
  return (
    <>
      <SeoHead
        title="Page Not Found"
        description="The page you requested could not be found on Xclusive Talent Solutions."
        path="/404"
      />
      <section className={styles.wrap}>
        <div className="container">
          <div className={styles.card}>
            <span className={styles.icon}><FaCompass size={28} /></span>
            <span className="eyebrow">404 — Page Not Found</span>
            <h1>We couldn&rsquo;t find that page</h1>
            <p>
              The link may have moved or been mistyped. Jump back to our main portal
              or explore open mandates and hiring services below.
            </p>
            <div className={styles.actions}>
              <Link to="/" className="btn btn-primary">
                Back to Home <FaArrowRight size={12} />
              </Link>
              <Link to="/jobs" className="btn btn-outline">Browse Open Roles</Link>
              <Link to="/hire" className="btn btn-outline">Hire Talent</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
