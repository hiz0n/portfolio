"use client";

import Link from "next/link";
import Image from "next/image";
import styles from "./ProjectCard.module.scss";

export default function ProjectCard({ item }) {
  const { title, thumb, desc, tags, stack, liveUrl, repoUrl, type, period } = item;

  const typeLabel = type === "works" ? "WORKS" : "CLONE";

  return (
    <article className={styles.card}>
      <div className={styles.thumb}>
        <Image
          src={thumb}
          alt={`${title} thumbnail`}
          fill
          className={styles.thumbImg}
          sizes="(max-width: 767px) 100vw,
                 (max-width: 1023px) 50vw,
                 33vw"
          priority={false}
        />

        <div className={styles.overlay}>
          <div className={styles.btnRow}>
            {liveUrl && (
              <Link className={styles.btn} href={liveUrl} target="_blank" rel="noreferrer">
                Live
              </Link>
            )}

            {repoUrl && (
              <Link className={styles.btnGhost} href={repoUrl} target="_blank" rel="noreferrer">
                GitHub
              </Link>
            )}
          </div>
        </div>

        <div className={styles.chip} data-type={type}>
          {typeLabel}
        </div>
      </div>

      <div className={styles.body}>
        <div className={styles.metaRow}>
          {period && <span className={styles.period}>{period}</span>}
        </div>

        <h3 className={styles.name}>{title}</h3>
        <p className={styles.desc}>{desc}</p>

        {!!stack?.length && (
          <div className={styles.stackRow}>
            {stack.map((s) => (
              <span key={s} className={styles.stack}>
                {s}
              </span>
            ))}
          </div>
        )}

        {!!tags?.length && (
          <div className={styles.tagRow}>
            {tags.map((t) => (
              <span key={t} className={styles.tag}>
                {t}
              </span>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}
