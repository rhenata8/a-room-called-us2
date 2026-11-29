"use client";

import Image from "next/image";
import { useState } from "react";
import styles from "./birthday-book.module.css";

export default function BirthdayBook() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section className={styles.experience} aria-label="Birthday keepsake book">
      <h1 className={styles.visuallyHidden}>With all my Love</h1>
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
              <span className={styles.coverWithAll}>
                <span className={styles.coverScript}>With</span>
                <span className={styles.coverPlain}>all</span>
              </span>
              <Image
                src="/images/birthday-cover-photo.jpeg"
                alt="Foto kenangan di sampul buku ulang tahun"
                width={960}
                height={1280}
                className={styles.coverPhoto}
              />
              <span className={styles.coverStars} aria-hidden="true">
                <span>✦</span>
                <span>✧</span>
                <span>✦</span>
              </span>
              <span className={styles.coverSprig} aria-hidden="true">
                <svg viewBox="0 0 48 64" focusable="false">
                  <path d="M8 59C18 46 23 34 39 11" />
                  <path d="M18 44C9 44 6 39 7 33c7 0 12 3 11 11Z" />
                  <path d="M24 34C24 26 29 22 36 22c0 7-4 12-12 12Z" />
                  <path d="M31 22C23 20 21 15 23 9c7 2 11 6 8 13Z" />
                  <path d="M13 51C13 44 17 40 23 39c0 6-3 10-10 12Z" />
                </svg>
              </span>
              <span className={styles.coverMyLove}>
                <span className={styles.coverPlain}>my</span>
                <span className={styles.coverScript}>Love</span>
              </span>
            </span>
            <span className={styles.coverInside} aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
