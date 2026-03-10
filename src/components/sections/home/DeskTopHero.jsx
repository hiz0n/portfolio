'use client'

import { useEffect } from 'react'
import HeroLine from './heroLine/HeroLine'
import { motion, useAnimation } from 'framer-motion'
import styles from './Home.module.scss'
import Switch from '../../assets/home/Switch'
import NoiseCircle from '../../assets/home/NoiseCircle'

export default function DesktopHero() {
  const structuredCtrl = useAnimation()
  const arrowCtrl = useAnimation()
  const switchCtrl = useAnimation()
  const codeCtrl = useAnimation()
  const noiseSecondCtrl = useAnimation()
  const noiseThirdCtrl = useAnimation()
  const uxCtrl = useAnimation()

  useEffect(() => {
    const run = async () => {
      await structuredCtrl.start('show')
      await arrowCtrl.start('show')
      await switchCtrl.start('show')
      await codeCtrl.start('show')
      await noiseSecondCtrl.start('show')
      await noiseThirdCtrl.start('show')
      await uxCtrl.start('show')
    }
    run()
  }, [])

  /* ───────── STRUCTURED ───────── */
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

  /* ───────── ARROW ───────── */
  const arrowVariant = {
    hidden: { opacity: 0, rotate: -180 },
    show: {
      opacity: 1,
      rotate: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  }

  /* ───────── SWITCH ───────── */
  const switchVariant = {
    hidden: { opacity: 0, scale: 0.9 },
    show: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.4, ease: 'easeOut' },
    },
  }

  /* ───────── CODE ───────── */
  const codeContainer = {
    hidden: {},
    show: { transition: { staggerChildren: 0.08 } },
  }

  const codeText = {
    hidden: { opacity: 0, x: '0.4em' },
    show: {
      opacity: 1,
      x: ['0.4em', '-0.06em', '0em'],
      transition: {
        duration: 0.6,
        times: [0, 0.7, 1],
        ease: [0.25, 0.8, 0.25, 1],
      },
    },
  }

  const codePort = {
    hidden: { opacity: 0, x: '0.25em' },
    show: {
      opacity: 1,
      x: ['0.25em', '-0.04em', '0em'],
      transition: {
        duration: 0.55,
        delay: 0.05,
        times: [0, 0.75, 1],
        ease: [0.25, 0.8, 0.25, 1],
      },
    },
  }

  /* ───────── NOISE CIRCLE ───────── */
  const noiseVariant = {
    hidden: { opacity: 0, scale: 0.6 },
    show: {
      opacity: 1,
      scale: [0.6, 1.05, 1],
      transition: { duration: 0.9, ease: 'easeOut' },
    },
  }

  /* ───────── UX TEXT ───────── */
  const uxVariant = {
    hidden: { opacity: 0, filter: 'blur(12px)' },
    show: {
      opacity: 1,
      filter: 'blur(0px)',
      transition: { duration: 1, ease: 'easeOut' },
    },
  }

  return (
    <section className={styles.home} id="home">
      <div className={styles.inner}>
        {/* STRUCTURED */}
        <HeroLine align="left" full>
          <div className={styles.heroSpread}>
            <motion.p variants={structuredContainer} initial="hidden" animate={structuredCtrl}>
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

            <div className={styles.rightGroup}>
              <motion.div
                className={styles.circle}
                variants={arrowVariant}
                initial="hidden"
                animate={arrowCtrl}
              >
                <div className={styles.arrowRight}>
                  <div />
                </div>
              </motion.div>

              <motion.div
                className={styles.switchWrap}
                variants={switchVariant}
                initial="hidden"
                animate={switchCtrl}
              >
                <Switch />
              </motion.div>
            </div>
          </div>
        </HeroLine>

        {/* CODE */}
        <HeroLine
          deco={
            <motion.div
              className={styles.noiseLeft}
              variants={noiseVariant}
              initial="hidden"
              animate={noiseSecondCtrl}
            >
              <NoiseCircle size={180} color="#ffffff" />
            </motion.div>
          }
        >
          <motion.div
            className={styles.codeWrap}
            variants={codeContainer}
            initial="hidden"
            animate={codeCtrl}
          >
            <motion.p className={styles.acColor} variants={codeText}>
              CODE
            </motion.p>

            <motion.div className={styles.port} variants={codePort} />
          </motion.div>
        </HeroLine>

        {/* FOR BETTER UX */}
        <HeroLine
          deco={
            <motion.div
              className={styles.noiseFarLeft}
              variants={noiseVariant}
              initial="hidden"
              animate={noiseThirdCtrl}
            >
              <NoiseCircle size={180} color="#ffffff" />
            </motion.div>
          }
        >
          <motion.div
          className={styles.uxRow}
          variants={noiseVariant}
          initial="hidden"
          animate={noiseThirdCtrl}
        >
          <div className={styles.blueCircle} />
        </motion.div>
          <motion.p variants={uxVariant} initial="hidden" animate={uxCtrl}>
            FOR BETTER <span className={styles.acColor}>UX</span>
          </motion.p>
        </HeroLine>
      </div>
    </section>
  )
}
