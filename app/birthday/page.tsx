import Link from "next/link";
import type { Metadata } from "next";
import BirthdayBook from "@/components/birthday/BirthdayBook";
import { GuestMessagesProvider } from "@/components/guest-messages/GuestMessagesProvider";
import styles from "./birthday.module.css";

export const metadata: Metadata = {
  title: "Dear Ahimsa Jenar | A Room Called Us",
  description: "A birthday keepsake, made with love.",
};

export default function BirthdayPage() {
  return (
    <main className={styles.page}>
      <Link className={styles.backLink} href="/home">
        <span aria-hidden="true">←</span> Back to our living room
      </Link>
      <GuestMessagesProvider>
        <BirthdayBook />
      </GuestMessagesProvider>
    </main>
  );
}
