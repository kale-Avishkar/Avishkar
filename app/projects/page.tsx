"use client";
import { useEffect } from "react";
import Link from "next/link";
import styles from "./page.module.css";

function useReveal() {
  useEffect(() => {
    const all = document.querySelectorAll("[data-reveal]");
    const io = new IntersectionObserver(
      (e) => { e.forEach((en) => { if (en.isIntersecting) { const el = en.target as HTMLElement; setTimeout(() => el.classList.add("revealed"), parseInt(el.dataset.delay || "0")); io.unobserve(el); } }); },
      { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
    );
    all.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

const PROJECTS = [
  {
    num: "01",
    name: "EatEpic",
    tagline: "Digitizing India's Tiffin Economy",
    desc: "A full-stack tiffin booking platform connecting verified home chefs and tiffin providers with customers. Brings transparency, reliability, and discoverability to a segment that has historically operated entirely offline.",
    stack: ["PHP", "MySQL", "HTML/CSS", "JavaScript", "XAMPP"],
    highlights: ["Home Chef Network", "Order Management", "Admin Dashboard", "Real-time Tracking"],
    color: "#ff6b35",
    bg: "#160c06",
    featured: true,
    badge: "Flagship",
  },
  {
    num: "02",
    name: "AgriEase",
    tagline: "Full-Stack AgriTech Ecosystem",
    desc: "A comprehensive platform for India's farming community — integrating an agricultural marketplace, equipment rental system, cold storage mapping, real-time weather insights, and crop advisory into one unified interface.",
    stack: ["React", "Node.js", "MongoDB", "Weather API", "Maps API"],
    highlights: ["Equipment Rentals", "Cold Storage", "Weather Insights", "Crop Advisory"],
    color: "#34d399",
    bg: "#061410",
    featured: true,
    badge: "AgriTech",
  },
  {
    num: "03",
    name: "Word Lookup Dictionary",
    tagline: "NLP-Powered Search Tool",
    desc: "A Python-based NLP tool implementing a Trie data structure with advanced search algorithms for efficient word lookup, prefix autocomplete, and semantic query resolution.",
    stack: ["Python", "NLP", "Trie DS", "Search Algorithms"],
    highlights: ["Trie Implementation", "Prefix Search", "Semantic Lookup"],
    color: "#818cf8",
    bg: "#080614",
    featured: false,
    badge: "",
  },
];

export default function Projects() {
  useReveal();
  return (
    <div className={styles.page}>
      <div className={styles.pageHeader}>
        <div className="container">
          <div className={styles.breadcrumb}>
            <Link href="/">Home</Link><span>/</span><span>Projects</span>
          </div>
          <div className={styles.pageHeaderGrid}>
            <h1 className={styles.pageTitle} data-reveal>
              Selected<br /><span className={styles.outline}>Work</span>
            </h1>
            <p className={styles.pageIntro} data-reveal data-delay="100">
              Products built from real problems — serving home chefs, farmers, and learners
              across India with technology that makes a tangible difference.
            </p>
          </div>
        </div>
      </div>

      <section className={styles.grid}>
        <div className="container">
          <div className={styles.projectList}>
            {PROJECTS.map((p, i) => (
              <div
                key={p.name}
                className={`${styles.projectCard} ${p.featured ? styles.featured : ""}`}
                data-reveal
                data-delay={String(i * 100)}
              >
                <div className={styles.projectVisual} style={{ background: p.bg }}>
                  <div className={styles.projectGlow} style={{ background: p.color }} />
                  <div className={styles.projectNum}>{p.num}</div>
                  <div className={styles.projectVisualName} style={{ color: p.color }}>{p.name}</div>
                </div>
                <div className={styles.projectBody}>
                  <div className={styles.projectBodyTop}>
                    <div>
                      {p.badge && <span className={styles.badge}>{p.badge}</span>}
                      <h2 className={styles.projectName}>{p.name}</h2>
                      <p className={styles.projectTagline}>{p.tagline}</p>
                    </div>
                  </div>
                  <p className={styles.projectDesc}>{p.desc}</p>
                  <div className={styles.highlights}>
                    {p.highlights.map((h) => (
                      <span key={h} className={styles.highlight}>
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>
                        {h}
                      </span>
                    ))}
                  </div>
                  <div className={styles.stack}>
                    {p.stack.map((s) => <span key={s} className={styles.stackItem}>{s}</span>)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
