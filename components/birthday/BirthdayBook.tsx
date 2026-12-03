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
  hasInteractiveContent = false,
}: {
  className: string;
  label: string;
  isOpen: boolean;
  onTurn: () => void;
  children: ReactNode;
  hasInteractiveContent?: boolean;
}) {
  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.target !== event.currentTarget) return;
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onTurn();
    }
  };

  return (
    <div
      className={className}
      role={hasInteractiveContent ? "group" : "button"}
      tabIndex={hasInteractiveContent ? undefined : isOpen ? 0 : -1}
      aria-label={label}
      onClick={(event) => {
        if (
          hasInteractiveContent &&
          event.target instanceof Element &&
          event.target.closest("[data-page-interactive]")
        ) {
          return;
        }
        onTurn();
      }}
      onKeyDown={handleKeyDown}
    >
      {children}
      {hasInteractiveContent ? (
        <button
          className={styles.visuallyHidden}
          type="button"
          tabIndex={isOpen ? 0 : -1}
          aria-label={`Turn page: ${label}`}
          onClick={(event) => {
            event.stopPropagation();
            onTurn();
          }}
        >
          Turn page
        </button>
      ) : null}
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

const loveReasons = [
  "The way your eyes light up when you talk about things you love.",
  "Your smile, which can turn my worst day around in seconds.",
  "How safe, calm, and at home I feel whenever I am with you.",
  "Your kindness toward others, even when no one is watching.",
  "The way you listen to me with genuine attention and care.",
  "Your laugh—it is easily one of my favorite sounds in the world.",
  "How you make ordinary, quiet days feel deeply special.",
  "Your patience when things do not go according to plan.",
  "The way you understand me even when I struggle to put feelings into words.",
  "Your thoughtfulness in noticing small, everyday details about me.",
  "How you cheer me on whenever I doubt myself.",
  "Your resilience and quiet strength when facing difficult days.",
  "How comfortable silence feels when I am sitting right next to you.",
  "The way you hold my hand and make me feel truly chosen.",
  "Your sense of humor and how effortlessly you make me smile.",
  "How you inspire me to become a better version of myself.",
  "Your honesty, sincerity, and the values you live by.",
  "The way you look at me when you think I am not noticing.",
  "How you celebrate my small wins as if they were your own.",
  "Your gentle heart and the warmth you bring into my life.",
  "How easy it is to be completely myself around you.",
  "Simply who you are—just being you is more than enough.",
] as const;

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
          {loveReasons.map((reason, index) => (
            <li key={reason}>
              <span className={styles.loveNumber}>{String(index + 1).padStart(2, "0")}.</span>
              <span>{reason}</span>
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
      label="Page 6. Click to turn to pages 7 and 8."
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

function SeventhPage({ isOpen, onTurn }: { isOpen: boolean; onTurn: () => void }) {
  const photos = [
    { src: "/images/7%20(1).jpeg", width: 960, height: 1280, alt: "Kenangan Tyo dan pasangan, foto satu" },
    { src: "/images/7%20(2).jpeg", width: 1280, height: 960, alt: "Kenangan Tyo dan pasangan, foto dua" },
    { src: "/images/7%20(3).jpeg", width: 1280, height: 960, alt: "Kenangan Tyo dan pasangan, foto tiga" },
    { src: "/images/7%20(4).jpeg", width: 1280, height: 960, alt: "Kenangan Tyo dan pasangan, foto empat" },
  ];

  return (
    <BookPage
      className={`${styles.page} ${styles.seventhPage} ${styles.clickablePage}`}
      label="Page 7. Click to return to pages 5 and 6."
      isOpen={isOpen}
      onTurn={onTurn}
    >
      <div className={styles.seventhMessage}>
        <p className={styles.seventhLine}>
          May <Image src={photos[0].src} alt={photos[0].alt} width={photos[0].width} height={photos[0].height} className={styles.seventhPhoto} /> this year
        </p>
        <p className={styles.seventhLine}>
          be as kind <Image src={photos[1].src} alt={photos[1].alt} width={photos[1].width} height={photos[1].height} className={styles.seventhPhoto} /> to
        </p>
        <p className={styles.seventhLine}>
          you <Image src={photos[2].src} alt={photos[2].alt} width={photos[2].width} height={photos[2].height} className={styles.seventhPhoto} /> as you have been
        </p>
        <p className={styles.seventhLine}>
          to <Image src={photos[3].src} alt={photos[3].alt} width={photos[3].width} height={photos[3].height} className={styles.seventhPhoto} /> me.
        </p>
      </div>
    </BookPage>
  );
}

function EighthPage({ isOpen, onTurn }: { isOpen: boolean; onTurn: () => void }) {
  return (
    <BookPage
      className={`${styles.page} ${styles.eighthPage} ${styles.clickablePage}`}
      label="Page 8. Click to turn to pages 9 and 10."
      isOpen={isOpen}
      onTurn={onTurn}
    >
      <span className={`${styles.eighthStar} ${styles.eighthStarTop}`} aria-hidden="true">✦</span>
      <span className={`${styles.eighthStar} ${styles.eighthStarBottom}`} aria-hidden="true">✦</span>
      <span className={`${styles.eighthStar} ${styles.eighthStarSmall}`} aria-hidden="true">✧</span>
      <svg className={styles.loveFrame} viewBox="0 0 400 360" role="img" aria-label="Foto Tyo di dalam bingkai hati renda">
        <defs>
          <clipPath id="eighth-page-heart-window">
            <path d="M200 315C172 291 62 215 62 137c0-48 34-79 76-79 28 0 49 14 62 39 13-25 34-39 62-39 42 0 76 31 76 79 0 78-110 154-138 178Z" />
          </clipPath>
        </defs>
        <path className={styles.laceHeart} d="M200 338C164 308 35 221 35 128 35 66 78 28 130 28c31 0 55 15 70 43 15-28 39-43 70-43 52 0 95 38 95 100 0 93-129 180-165 210Z" />
        <image
          href="/images/8%20(2).jpeg"
          x="55"
          y="42"
          width="290"
          height="282"
          preserveAspectRatio="xMidYMid slice"
          clipPath="url(#eighth-page-heart-window)"
        />
        <path className={styles.laceStitch} d="M200 321C168 295 51 216 51 130 51 77 87 45 131 45c31 0 54 17 69 47 15-30 38-47 69-47 44 0 80 32 80 85 0 86-117 165-149 191Z" />
        <path className={styles.heartWindowEdge} d="M200 315C172 291 62 215 62 137c0-48 34-79 76-79 28 0 49 14 62 39 13-25 34-39 62-39 42 0 76 31 76 79 0 78-110 154-138 178Z" />
        <path className={styles.laceHeartMark} d="M200 78c-10-12-25-3-18 9l18 18 18-18c7-12-8-21-18-9Z" />
      </svg>
    </BookPage>
  );
}

function NinthPage({ isOpen, onTurn }: { isOpen: boolean; onTurn: () => void }) {
  const photos = [
    { src: "/images/9%20(1).JPG", alt: "Kenangan pasangan di dalam ruang merah" },
    { src: "/images/9%20(2).JPG", alt: "Momen kejutan lamaran" },
  ];

  return (
    <BookPage
      className={`${styles.page} ${styles.ninthPage} ${styles.clickablePage}`}
      label="Page 9. Click to return to pages 7 and 8."
      isOpen={isOpen}
      onTurn={onTurn}
    >
      <div className={styles.ninthLayout}>
        {photos.map((photo) => (
          <div className={styles.ninthPhotoFrame} key={photo.src}>
            <Image
              src={photo.src}
              alt={photo.alt}
              width={853}
              height={1280}
              className={styles.ninthPhoto}
              sizes="(max-width: 640px) 42vw, 380px"
            />
          </div>
        ))}
        <p className={styles.ninthMessage}>
          May you never doubt your worth, your light, or how deeply you are loved.
        </p>
      </div>
    </BookPage>
  );
}

function TenthPage({ isOpen, onTurn }: { isOpen: boolean; onTurn: () => void }) {
  const twoShape = ["H", "B", "D", "", "", "H", "", "B", "", "D", "", "", "H", "B", "D"];

  return (
    <BookPage
      className={`${styles.page} ${styles.tenthPage} ${styles.clickablePage}`}
      label="Page 10. Click to turn to pages 11 and 12."
      isOpen={isOpen}
      onTurn={onTurn}
    >
      <div className={styles.tenthLayout}>
        <div className={styles.tenthHeadings} aria-hidden="true">
          <span>Happiest</span>
          <span>Birthday</span>
        </div>
        <div
          className={styles.ageTwentyTwo}
          role="img"
          aria-label="Angka 22 tersusun dari bulatan huruf H, B, dan D"
        >
          {Array.from({ length: 2 }, (_, digitIndex) => (
            <div className={styles.hbdDigit} key={digitIndex} aria-hidden="true">
              {twoShape.map((letter, index) => (
                <span
                  className={letter ? styles.hbdCircle : styles.hbdSpacer}
                  key={`${digitIndex}-${index}`}
                >
                  {letter}
                </span>
              ))}
            </div>
          ))}
        </div>
        <div className={styles.tenthFootnote}>
          <span>Happy Birthday my dear</span>
          <span>Happy Birthday my dear</span>
          <span>Happy Birthday my dear</span>
        </div>
      </div>
    </BookPage>
  );
}

function EleventhPage({ isOpen, onTurn }: { isOpen: boolean; onTurn: () => void }) {
  return (
    <BookPage
      className={`${styles.page} ${styles.eleventhPage} ${styles.clickablePage}`}
      label="Page 11. Click to return to pages 9 and 10."
      isOpen={isOpen}
      onTurn={onTurn}
    >
      <div className={styles.eleventhLace} aria-hidden="true">
        <svg viewBox="0 0 400 520" focusable="false">
          <ellipse className={styles.eleventhLaceBeads} cx="200" cy="260" rx="174" ry="230" />
          <ellipse className={styles.eleventhLaceRing} cx="200" cy="260" rx="158" ry="214" />
          <ellipse className={styles.eleventhLaceStitch} cx="200" cy="260" rx="145" ry="201" />
        </svg>
      </div>
      <p className={styles.eleventhMessage}>
        <span>May you always</span>
        <span>find comfort and strength</span>
        <span>even on your heaviest days.</span>
      </p>
    </BookPage>
  );
}

function TwelfthPage({ isOpen, onTurn }: { isOpen: boolean; onTurn: () => void }) {
  return (
    <BookPage
      className={`${styles.page} ${styles.twelfthPage} ${styles.clickablePage}`}
      label="Page 12. Click to continue to guest messages."
      isOpen={isOpen}
      onTurn={onTurn}
    >
      <Image
        src="/images/11%20(2).jpeg"
        alt="Foto kenangan pasangan sebagai latar halaman rumah"
        width={960}
        height={1280}
        className={styles.twelfthBackground}
        sizes="(max-width: 640px) 48vw, 450px"
      />
      <div className={styles.twelfthShade} aria-hidden="true" />
      <svg className={styles.twelfthHouse} viewBox="0 0 420 390" role="img" aria-label="Rumah berwarna merah marun">
        <path d="M210 18 398 165h-46v188a16 16 0 0 1-16 16H84a16 16 0 0 1-16-16V165H22L210 18Z" fill="currentColor" />
        <rect x="104" y="208" width="66" height="68" rx="3" fill="#f5ead7" opacity=".88" />
        <rect x="186" y="208" width="66" height="68" rx="3" fill="#f5ead7" opacity=".88" />
        <rect x="278" y="222" width="58" height="147" rx="4" fill="#f5ead7" opacity=".82" />
      </svg>
      <p className={styles.twelfthQuote}>
        <span>There is</span>
        <strong>no place</strong>
        <span>like home.</span>
      </p>
    </BookPage>
  );
}

function ThirteenthPage({ isOpen, onTurn }: { isOpen: boolean; onTurn: () => void }) {
  const memories = [
    { src: "/images/13%20(1).JPG", alt: "Foto kenangan pasangan, foto 1", word: "I" },
    { src: "/images/13%20(2).jpg", alt: "Foto kenangan pasangan, foto 2", word: "love" },
    { src: "/images/13%20(3).jpg", alt: "Foto kenangan pasangan, foto 3", word: "you" },
  ];

  return (
    <BookPage
      className={`${styles.page} ${styles.thirteenthPage} ${styles.clickablePage}`}
      label="Page 13. Click to return to pages 11 and 12."
      isOpen={isOpen}
      onTurn={onTurn}
    >
      <div className={styles.thirteenthLayout}>
        {memories.map((memory) => (
          <div className={styles.thirteenthRow} key={memory.src}>
            <div className={styles.thirteenthPhotoFrame}>
              <Image
                src={memory.src}
                alt={memory.alt}
                width={1200}
                height={850}
                className={styles.thirteenthPhoto}
                sizes="(max-width: 640px) 30vw, 220px"
              />
            </div>
            <p className={styles.thirteenthWord}>{memory.word}</p>
          </div>
        ))}
      </div>
    </BookPage>
  );
}

function FourteenthPage({ isOpen, onTurn }: { isOpen: boolean; onTurn: () => void }) {
  const [isLetterOpen, setIsLetterOpen] = useState(false);

  return (
    <BookPage
      className={`${styles.page} ${styles.fourteenthPage} ${styles.clickablePage}`}
      label="Page 14. Click the heart seal to open the letter, or click elsewhere to turn to pages 15 and 16."
      isOpen={isOpen}
      onTurn={onTurn}
      hasInteractiveContent
    >
      <div
        className={styles.fourteenthLayout}
        onClick={(event) => {
          if (isLetterOpen) return;
          const seal = event.currentTarget.querySelector<HTMLButtonElement>("[data-envelope-seal]");
          const bounds = seal?.getBoundingClientRect();
          if (
            bounds &&
            event.clientX >= bounds.left - 6 &&
            event.clientX <= bounds.right + 6 &&
            event.clientY >= bounds.top - 6 &&
            event.clientY <= bounds.bottom + 6
          ) {
            event.stopPropagation();
            setIsLetterOpen(true);
          }
        }}
      >
        <div className={`${styles.letterEnvelope} ${isLetterOpen ? styles.letterEnvelopeOpen : ""}`}>
          <div className={styles.envelopeBack} aria-hidden="true" />
          <div
            className={`${styles.letterPaper} ${isLetterOpen ? styles.letterPaperOpen : ""}`}
            data-page-interactive
            onClick={(event) => event.stopPropagation()}
            onWheel={(event) => event.stopPropagation()}
          >
            {isLetterOpen ? (
              <button
                type="button"
                className={styles.letterCloseButton}
                data-page-interactive
                aria-label="Close the birthday letter"
                onClick={(event) => {
                  event.stopPropagation();
                  setIsLetterOpen(false);
                }}
              >
                ×
              </button>
            ) : null}
            <span className={styles.letterEyebrow}>Happy Birthday, Cintaku</span>
            <span className={styles.letterOpenHint}>
              {isLetterOpen ? "A letter for you" : "Click the heart to read"}
            </span>
            <div
              id="birthday-page-14-letter-body"
              className={styles.letterBody}
              data-page-interactive
              aria-hidden={!isLetterOpen}
            >
              <p>
                Today is one of my favorite days of the year, because its the day the world was
                gifted with u. Looking back at everything we&apos;ve shared, i find myself endlessly
                grateful, not just for the big milestones, but for the quiet, ordinary moments that
                feel extraordinary simply because i get to spend them with you.
              </p>
              <p>
                Thank you for being my safe haven, my biggest supporter, and my favorite person to
                come home to. Your kindness, patience, and the warmth you bring into my life mean
                more to me than words could ever fully capture.
              </p>
              <p>
                As you step into this new chapter, my greatest wish for you is that you feel just as
                loved, cherished, and supported as you make me feel every single day. May this new
                year of your life bring you deep peace, good health, and the fulfillment of the
                dreams you hold closest to your heart. No matter what this year holds, i promise to
                always be right here by your side, cheering you on, holding your hand, and loving
                you a little more with every passing day.
              </p>
              <p>
                Happy birthday, bub. Here is to you, to your happiness, and to many more birthdays
                together.
              </p>
              <p className={styles.letterSignoff}>
                Forever yours,<br />your pcar kecilllll eternally a princess
              </p>
            </div>
          </div>
          <div className={styles.envelopePocket} aria-hidden="true" />
        </div>
        <button
          type="button"
          className={`${styles.envelopeSeal} ${isLetterOpen ? styles.envelopeSealOpen : ""}`}
          data-page-interactive
          data-envelope-seal
          aria-expanded={isLetterOpen}
          aria-controls="birthday-page-14-letter-body"
          aria-label={isLetterOpen ? "Birthday letter is open" : "Open the birthday letter"}
          tabIndex={isOpen && !isLetterOpen ? 0 : -1}
          onClick={(event) => {
            event.stopPropagation();
            setIsLetterOpen(true);
          }}
        >
          ♥
        </button>
      </div>
    </BookPage>
  );
}

const GUEST_PAGE_MAX_CHARACTERS = 1100;
const GUEST_PAGE_MAX_LINES = 25;

function wrapGuestLine(line: string): string[] {
  const chunks: string[] = [];
  let remaining = line;

  while (remaining.length > GUEST_PAGE_MAX_CHARACTERS) {
    let splitAt = remaining.lastIndexOf(" ", GUEST_PAGE_MAX_CHARACTERS);
    if (splitAt < 1) splitAt = GUEST_PAGE_MAX_CHARACTERS;
    chunks.push(remaining.slice(0, splitAt).trimEnd());
    remaining = remaining.slice(splitAt).trimStart();
  }

  chunks.push(remaining);
  return chunks;
}

function splitGuestMessage(content: string): string[] {
  const pages: string[] = [];
  let currentLines: string[] = [];
  let currentLength = 0;

  const flushPage = () => {
    if (currentLines.length === 0) return;
    pages.push(currentLines.join("\n"));
    currentLines = [];
    currentLength = 0;
  };

  for (const sourceLine of content.split(/\r\n|\r|\n/)) {
    for (const line of wrapGuestLine(sourceLine)) {
      const nextLength = currentLength + line.length + (currentLines.length > 0 ? 1 : 0);
      if (
        currentLines.length >= GUEST_PAGE_MAX_LINES ||
        nextLength > GUEST_PAGE_MAX_CHARACTERS
      ) {
        flushPage();
      }

      currentLines.push(line);
      currentLength += line.length + (currentLines.length > 1 ? 1 : 0);
    }
  }

  flushPage();
  return pages.length > 0 ? pages : [content];
}

function GuestMessagePage({
  isOpen,
  onTurn,
  message,
  pageNumber,
  side,
  continued = false,
}: {
  isOpen: boolean;
  onTurn: () => void;
  message: string;
  pageNumber: number;
  side: "left" | "right";
  continued?: boolean;
}) {
  return (
    <BookPage
      className={`${styles.page} ${styles.guestMessagePage} ${side === "left" ? styles.guestMessageLeft : styles.guestMessageRight} ${styles.clickablePage}`}
      label={`Lembar ucapan ${pageNumber}. Klik untuk berpindah halaman.`}
      isOpen={isOpen}
      onTurn={onTurn}
    >
      <article className={styles.guestMessageContent}>
        <p className={styles.guestMessageKicker}>
          A slice for Tiyo{continued ? " · continued" : ""}
        </p>
        <p className={styles.guestMessageText}>{message}</p>
      </article>
    </BookPage>
  );
}

export default function BirthdayBook() {
  const [isOpen, setIsOpen] = useState(false);
  const [spreadIndex, setSpreadIndex] = useState(0);
  const { messages } = useGuestMessages();
  const guestMessages = messages.slice(5);
  const guestPages = guestMessages.flatMap((message) =>
    splitGuestMessage(message.content).map((content, continuationIndex) => ({
      content,
      continued: continuationIndex > 0,
    })),
  );
  const totalSpreads = 7 + Math.ceil(guestPages.length / 2);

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
            ) : spreadIndex === 3 ? (
              <>
                <SeventhPage isOpen={isOpen} onTurn={() => turnPage("left")} />
                <EighthPage isOpen={isOpen} onTurn={() => turnPage("right")} />
              </>
            ) : spreadIndex === 4 ? (
              <>
                <NinthPage isOpen={isOpen} onTurn={() => turnPage("left")} />
                <TenthPage isOpen={isOpen} onTurn={() => turnPage("right")} />
              </>
            ) : spreadIndex === 5 ? (
              <>
                <EleventhPage isOpen={isOpen} onTurn={() => turnPage("left")} />
                <TwelfthPage isOpen={isOpen} onTurn={() => turnPage("right")} />
              </>
            ) : spreadIndex === 6 ? (
              <>
                <ThirteenthPage isOpen={isOpen} onTurn={() => turnPage("left")} />
                <FourteenthPage isOpen={isOpen} onTurn={() => turnPage("right")} />
              </>
            ) : (
              <>
                {guestPages[(spreadIndex - 7) * 2] ? (
                  <GuestMessagePage
                    isOpen={isOpen}
                    onTurn={() => turnPage("left")}
                    message={guestPages[(spreadIndex - 7) * 2].content}
                    pageNumber={(spreadIndex - 7) * 2 + 20}
                    side="left"
                    continued={guestPages[(spreadIndex - 7) * 2].continued}
                  />
                ) : (
                  <div className={`${styles.page} ${styles.guestMessagePage}`} aria-hidden="true" />
                )}
                {guestPages[(spreadIndex - 7) * 2 + 1] ? (
                  <GuestMessagePage
                    isOpen={isOpen}
                    onTurn={() => turnPage("right")}
                    message={guestPages[(spreadIndex - 7) * 2 + 1].content}
                    pageNumber={(spreadIndex - 7) * 2 + 21}
                    side="right"
                    continued={guestPages[(spreadIndex - 7) * 2 + 1].continued}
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

      <audio
        className={styles.musicPlayer}
        src="/sounds/Perunggu%20-%20Berhasil%20%28Official%20Lyric%20Video%29.mp3"
        autoPlay
        loop
        preload="auto"
        aria-label="Musik latar"
      />
    </section>
  );
}
