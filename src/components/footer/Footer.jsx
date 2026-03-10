"use client";

import styles from "./Footer.module.scss";

export default function Footer() {
  return (
    <div className={styles.footer} aria-label="footer">
      <div className={styles.inner}>
        <p className={styles.left}>
          <span className={styles.label}>email</span>
          <a className={styles.value} href="mailto:huijeong1150@gmail.com">
            huijeong1150@gmail.com
          </a>
        </p>

        <p className={styles.right}>&copy;2026 HAHUIJEONG. All Rights Reserved.</p>
      </div>
    </div>
  );
}
