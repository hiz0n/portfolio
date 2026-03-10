"use client";

import { useEffect, useState } from "react";
import styles from "./Header.module.scss";
import Image from "next/image";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState("home");

  const items = [
    { id: "home", label: "home" },
    { id: "about", label: "about" },
    { id: "projects", label: "projects" },
    { id: "contact", label: "contact" },
  ];

  useEffect(() => {
    const mainEl = document.querySelector("main");
    if (!mainEl) return;

    if (open) {
      mainEl.style.overflow = "hidden";
      mainEl.style.opacity = "0";
      mainEl.style.pointerEvents = "none";
    } else {
      mainEl.style.overflow = "auto";
      mainEl.style.opacity = "1";
      mainEl.style.pointerEvents = "auto";
    }

    return () => {
      mainEl.style.overflow = "auto";
      mainEl.style.opacity = "1";
      mainEl.style.pointerEvents = "auto";
    };
  }, [open]);

  // ESC로 닫기
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") setOpen(false);
    };

    if (open) window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  // 현재 main 스크롤 위치 기준으로 active 메뉴 갱신
  useEffect(() => {
    const mainEl = document.querySelector("main");
    if (!mainEl) return;

    const sections = items.map((item) => document.getElementById(item.id)).filter(Boolean);

    if (!sections.length) return;

    const updateActive = () => {
      const scrollTop = mainEl.scrollTop;
      const offset = 140;

      let current = "home";

      sections.forEach((section) => {
        if (section.offsetTop - offset <= scrollTop) {
          current = section.id;
        }
      });

      setActiveId(current);
    };

    updateActive();
    mainEl.addEventListener("scroll", updateActive);

    return () => {
      mainEl.removeEventListener("scroll", updateActive);
    };
  }, []);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (!el) return;

    el.scrollIntoView({ behavior: "smooth", block: "start" });
    setOpen(false);
  };

  const handleLogoKeyDown = (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      scrollToSection("home");
    }
  };

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <h1
          className={styles.logo}
          onClick={() => scrollToSection("home")}
          onKeyDown={handleLogoKeyDown}
          role="button"
          tabIndex={0}
        >
          <Image
            src="/images/logo.svg"
            alt="hahuijeong portfolio"
            width={77}
            height={50}
            priority
          />
        </h1>

        <nav className={styles.nav} aria-label="Primary">
          <ul>
            {items.map((item) => (
              <li
                key={item.id}
                className={activeId === item.id ? styles.active : ""}
                onClick={() => scrollToSection(item.id)}
              >
                {item.label}
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          className={styles.burger}
          aria-label="Open menu"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span className={styles.burgerIcon} data-open={open ? "true" : "false"}>
            <i />
            <i />
            <i />
          </span>
        </button>
      </div>

      {open && (
        <div className={styles.mobileOverlay} onClick={() => setOpen(false)}>
          <div
            id="mobile-menu"
            className={styles.mobilePanel}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            onClick={(e) => e.stopPropagation()}
          >
            <div className={styles.mobileList}>
              {items.map((it) => (
                <button
                  key={it.id}
                  type="button"
                  className={`${styles.mobileItem} ${
                    activeId === it.id ? styles.mobileActive : ""
                  }`}
                  onClick={() => scrollToSection(it.id)}
                >
                  <span>{it.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
