"use client";

import Image from "next/image";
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
            <div className={`${styles.page} ${styles.leftPage}`} />
            <div className={`${styles.page} ${styles.rightPage}`} />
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
              <span className={styles.titleLockup}>
                <span className={styles.dear}>Dear</span>
                <span className={styles.name}>Ahimsa Jenar</span>
              </span>
              <Image
                src="/images/birthday-cover-photo.jpeg"
                alt="Foto kenangan di sampul buku ulang tahun"
                width={960}
                height={1280}
                className={styles.coverPhoto}
              />
            </span>
            <span className={styles.coverInside} aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
