"use client";

import "@/styles/_colors.scss";

import { useEffect, useRef } from "react";
import Header from "@/components/header/Header";
import Home from "@/components/sections/home/Index";
import About from "@/components/sections/about/Index";
import Projects from "@/components/sections/projects/Index";
import Contact from "@/components/sections/contact/Index";
import Footer from "@/components/footer/Footer";
import FixedBackground from "@/components/background/FixedBackground";
import styles from "./page.module.scss";

export default function Page() {
  const lockRef = useRef(false);

  useEffect(() => {
    const mainEl = document.querySelector("main");
    if (!mainEl) return;

    const homeEl = document.getElementById("home");
    const aboutEl = document.getElementById("about");
    if (!homeEl || !aboutEl) return;

    // ====== 커스텀 스크롤 애니메이션 ======
    const easeInOutCubic = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

    const animateScrollTop = (to, duration = 900) => {
      const from = mainEl.scrollTop;
      const start = performance.now();

      lockRef.current = true;

      const tick = (now) => {
        const elapsed = now - start;
        const t = Math.min(1, elapsed / duration);
        const eased = easeInOutCubic(t);

        mainEl.scrollTop = from + (to - from) * eased;

        if (t < 1) {
          requestAnimationFrame(tick);
        } else {
          // 스크롤 끝나고 살짝 여유 후 잠금 해제
          window.setTimeout(() => {
            lockRef.current = false;
          }, 120);
        }
      };

      requestAnimationFrame(tick);
    };

    const homeTop = () => 0;
    const aboutTop = () => aboutEl.offsetTop; // main 내부 기준

    // 홈 구간 판별 (Home이 1페이지 높이)
    const isInHome = () => {
      const h = homeEl.offsetHeight;
      return mainEl.scrollTop < h - 2;
    };

    // About 최상단 근처 판별
    const isAtAboutTop = () => {
      const aTop = aboutTop();
      return Math.abs(mainEl.scrollTop - aTop) < 4;
    };

    // ====== Wheel: Home <-> About 양방향 스냅 ======
    const onWheel = (e) => {
      if (lockRef.current) return;

      // Home에서 아래로 -> About
      if (isInHome() && e.deltaY > 0) {
        e.preventDefault();
        animateScrollTop(aboutTop(), 950); // ✅ 느리게/부드럽게
        return;
      }

      // About 상단에서 위로 -> Home
      if (isAtAboutTop() && e.deltaY < 0) {
        e.preventDefault();
        animateScrollTop(homeTop(), 950); // ✅ 동일한 속도/감도
        return;
      }
    };

    // ====== Touch: 모바일 양방향 스냅 ======
    let startY = 0;
    const onTouchStart = (e) => {
      startY = e.touches[0].clientY;
    };

    const onTouchMove = (e) => {
      if (lockRef.current) return;

      const dy = startY - e.touches[0].clientY; // +면 위로 스와이프(아래로 스크롤)
      // 민감도(“살짝만” 스와이프) 조절 값
      const THRESH = 12;

      // Home에서 위로 스와이프 -> About
      if (isInHome() && dy > THRESH) {
        e.preventDefault();
        animateScrollTop(aboutTop(), 1000);
        return;
      }

      // About 상단에서 아래로 스와이프(= dy 음수) -> Home
      if (isAtAboutTop() && dy < -THRESH) {
        e.preventDefault();
        animateScrollTop(homeTop(), 1000);
        return;
      }
    };

    mainEl.addEventListener("wheel", onWheel, { passive: false });
    mainEl.addEventListener("touchstart", onTouchStart, { passive: true });
    mainEl.addEventListener("touchmove", onTouchMove, { passive: false });

    return () => {
      mainEl.removeEventListener("wheel", onWheel);
      mainEl.removeEventListener("touchstart", onTouchStart);
      mainEl.removeEventListener("touchmove", onTouchMove);
    };
  }, []);

  return (
    <>
      <FixedBackground />
      <Header />

      <main className={styles.main}>
        <Home />
        <About />
        <Projects />
        <Contact />
        <Footer />
      </main>
    </>
  );
}
