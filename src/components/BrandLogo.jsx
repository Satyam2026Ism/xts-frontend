import styles from './BrandLogo.module.css'

export default function BrandLogo({ size = 'nav' }) {
  const isFooter = size === 'footer'
  return (
    <span className={`${styles.brand} ${isFooter ? styles.footer : styles.nav}`}>
      <img
        src="/assets/logos/xts-logo-icon.webp"
        alt="XTS"
        width={isFooter ? 92 : 76}
        height={isFooter ? 36 : 30}
        className={styles.emblem}
      />
      <span className={styles.wordmark}>Xclusive Talent Solutions</span>
    </span>
  )
}
