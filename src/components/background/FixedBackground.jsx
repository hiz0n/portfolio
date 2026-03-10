'use client'

import styles from './FixedBackground.module.scss'

export default function FixedBackground() {
  return (
    <div className={styles.bg}>
      <div className={styles.noise} />
    </div>
  )
}
