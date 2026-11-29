import Link from "next/link";
import type { Metadata } from "next";
import styles from "./birthday.module.css";

export const metadata: Metadata = {
  title: "22nd Birthday | A Room Called Us",
  description: "A little keepsake for a very special twenty-second birthday.",
};

export default function BirthdayPage() {
  return (
    <main className={styles.page}>
      <Link className={styles.backLink} href="/home">
        <span aria-hidden="true">←</span> Back to our living room
      </Link>

      <article className={styles.card}>
        <span className={styles.eyebrow}>A DAY TO CELEBRATE</span>
        <div className={styles.ornament} aria-hidden="true">
          <span />
          <span className={styles.heart}>♡</span>
          <span />
        </div>
        <p className={styles.age}>22nd</p>
        <h1>Birthday</h1>
        <p className={styles.message}>A little page for a day that deserves its own place.</p>
        <div className={styles.divider} aria-hidden="true">✦</div>
        <p className={styles.note}>Made with love, and kept just for us.</p>
      </article>

      <p className={styles.footer}>A ROOM CALLED US <span>·</span> A MEMORY IN THE MAKING</p>
    </main>
  );
}
