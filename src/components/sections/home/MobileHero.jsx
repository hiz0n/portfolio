'use client'

import { useEffect, useLayoutEffect } from 'react'
import { motion, useAnimation } from 'framer-motion'
import styles from './Home.module.scss'
import Switch from '@/components/assets/home/Switch'

export default function MobileHero() {
    // 데스크탑 요소 제외 애니메이션
    const structuredCtrl = useAnimation()
    const codeCtrl = useAnimation()
    const uxCtrl = useAnimation()

    useLayoutEffect(() => {
        const run = async () => {
            // 로딩 대기
            if(document?.fonts?.ready){
                await document.fonts.ready
            }

            await structuredCtrl.start('show')
            await codeCtrl.start('show')
            await uxCtrl.start('show')
        }
        run()
    }, [])

     const structuredContainer = {
    hidden: {},
    show: { transition: { staggerChildren: 0.12 } },
  }

  const structuredChar = {
    hidden: { opacity: 0, x: '-0.5em' },
    show: {
      opacity: 1,
      x: '0em',
      transition: { duration: 0.8, ease: [0.25, 1, 0.5, 1] },
    },
  }

  /* CODE(텍스트/포트 오버슈트) - 데스크톱에서 쓰던 것 재사용 */
  const codeContainer = {
    hidden: {},
    show: { transition: { staggerChildren: 0.08 } },
  }

  const codeText = {
    hidden: { opacity: 0, x: '0.4em' },
    show: {
      opacity: 1,
      x: ['0.4em', '-0.06em', '0em'],
      transition: { duration: 0.6, times: [0, 0.7, 1], ease: [0.25, 0.8, 0.25, 1] },
    },
  }

  const codePort = {
    hidden: { opacity: 0, x: '0.25em' },
    show: {
      opacity: 1,
      x: ['0.25em', '-0.04em', '0em'],
      transition: { duration: 0.55, delay: 0.05, times: [0, 0.75, 1], ease: [0.25, 0.8, 0.25, 1] },
    },
  }

  /* UX 텍스트 */
  const uxVariant = {
    hidden: { opacity: 0, filter: 'blur(12px)' },
    show: { opacity: 1, filter: 'blur(0)', transition: { duration: 0.7, delay: 0.35, ease: 'easeOut' } },
  }

  /* Switch */
  const switchVariant = {
    hidden: { opacity: 0, scale: 0.9 },
    show: { opacity: 1, scale: 1, transition: { duration: 0.35, ease: 'easeOut' } },
  }


    return(
        <section className={styles.home} id="home">
            <div className={styles.inner}>
                
                <div className={styles.mobileHero}>
           {/* STRUCTURED */}
          <motion.p
            className={styles.mStructured}
            variants={structuredContainer}
            initial="hidden"
            animate={structuredCtrl}
          >
            {'STRUCTURED'.split('').map((char, i) => (
              <motion.span
                key={i}
                className={styles.structuredChar}
                variants={structuredChar}
              >
                {char}
              </motion.span>
            ))}
          </motion.p>

          {/* CODE + port */}
          <motion.div
            className={styles.mCodeRow}
            variants={codeContainer}
            initial="hidden"
            animate={codeCtrl}
          >
            <motion.p className={`${styles.acColor} ${styles.mCode}`} variants={codeText}>
              CODE
            </motion.p>
            <motion.div className={`${styles.port} ${styles.mPort}`} variants={codePort} />
          </motion.div>

          {/* FOR BETTER */}
          <motion.p
            className={styles.mForBetter}
            variants={uxVariant}
            initial="hidden"
            animate={uxCtrl}
          >
            FOR BETTER
          </motion.p>

          {/* UX + Switch */}
          <motion.div
            className={styles.mUxRow}
            variants={uxVariant}
            initial="hidden"
            animate={uxCtrl}
          >
            <motion.div
              className={styles.mSwitch}
              variants={switchVariant}
              initial="hidden"
              animate={uxCtrl}
            >
              <Switch />
            </motion.div>

            <div className={styles.mUxText}>
              <span className={styles.acColor}>UX</span>
            </div>
          </motion.div>
        </div>

            </div>
        </section>
)}