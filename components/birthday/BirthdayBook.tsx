"use client";

import Image from "next/image";
import { useState, type KeyboardEvent, type ReactNode } from "react";
import styles from "./birthday-book.module.css";
import { useGuestMessages } from "@/components/guest-messages/GuestMessagesProvider";

function BookPage({
  className,
  label,
  isOpen,
  onTurn,
  children,
}: {
  className: string;
  label: string;
  isOpen: boolean;
  onTurn: () => void;
  children: ReactNode;
}) {
  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onTurn();
    }
  };

  return (
    <div
      className={className}
      role="button"
      tabIndex={isOpen ? 0 : -1}
      aria-label={label}
      onClick={onTurn}
      onKeyDown={handleKeyDown}
    >
      {children}
    </div>
  );
}

function FirstPage({ isOpen, onTurn }: { isOpen: boolean; onTurn: () => void }) {
  return (
    <BookPage
      className={`${styles.page} ${styles.leftPage} ${styles.clickablePage}`}
      label="Page 1. Click to close the book."
      isOpen={isOpen}
      onTurn={onTurn}
    >
      <div className={styles.noteLines} aria-label="I have something for you">
        <span>(1) i</span>
        <span>(2) have</span>
        <span>(3) something</span>
        <span>(4) for you!</span>
      </div>
    </BookPage>
  );
}

function SecondPage({ isOpen, onTurn }: { isOpen: boolean; onTurn: () => void }) {
  return (
    <BookPage
      className={`${styles.page} ${styles.rightPage} ${styles.clickablePage}`}
      label="Page 2. Click to turn to pages 3 and 4."
      isOpen={isOpen}
      onTurn={onTurn}
    >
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
    </BookPage>
  );
}

function ThirdPage({ isOpen, onTurn }: { isOpen: boolean; onTurn: () => void }) {
  return (
    <BookPage
      className={`${styles.page} ${styles.childhoodPage} ${styles.clickablePage}`}
      label="Page 3. Click to return to pages 1 and 2."
      isOpen={isOpen}
      onTurn={onTurn}
    >
      <div className={styles.childhoodLayout}>
        <figure className={styles.childhoodFigure}>
          <div className={styles.childhoodPhotoFrame}>
            <Image
              src="/images/childhood.jpeg"
              alt="Foto masa kecil Ahimsa Jenar"
              width={640}
              height={960}
              className={styles.childhoodPhoto}
            />
            <span className={styles.partyHat} role="img" aria-label="Topi ulang tahun bertuliskan 22">
              <span>22</span>
            </span>
          </div>
          <figcaption className={styles.childhoodCaption}>
            <span className={styles.childhoodName}>
              <span>Ahimsa Jenar</span>
              <span>Bramsaifstyo Kusuma</span>
            </span>
            <time dateTime="2004-12-03">03-12-2004</time>
          </figcaption>
        </figure>
      </div>
    </BookPage>
  );
}

function FourthPage({ isOpen, onTurn }: { isOpen: boolean; onTurn: () => void }) {
  return (
    <BookPage
      className={`${styles.page} ${styles.linedPage} ${styles.loveListPage} ${styles.clickablePage}`}
      label="Page 4. Click to turn to pages 5 and 6."
      isOpen={isOpen}
      onTurn={onTurn}
    >
      <div className={styles.loveListContent}>
        <h2 className={styles.loveHeading}>22 Things I Love About You</h2>
        <ol className={styles.loveList} aria-label="22 spaces for reasons I love you">
          {Array.from({ length: 22 }, (_, index) => index + 1).map((number) => (
            <li key={number}>
              <span className={styles.loveNumber}>{String(number).padStart(2, "0")}.</span>
            </li>
          ))}
        </ol>
      </div>
    </BookPage>
  );
}

function FifthPage({ isOpen, onTurn }: { isOpen: boolean; onTurn: () => void }) {
  const photos = [
    "/images/1.jpeg",
    "/images/2.jpeg",
    "/images/3%20(2).jpeg",
  ];

  return (
    <BookPage
      className={`${styles.page} ${styles.memoryPage} ${styles.clickablePage}`}
      label="Page 5. Click to return to pages 3 and 4."
      isOpen={isOpen}
      onTurn={onTurn}
    >
      <div className={styles.memoryGallery}>
        {photos.map((src, index) => (
          <div className={styles.memoryPhotoFrame} key={src}>
            <Image
              src={src}
              alt={`Kenangan bersama, foto ${index + 1}`}
              width={1280}
              height={960}
              className={styles.memoryPhoto}
            />
          </div>
        ))}
        <p className={styles.memoryMessage}>I hope your day is as amazing as you are.</p>
      </div>
    </BookPage>
  );
}

function SixthPage({ isOpen, onTurn }: { isOpen: boolean; onTurn: () => void }) {
  return (
    <BookPage
      className={`${styles.page} ${styles.acePage} ${styles.clickablePage}`}
      label="Page 6. Click to turn to the guest-message pages."
      isOpen={isOpen}
      onTurn={onTurn}
    >
      <div className={styles.aceCard} aria-label="Ace of hearts keepsake card">
        <span className={styles.aceCorner} aria-hidden="true"><span>A</span><span>♥</span></span>
        <Image
          src="/images/kartu.jpeg"
          alt="Foto pasangan di dalam kartu As hati"
          width={1280}
          height={853}
          className={styles.acePhoto}
        />
        <span className={`${styles.aceCorner} ${styles.aceBottomCorner}`} aria-hidden="true">
          <span>A</span><span>♥</span>
        </span>
      </div>
    </BookPage>
  );
}

function GuestMessagePage({
  isOpen,
  onTurn,
  message,
  pageNumber,
  side,
}: {
  isOpen: boolean;
  onTurn: () => void;
  message: string;
  pageNumber: number;
  side: "left" | "right";
}) {
  return (
    <BookPage
      className={`${styles.page} ${styles.guestMessagePage} ${side === "left" ? styles.guestMessageLeft : styles.guestMessageRight} ${styles.clickablePage}`}
      label={`Lembar ucapan ${pageNumber}. Klik untuk berpindah halaman.`}
      isOpen={isOpen}
      onTurn={onTurn}
    >
      <article className={styles.guestMessageContent}>
        <p className={styles.guestMessageKicker}>A slice for Tiyo</p>
        <p className={styles.guestMessageText}>{message}</p>
      </article>
    </BookPage>
  );
}

export default function BirthdayBook() {
  const [isOpen, setIsOpen] = useState(false);
  const [spreadIndex, setSpreadIndex] = useState(0);
  const { messages } = useGuestMessages();
  const guestMessages = messages;
  const totalSpreads = 3 + Math.ceil(guestMessages.length / 2);

  const closeOrOpenBook = () => {
    if (isOpen) setSpreadIndex(0);
    setIsOpen((current) => !current);
  };

  const turnPage = (side: "left" | "right") => {
    if (side === "right") {
      setSpreadIndex((current) => Math.min(current + 1, totalSpreads - 1));
      return;
    }
    if (spreadIndex === 0) {
      setIsOpen(false);
      return;
    }
    setSpreadIndex((current) => current - 1);
  };

  return (
    <section className={styles.experience} aria-label="Birthday keepsake book">
      <h1 className={styles.visuallyHidden}>With all my Love</h1>
      <p className={styles.instruction}>
        {isOpen ? "Click a page to turn it" : "Click the cover to open"}
      </p>

      <div className={styles.stage}>
        <div className={`${styles.book} ${isOpen ? styles.open : styles.closed}`}>
          <div
            className={styles.spread}
            id="birthday-book-pages"
            aria-hidden={!isOpen}
          >
            {spreadIndex === 0 ? (
              <>
                <FirstPage isOpen={isOpen} onTurn={() => turnPage("left")} />
                <SecondPage isOpen={isOpen} onTurn={() => turnPage("right")} />
              </>
            ) : spreadIndex === 1 ? (
              <>
                <ThirdPage isOpen={isOpen} onTurn={() => turnPage("left")} />
                <FourthPage isOpen={isOpen} onTurn={() => turnPage("right")} />
              </>
            ) : spreadIndex === 2 ? (
              <>
                <FifthPage isOpen={isOpen} onTurn={() => turnPage("left")} />
                <SixthPage isOpen={isOpen} onTurn={() => turnPage("right")} />
              </>
            ) : (
              <>
                {guestMessages[(spreadIndex - 3) * 2] ? (
                  <GuestMessagePage
                    isOpen={isOpen}
                    onTurn={() => turnPage("left")}
                    message={guestMessages[(spreadIndex - 3) * 2].content}
                    pageNumber={(spreadIndex - 3) * 2 + 7}
                    side="left"
                  />
                ) : (
                  <div className={`${styles.page} ${styles.guestMessagePage}`} aria-hidden="true" />
                )}
                {guestMessages[(spreadIndex - 3) * 2 + 1] ? (
                  <GuestMessagePage
                    isOpen={isOpen}
                    onTurn={() => turnPage("right")}
                    message={guestMessages[(spreadIndex - 3) * 2 + 1].content}
                    pageNumber={(spreadIndex - 3) * 2 + 8}
                    side="right"
                  />
                ) : (
                  <div className={`${styles.page} ${styles.guestMessagePage}`} aria-hidden="true" />
                )}
              </>
            )}
          </div>

          <div className={styles.spine} aria-hidden="true" />

          <button
            className={styles.cover}
            type="button"
            aria-label={isOpen ? "Close the birthday book" : "Open the birthday book"}
            aria-expanded={isOpen}
            aria-controls="birthday-book-pages"
            onClick={closeOrOpenBook}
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

      <div className={styles.music}>
        <p className={styles.musicTitle}>Berhasil <span>— Perunggu</span></p>
        <audio
          className={styles.musicPlayer}
          src="/sounds/Perunggu%20-%20Berhasil%20%28Official%20Lyric%20Video%29.mp3"
          controls
          autoPlay
          loop
          preload="auto"
          aria-label="Berhasil oleh Perunggu, diputar berulang"
        />
      </div>
    </section>
  );
}
