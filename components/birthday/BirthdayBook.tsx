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
            <div className={`${styles.page} ${styles.leftPage}`}>
              <div className={styles.noteLines} aria-label="I have something for you">
                <span>(1) i</span>
                <span>(2) have</span>
                <span>(3) something</span>
                <span>(4) for you!</span>
              </div>
            </div>
            <div className={`${styles.page} ${styles.rightPage}`}>
              <div className={styles.calendar} aria-label="Calendar with the birthday on the 3rd">
                <div className={styles.calendarCell}><span>1</span></div>
                <div className={styles.calendarCell}><span>2</span></div>
                <div className={styles.calendarCell}><span>4</span></div>
                <div className={styles.calendarCell}><span>5</span></div>
                <div className={`${styles.calendarCell} ${styles.birthdayCell}`}>
                  <span className={styles.birthdayDate}>3</span>
                  <svg className={styles.cake} viewBox="0 0 180 130" role="img" aria-label="Birthday cake with a candle">
                    <g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3">
                      <path d="M77 25c-2-11 2-17 5-22 4 6 7 12 4 22" />
                      <path d="M49 43c0-9 15-15 39-15s39 6 39 15-17 13-39 13-39-4-39-13Z" />
                      <path d="M50 44v21c0 9 17 14 38 14s38-5 38-14V44" />
                      <path d="M50 48c8 8 15-7 23 0s15 7 23 0 15 7 23 0 7 2 7 2" />
                      <path d="M35 82c0-8 24-14 53-14s53 6 53 14v19c0 10-24 17-53 17s-53-7-53-17V82Z" />
                      <path d="M35 85c11 10 20-9 31 0s20 10 31 0 20 10 31 0 13 2 13 2" />
                      <path d="M28 102c-14 4-17 13-9 17 20 10 119 9 141-1 9-4 4-14-9-17" />
                      <path d="M76 6c-3 5-3 9 0 12m14-12c3 5 3 9 0 12" />
                    </g>
                    <path d="M84 3c-5 6 5 8 0 14" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="2" />
                  </svg>
                  <span className={styles.birthdayMessage}>It’s his<br />birthday!</span>
                  <span className={styles.heart} aria-hidden="true">♥</span>
                </div>
                <div className={styles.calendarCell}><span>6</span></div>
                <div className={styles.calendarCell}><span>7</span></div>
                <div className={styles.calendarCell}><span>8</span></div>
                <div className={styles.calendarCell}><span>9</span></div>
              </div>
            </div>
          </div>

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

      {isOpen && (
        <div className={styles.music}>
          <p className={styles.musicTitle}>Berhasil <span>— Perunggu</span></p>
          <iframe
            className={styles.musicPlayer}
            src="https://www.youtube-nocookie.com/embed/9FL5BfV3zVk?autoplay=1&playsinline=1&rel=0"
            title="Perunggu - Berhasil (Official Lyric Video)"
            allow="autoplay; encrypted-media; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </div>
      )}
    </section>
  );
}
