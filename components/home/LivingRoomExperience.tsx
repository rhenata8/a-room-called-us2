"use client";

import dynamic from "next/dynamic";
import styles from "./living-room-experience.module.css";

const LivingRoomScene = dynamic(() => import("./LivingRoomScene"), {
  ssr: false,
  loading: () => (
    <div
      className="living-room-canvas"
      role="img"
      aria-label="Preparing the living room"
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
    />
  ),
});

export default function LivingRoomExperience() {
  return (
    <main className={styles.experience}>
      <div className={styles.sceneLayer}>
        <LivingRoomScene />
      </div>

      <div className={styles.softVignette} aria-hidden="true" />

    </main>
  );
}
