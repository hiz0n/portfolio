'use client'
import styles from './HeroLine.module.scss'

export default function HeroLine({ children, deco, align = 'right', full = false, }) {
  return (
    <div className={`${styles.line} ${styles[align]} ${full ? styles.full : ''}`}>
      {deco && <div className={styles.deco}>{deco}</div>}
      <div className={styles.content}>{children}</div>
    </div>
  )
}
