"use client";

import { useState } from "react";
import styles from "./birthday-book.module.css";

export default function BirthdayBook() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section className={styles.experience} aria-label="Birthday keepsake book">
      <h1 className={styles.visuallyHidden}>Dear Ahimsa Jenar</h1>
      <p className={styles.instruction}>
        {isOpen ? "The book is open" : "Click the cover to open"}
      </p>

      <div className={styles.stage}>
        <div className={`${styles.book} ${isOpen ? styles.open : styles.closed}`}>
          <div
            className={styles.spread}
            id="birthday-book-pages"
            aria-hidden={!isOpen}
          >
            <div className={`${styles.page} ${styles.leftPage}`}>
              <span className={styles.pageRule} aria-hidden="true" />
              <span className={styles.pageSeal} aria-hidden="true">✦</span>
            </div>
            <div className={`${styles.page} ${styles.rightPage}`}>
              <span className={styles.pageRule} aria-hidden="true" />
              <span className={styles.pageSeal} aria-hidden="true">✦</span>
            </div>
          </div>

          <div className={styles.pageBlock} aria-hidden="true" />
          <div className={styles.spine} aria-hidden="true" />

          <button
            className={styles.cover}
            type="button"
            aria-label={isOpen ? "Close the birthday book" : "Open the birthday book"}
            aria-expanded={isOpen}
            aria-controls="birthday-book-pages"
            onClick={() => setIsOpen((current) => !current)}
          >
            <span className={styles.coverFront}>
              <span className={styles.coverBorder} aria-hidden="true" />
              <span className={styles.titleLockup}>
                <span className={styles.dear}>Dear</span>
                <span className={styles.name}>Ahimsa Jenar</span>
              </span>
              <span className={styles.coverEmblem} aria-hidden="true">
                <span>✦</span>
              </span>
            </span>
            <span className={styles.coverInside} aria-hidden="true">
              <span className={styles.insideBorder} />
              <span className={styles.insideEmblem}>✦</span>
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
