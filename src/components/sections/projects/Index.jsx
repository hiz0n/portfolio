// components/sections/projects/Index.jsx
"use client"

import { useMemo, useState } from "react"
import { motion } from "framer-motion"
import styles from "./Projects.module.scss"
import ProjectCard from "./ProjectCard"
import { PROJECTS } from "./projects.data"

const FILTERS = [
  { key: "all", label: "all" },
  { key: "works", label: "works" },
  { key: "clone", label: "clone" },
]

// key -> index 매핑 (pill 이동용)
const KEY_TO_INDEX = {
  all: 0,
  works: 1,
  clone: 2,
}

export default function Projects() {
  const [filter, setFilter] = useState("all")

  const filtered = useMemo(() => {
    if (filter === "all") return PROJECTS
    return PROJECTS.filter((p) => p.type === filter)
  }, [filter])

  const activeIndex = KEY_TO_INDEX[filter] ?? 0

  return (
    <section className={styles.projects} id="projects">
      <div className={styles.inner}>
        {/* title */}
        <div className={styles.titleWrap}>
          <h2 className={styles.title}>
            <span className={styles.cornerDots} aria-hidden="true" />
            projects
          </h2>
        </div>

        {/* tabs */}
        <div className={styles.tabs} role="tablist" aria-label="Project filters">
          {/* ✅ single moving background */}
          <motion.div
            className={styles.activePill}
            animate={{ x: `calc(var(--tab-w) * ${activeIndex})` }}
            transition={{ type: "spring", stiffness: 520, damping: 38 }}
          />

          {FILTERS.map((t) => {
            const isActive = filter === t.key
            return (
              <button
                key={t.key}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`${styles.tab} ${isActive ? styles.active : ""}`}
                onClick={() => setFilter(t.key)}
              >
                {t.label}
              </button>
            )
          })}
        </div>

        {/* grid */}
        <div className={styles.grid}>
          {filtered.map((p) => (
            <ProjectCard key={p.id} item={p} />
          ))}
        </div>
      </div>
    </section>
  )
}
