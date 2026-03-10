'use client'

import { motion } from 'framer-motion'
import styles from './AboutBody.module.scss'
import SkillsPanel from './skills/SkillsPanel'
import Image from 'next/image'

export default function AboutBody() {
  return (
    <section className={styles.aboutSection} aria-label="About">
    <div className={styles.aboutBody}>
      <div className={styles.inner}>

      {/* Top copy */}
      <div className={styles.topCopyWrap}>
        <p className={styles.topCopy}>
          <span className={styles.cornerDots} aria-hidden="true"/>
          “ 더 나은 경험으로 전개하는 개발자 하희정입니다. ”
        </p>
      </div>

      {/* 2-column layout */}
      <div className={styles.grid}>
        {/* Left: Profile */}
        <div className={styles.left}>
          <ProfileStack />
        </div>

        {/* Right: Skills + intro box */}
        <div className={styles.right}>
          <SkillsPanel />
        </div>
      </div>

      </div>
    </div>
    </section>
  )
}

function ProfileStack() {
  return (
    
    <motion.div className={styles.profileStack}
      animate={{ y: [0, -10, 0]}}
      transition={{
        duration: 3,
        ease: 'easeInOut',
        repeat: Infinity,
      }}
      >
      {/* back card */}
      <div className={styles.backCard} />

      {/* front photo card */}
      <div className={styles.photoCard}>
        <div className={styles.photoInner}>
          <Image
            src="/images/profile-img.jpg"
            alt="증명사진"
            fill
            className={styles.photo}
            priority
            />
        </div>
      </div>
    </motion.div>
  )
}
