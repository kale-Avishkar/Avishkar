"use client";
import styles from "./Marquee.module.css";

const ITEMS = [
  "EatEpic",
  "AgriTech",
  "MSSU Innovation Fellow",
  "Nagpur, India",
  "Bean Infotechnologies",
  "₹3L Seed Fund",
  "AgriEase",
  "Open to Collaborate",
];

export default function Marquee({ inverted = false }: { inverted?: boolean }) {
  const line = ITEMS.map((item) => (
    <span key={item} className={styles.item}>
      <span className={styles.dot} />
      {item}
    </span>
  ));

  return (
    <div className={`${styles.wrap} ${inverted ? styles.inverted : ""}`}>
      <div className={styles.track}>
        <div className={styles.inner} aria-hidden="true">{line}</div>
        <div className={styles.inner} aria-hidden="true">{line}</div>
      </div>
    </div>
  );
}
