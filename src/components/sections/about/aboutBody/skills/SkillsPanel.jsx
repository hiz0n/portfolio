'use client'

import styles from './SkillsPanel.module.scss'
import SkillsGrid from './SkillsGrid'

export default function SkillsPanel() {
  return (
    <div className={styles.skillsPanel}>
      <div className={styles.introBox}>
        <p className={styles.introText}>
          저는 어떤 일을 시작하며, 먼저 "왜?"라는 질문을 던지고는 합니다. 이유를 이해하고, 그 이해를 바탕으로 사고를 확장하는 과정 속에서 보이는 것과 보이지 않는 것을 함께 설계합니다. 우연이 아닌, 이유가 있는 설계를 하는 기술자가 되고자 합니다.
        </p>
      </div>

      <SkillsGrid />
    </div>
  )
}
