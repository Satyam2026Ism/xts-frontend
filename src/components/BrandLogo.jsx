import styles from './BrandLogo.module.css'

export default function BrandLogo({ size = 'nav' }) {
  const isFooter = size === 'footer'
  return (
    <span className={`${styles.brand} ${isFooter ? styles.footer : styles.nav}`}>
      <span className={styles.emblemPill}>
        <img
          src="/assets/logos/xts-logo-icon.webp"
          alt="XTS"
          width={isFooter ? 104 : 74}
          height={isFooter ? 40 : 28}
          className={styles.emblem}
        />
      </span>
      <span className={styles.wordmark}>Xclusive Talent Solutions</span>
    </span>
  )
}
