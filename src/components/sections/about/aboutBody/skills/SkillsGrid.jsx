'use client'

import Image from 'next/image'
import styles from './SkillsGrid.module.scss'
import { skillsData } from './skills.data'

export default function SkillsGrid() {
  return (
    <section className={styles.skillsSection} aria-label="Skills">
      <h3 className={styles.skillsTitle}>skills</h3>

      <div className={styles.grid}>
        {skillsData.map((group) => (
          <div key={group.level} className={styles.groupCard}>
            <div className={styles.groupHeader}>
              <span className={styles.groupLabel}>{group.level}</span>
            </div>

            <ul className={styles.items}>
              {group.items.map((item) => (
                <li key={`${group.level}-${item.name}`} className={styles.item}>
                  <span className={styles.iconWrap}>
                    <Image
                      src={item.icon}
                      alt={item.name}
                      width={200}
                      height={200}
                      className={styles.icon}
                      priority={false}
                    />
                  </span>
                  <span className={styles.name}>{item.name}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
