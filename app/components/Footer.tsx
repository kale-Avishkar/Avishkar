import Link from "next/link";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.top}>
          <div className={styles.brand}>
            <div className={styles.logoMark}>AK</div>
            <div>
              <p className={styles.name}>Avishkar Narendra Kale</p>
              <p className={styles.role}>Founder · Fellow · Builder — Nagpur, India</p>
            </div>
          </div>
          <nav className={styles.nav}>
            <Link href="/about">About</Link>
            <Link href="/experience">Experience</Link>
            <Link href="/projects">Projects</Link>
            <Link href="/contact">Contact</Link>
          </nav>
          <div className={styles.socials}>
            <a href="mailto:kaleavishkar500@gmail.com" className={styles.socialLink}>Email</a>
            <a href="https://linkedin.com/in/avishkar-narendra-kale" target="_blank" rel="noopener noreferrer" className={styles.socialLink}>LinkedIn</a>
          </div>
        </div>
        <div className={styles.bottom}>
          <p>© 2025 Avishkar Narendra Kale</p>
          <p>Built with Next.js · Designed &amp; Developed in India</p>
        </div>
      </div>
    </footer>
  );
}
