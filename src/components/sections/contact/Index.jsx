"use client";

import ContactForm from "./ContactForm";
import styles from "./Contact.module.scss";

export default function Contact() {
  return (
    <section id="contact" className={styles.contact}>
      <div className={styles.inner}>
        {/* title */}
        <div className={styles.titleWrap}>
          <h2 className={styles.title}>
            <span className={styles.cornerDots} aria-hidden="true" />
            contact
          </h2>
        </div>

        <div className={styles.card}>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
