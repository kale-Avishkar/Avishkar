"use client";
import { useEffect } from "react";
import Link from "next/link";
import Marquee from "./components/Marquee";
import styles from "./page.module.css";

function useReveal() {
  useEffect(() => {
    const attrs = ["[data-reveal]", "[data-reveal-left]", "[data-reveal-right]", "[data-reveal-scale]"];
    const all = document.querySelectorAll(attrs.join(","));
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e, i) => {
          if (e.isIntersecting) {
            const el = e.target as HTMLElement;
            const delay = parseInt(el.dataset.delay || "0");
            setTimeout(() => el.classList.add("revealed"), delay);
            io.unobserve(el);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );
    all.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

const FEATURED = [
  {
    num: "01",
    name: "EatEpic",
    desc: "Digitizing India's traditional tiffin economy — a full-stack marketplace connecting home chefs to customers.",
    stack: ["PHP", "MySQL", "JavaScript"],
    color: "#1a1208",
    accent: "#ff8c42",
    href: "/projects",
  },
  {
    num: "02",
    name: "AgriEase",
    desc: "A unified AgriTech ecosystem: marketplace, equipment rentals, cold storage, and real-time crop advisory.",
    stack: ["React", "Node.js", "MongoDB"],
    color: "#081a10",
    accent: "#34d399",
    href: "/projects",
  },
];

export default function Home() {
  useReveal();

  return (
    <>
      {/* ── HERO ──────────────────────────────── */}
      <section className={styles.hero}>
        <div className={styles.heroGrid}>
          {/* Left */}
          <div className={styles.heroLeft}>
            <div className={styles.heroLabel}>Portfolio · 2025</div>
            <h1 className={styles.heroName}>
              <span className={styles.heroNameLine}>Avishkar</span>
              <span className={`${styles.heroNameLine} ${styles.heroNameOutline}`}>Narendra</span>
              <span className={styles.heroNameLine}>Kale</span>
            </h1>
            <div className={styles.heroCta}>
              <Link href="/projects" className={styles.btnPrimary}>
                View Work
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" />
                </svg>
              </Link>
              <Link href="/about" className={styles.btnGhost}>About Me</Link>
            </div>
          </div>

          {/* Right */}
          <div className={styles.heroRight}>
            <div className={styles.heroCard}>
              <div className={styles.heroBadge}>
                <span className={styles.heroBadgeDot} />
                Available for Collaborations
              </div>
              <div className={styles.heroRoles}>
                <div className={styles.heroRole}>
                  <span className={styles.heroRoleNum}>01</span>
                  <span>Founder @ EatEpic</span>
                </div>
                <div className={styles.heroRole}>
                  <span className={styles.heroRoleNum}>02</span>
                  <span>MSSU Innovation Fellow</span>
                </div>
                <div className={styles.heroRole}>
                  <span className={styles.heroRoleNum}>03</span>
                  <span>AgriTech Entrepreneur</span>
                </div>
              </div>
              <div className={styles.heroMeta}>
                <div className={styles.heroMetaItem}>
                  <span className={styles.heroMetaLabel}>Location</span>
                  <span className={styles.heroMetaVal}>Nagpur, India</span>
                </div>
                <div className={styles.heroMetaItem}>
                  <span className={styles.heroMetaLabel}>Status</span>
                  <span className={styles.heroMetaVal}>B.E. 2027</span>
                </div>
              </div>
            </div>

            {/* Tagline */}
            <p className={styles.heroTagline}>
              Building technology-driven ecosystems<br />
              to transform traditional industries.
            </p>
          </div>
        </div>

        {/* Bottom line */}
        <div className={styles.heroBottom}>
          <div className={styles.heroScroll}>
            <div className={styles.heroScrollLine} />
            <span>Scroll</span>
          </div>
        </div>
      </section>

      {/* ── MARQUEE ──────────────────────────── */}
      <Marquee />

      {/* ── STATS ────────────────────────────── */}
      <section className={styles.stats}>
        <div className="container">
          <div className={styles.statsGrid} data-reveal>
            {[
              { num: "3+", label: "Ventures Founded" },
              { num: "₹3L", label: "Seed Grant Received" },
              { num: "5+", label: "Awards & Wins" },
              { num: "2027", label: "B.E. Graduate" },
            ].map((s) => (
              <div key={s.label} className={styles.statItem}>
                <span className={styles.statNum}>{s.num}</span>
                <span className={styles.statLabel}>{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURED WORK ────────────────────── */}
      <section className={styles.work}>
        <div className="container">
          <div className={styles.workHeader}>
            <span className={styles.tag} data-reveal>Featured Work</span>
            <Link href="/projects" className={styles.workAll} data-reveal data-delay="100">
              All Projects
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" />
              </svg>
            </Link>
          </div>

          <div className={styles.workGrid}>
            {FEATURED.map((p, i) => (
              <Link
                key={p.name}
                href={p.href}
                className={styles.workCard}
                data-reveal
                data-delay={String(i * 120)}
              >
                <div className={styles.workCardVisual} style={{ background: p.color }}>
                  <div className={styles.workCardAccent} style={{ background: p.accent }} />
                  <span className={styles.workCardNum}>{p.num}</span>
                </div>
                <div className={styles.workCardBody}>
                  <h3 className={styles.workCardName}>{p.name}</h3>
                  <p className={styles.workCardDesc}>{p.desc}</p>
                  <div className={styles.workCardStack}>
                    {p.stack.map((s) => <span key={s}>{s}</span>)}
                  </div>
                </div>
                <div className={styles.workCardArrow}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" />
                  </svg>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── ABOUT TEASER ─────────────────────── */}
      <section className={styles.aboutTeaser}>
        <Marquee inverted />
        <div className="container">
          <div className={styles.aboutTeaserInner}>
            <blockquote className={styles.pullQuote} data-reveal>
              "Building technology-driven ecosystems<br className={styles.hideMobile} /> to transform traditional industries<br className={styles.hideMobile} /> in Bharat."
            </blockquote>
            <div className={styles.aboutTeaserRight} data-reveal data-delay="150">
              <p>
                I am <strong>Avishkar Narendra Kale</strong> — founder, engineer, and innovation fellow
                from Nagpur, India. I build products that bridge technology with the real-world
                problems of traditional sectors like food and agriculture.
              </p>
              <Link href="/about" className={styles.btnPrimary} style={{ marginTop: 28 }}>
                Read My Story
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
