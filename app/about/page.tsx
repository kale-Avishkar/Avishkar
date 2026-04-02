"use client";
import { useEffect } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import styles from "./page.module.css";

function useReveal() {
  useEffect(() => {
    const all = document.querySelectorAll("[data-reveal],[data-reveal-left],[data-reveal-right]");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            const el = e.target as HTMLElement;
            setTimeout(() => el.classList.add("revealed"), parseInt(el.dataset.delay || "0"));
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

const HIGHLIGHTS = [
  { label: "Innovation Fellow", sub: "MSSU i-Spark Foundation, Maharashtra" },
  { label: "Seed Funded", sub: "₹3 Lakh from Maharashtra State Innovation Society" },
  { label: "AgriTech Builder", sub: "Founder of EatEpic & AgriEase via Bean Infotechnologies" },
  { label: "Computer Engineer", sub: "B.E. at MGM CoE&T — graduating 2027" },
];

export default function About() {
  useReveal();
  return (
    <div className={styles.page}>
      {/* ── PAGE HEADER ── */}
      <div className={styles.pageHeader}>
        <div className="container">
          <div className={styles.breadcrumb}>
            <Link href="/">Home</Link>
            <span>/</span>
            <span>About</span>
          </div>
          <div className={styles.pageHeaderGrid}>
            <h1 className={styles.pageTitle} data-reveal>
              About<br /><span className={styles.outline}>Me</span>
            </h1>
            <p className={styles.pageIntro} data-reveal data-delay="100">
              I am a founder, engineer, and innovation fellow building products that bridge
              technology with the real-world problems of traditional industries in India.
            </p>
          </div>
        </div>
      </div>

      {/* ── BIO ── */}
      <section className={styles.bio}>
        <div className="container">
          <div className={styles.bioGrid}>
            <div className={styles.bioLeft} data-reveal-left>
              <div className={styles.profileBlock}>
                <div className={styles.profileAvatar}>AK</div>
                <div className={styles.profileInfo}>
                  <strong>Avishkar Narendra Kale</strong>
                  <span>Nagpur, Maharashtra, India</span>
                  <span>B.E. Computer Engineering · 2027</span>
                </div>
              </div>
              <div className={styles.highlights}>
                {HIGHLIGHTS.map((h) => (
                  <div key={h.label} className={styles.highlightItem}>
                    <div className={styles.highlightDot} />
                    <div>
                      <strong>{h.label}</strong>
                      <p>{h.sub}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className={styles.bioRight} data-reveal data-delay="100">
              <p>
                Currently serving as an <strong>Innovation Fellow</strong> with the{" "}
                <strong>MSSU i-Spark Foundation</strong>, I am focused on bridging the gap between
                entrepreneurship and technology to drive systemic change in India's traditional
                industries.
              </p>
              <p>
                Pursuing a <strong>Bachelor of Engineering in Computer Engineering</strong>, I
                combine a strong technical foundation — web applications, network engineering,
                and scalable system design — with hands-on startup experience.
              </p>
              <p>
                As the <strong>Founder of EatEpic</strong>, I am digitizing India's traditional
                tiffin food service ecosystem. Through <strong>Bean Infotechnologies</strong>, I
                am building AgriTech solutions that empower farmers and modernize supply chains
                across rural India.
              </p>
              <p>
                I believe in building with intent — products that don't just function, but
                genuinely transform the lives of the communities they serve.
              </p>
              <div className={styles.bioActions}>
                <Link href="/experience" className={styles.btnLime}>View Experience</Link>
                <Link href="/projects" className={styles.btnOutline}>See Projects</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── APPROACH ── */}
      <section className={styles.approach}>
        <div className="container">
          <div className={styles.approachHeader} data-reveal>
            <span className={styles.tag}>How I Work</span>
            <h2 className={styles.sectionTitle}>My Approach</h2>
          </div>
          <div className={styles.approachGrid}>
            {[
              { n: "01", title: "Problem First", body: "Every product I build starts from a genuine user problem, not a solution in search of a problem. Real questions from real people in Bharat." },
              { n: "02", title: "Build to Learn", body: "Rapid MVPs, fast feedback loops, and relentless iteration. I believe the market teaches what no classroom can." },
              { n: "03", title: "Scale with Integrity", body: "Growth matters, but so does trust. I build systems that are honest, transparent, and fair to everyone in the value chain." },
              { n: "04", title: "Community & Impact", body: "Technology should lift communities, not just businesses. Each product is a bet on a better future for underserved markets." },
            ].map((item, i) => (
              <div key={item.n} className={styles.approachCard} data-reveal data-delay={String(i * 80)}>
                <span className={styles.approachNum}>{item.n}</span>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
