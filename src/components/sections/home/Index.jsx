'use client'

import { useEffect, useState } from 'react'
import DesktopHero from './DeskTopHero'
import MobileHero from './MobileHero'

export default function Home() {
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    // SSR/CSR 안전 처리
    const mq = window.matchMedia('(max-width: 767px)')

    const update = () => setIsMobile(mq.matches)
    update()

    // 구형 Safari 대응: addEventListener 없을 수 있음
    if (mq.addEventListener) mq.addEventListener('change', update)
    else mq.addListener(update)

    return () => {
      if (mq.removeEventListener) mq.removeEventListener('change', update)
      else mq.removeListener(update)
    }
  }, [])

  return isMobile ? <MobileHero /> : <DesktopHero />
}
