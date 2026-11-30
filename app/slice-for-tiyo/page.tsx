import type { Metadata } from "next";
import { GuestMessagesProvider } from "@/components/guest-messages/GuestMessagesProvider";
import SliceForTiyoForm from "./SliceForTiyoForm";
import styles from "./slice-for-tiyo.module.css";

export const metadata: Metadata = {
  title: "Slice for Tiyo",
  description: "Tinggalkan ucapan ulang tahun untuk Tiyo di halaman kenangannya.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function SliceForTiyoPage() {
  return (
    <main className={styles.page} lang="id">
      <GuestMessagesProvider>
        <SliceForTiyoForm />
      </GuestMessagesProvider>
    </main>
  );
}
