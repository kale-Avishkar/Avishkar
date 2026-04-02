"use client";
import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./Navbar.module.css";

const LINKS = [
  { label: "About", href: "/about" },
  { label: "Experience", href: "/experience" },
  { label: "Projects", href: "/projects" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  const handleScroll = useCallback(() => {
    setScrolled(window.scrollY > 40);
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  return (
    <>
      <header className={`${styles.nav} ${scrolled ? styles.scrolled : ""}`}>
        <div className={styles.inner}>
          <Link href="/" className={styles.logo}>
            <span className={styles.logoMark}>AK</span>
            <span className={styles.logoText}>Avishkar Kale</span>
          </Link>

          <nav className={styles.links} aria-label="Primary navigation">
            {LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={`${styles.link} ${pathname === l.href ? styles.active : ""}`}
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <div className={styles.right}>
            <Link href="/contact" className={styles.cta}>Hire Me</Link>
            <button
              className={`${styles.burger} ${menuOpen ? styles.burgerOpen : ""}`}
              onClick={() => setMenuOpen((o) => !o)}
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
            >
              <span /><span /><span />
            </button>
          </div>
        </div>
      </header>

      {/* Full-screen overlay menu */}
      <div className={`${styles.overlay} ${menuOpen ? styles.overlayOpen : ""}`} aria-hidden={!menuOpen}>
        <nav className={styles.overlayNav}>
          {LINKS.map((l, i) => (
            <Link
              key={l.href}
              href={l.href}
              className={`${styles.overlayLink} ${pathname === l.href ? styles.overlayLinkActive : ""}`}
              style={{ transitionDelay: menuOpen ? `${i * 60}ms` : "0ms" }}
            >
              <span className={styles.overlayNum}>0{i + 1}</span>
              {l.label}
            </Link>
          ))}
        </nav>
        <div className={styles.overlayFooter}>
          <a href="mailto:kaleavishkar500@gmail.com">kaleavishkar500@gmail.com</a>
          <a href="https://linkedin.com/in/avishkar-narendra-kale" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        </div>
      </div>
    </>
  );
}
