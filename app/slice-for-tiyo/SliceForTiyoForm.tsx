"use client";

import Image from "next/image";
import { useRef, useState, type FormEvent } from "react";
import { useGuestMessages } from "@/components/guest-messages/GuestMessagesProvider";
import styles from "./slice-for-tiyo.module.css";

const MAX_MESSAGE_LENGTH = 280;
const MAX_EXPLICIT_LINES = 8;

type Feedback = "idle" | "saving" | "success" | "failed" | "empty" | "tooManyLines";

export default function SliceForTiyoForm() {
  const { isAvailable, submitMessage } = useGuestMessages();
  const [message, setMessage] = useState("");
  const [feedback, setFeedback] = useState<Feedback>("idle");
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const lineCount = message.split(/\r\n|\r|\n/).length;
  const isSaving = feedback === "saving";
  const isInvalid = feedback === "empty" || feedback === "tooManyLines";

  const feedbackText = {
    idle: "",
    saving: "Menyimpan ucapanmu…",
    success: "Ucapanmu sudah tersimpan dan masuk ke halaman terakhir buku. Terima kasih!",
    failed: "Ucapan belum terkirim. Periksa koneksi lalu coba lagi.",
    empty: "Tulis ucapan untuk Theo sebelum mengirim.",
    tooManyLines: `Batasi ucapan menjadi ${MAX_EXPLICIT_LINES} baris atau kurang.`,
  }[feedback];

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!message.trim()) {
      setFeedback("empty");
      textareaRef.current?.focus();
      return;
    }

    if (lineCount > MAX_EXPLICIT_LINES) {
      setFeedback("tooManyLines");
      textareaRef.current?.focus();
      return;
    }

    if (!submitMessage) return;

    setFeedback("saving");
    try {
      await submitMessage(message.trim());
      setMessage("");
      setFeedback("success");
    } catch {
      setFeedback("failed");
    }
  };

  const handleChange = (value: string) => {
    setMessage(value);
    if (feedback !== "idle") setFeedback("idle");
  };

  return (
    <section className={styles.book} aria-label="Ucapan ulang tahun untuk Theo">
      <div className={styles.spread}>
        <article className={`${styles.pageSheet} ${styles.writingPage}`}>
          <form className={styles.form} onSubmit={handleSubmit} noValidate>
            <label className={styles.visuallyHidden} htmlFor="theo-message">
              Tulis ucapanmu untuk Theo
            </label>
            <textarea
              ref={textareaRef}
              id="theo-message"
              className={styles.textarea}
              name="message"
              value={message}
              onChange={(event) => handleChange(event.target.value)}
              rows={8}
              maxLength={MAX_MESSAGE_LENGTH}
              required
              aria-invalid={isInvalid || undefined}
              aria-describedby="message-guidance message-counter message-feedback"
              placeholder="Tulis ucapanmu di sini…"
            />
            <p className={styles.helper} id="message-guidance">
              Maksimal {MAX_EXPLICIT_LINES} baris. Teks akan mengikuti garis kertas.
            </p>
            <div className={styles.formFooter}>
              <p className={styles.counter} id="message-counter">
                {message.length}/{MAX_MESSAGE_LENGTH} karakter · {lineCount}/{MAX_EXPLICIT_LINES} baris
              </p>
              <button
                className={styles.submitButton}
                type="submit"
                disabled={isSaving || !isAvailable}
              >
                {isSaving ? "Mengirim…" : "Kirim ucapan"}
              </button>
            </div>
            {!isAvailable && (
              <p className={styles.storageNotice} role="status">
                Penyimpanan ucapan belum aktif. Coba lagi nanti.
              </p>
            )}
            <p
              className={`${styles.feedback} ${feedback === "success" ? styles.success : ""} ${feedback === "failed" || isInvalid ? styles.error : ""}`}
              id="message-feedback"
              aria-live={feedback === "failed" || isInvalid ? "assertive" : "polite"}
              role={feedback === "failed" || isInvalid ? "alert" : "status"}
            >
              {feedbackText}
            </p>
          </form>
        </article>

        <article className={`${styles.pageSheet} ${styles.introPage}`}>
          <div className={styles.introCopy}>
            <p className={styles.eyebrow}>Little note for a big day</p>
            <h1 className={styles.title}>
              For <span>Ahimsa Jenner<br />Bram Saisto Kusuma</span>
            </h1>
            <p className={styles.intro}>
              Tinggalkan satu ucapan kecil untuk Theo. Setelah dikirim, pesanmu akan
              menjadi lembar paling belakang di buku ulang tahunnya.
            </p>
          </div>

          <figure className={styles.birthdayMark}>
            <figcaption className={styles.birthdayTitle}>
              <span>Theo</span>
              <span className={styles.turns}>Turns</span>
              <span className={styles.age}>22</span>
            </figcaption>
            <Image
              src="/images/foto-bawah-cutout.png"
              alt="Potret masa kecil Theo"
              width={1150}
              height={1368}
              sizes="(max-width: 760px) 48vw, 250px"
              className={styles.photoCutout}
              priority
            />
            <span className={styles.pageNumber} aria-hidden="true">02</span>
          </figure>
        </article>
      </div>
    </section>
  );
}
