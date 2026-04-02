"use client";
import { useEffect } from "react";
import Link from "next/link";
import styles from "./page.module.css";

function useReveal() {
  useEffect(() => {
    const all = document.querySelectorAll("[data-reveal],[data-reveal-left]");
    const io = new IntersectionObserver(
      (e) => { e.forEach((en) => { if (en.isIntersecting) { const el = en.target as HTMLElement; setTimeout(() => el.classList.add("revealed"), parseInt(el.dataset.delay || "0")); io.unobserve(el); } }); },
      { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
    );
    all.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

const EXPERIENCE = [
  {
    org: "MSSU i-Spark Foundation",
    role: "Innovation Fellow",
    period: "April 2025 – Present",
    current: true,
    desc: "Driving entrepreneurship and innovation initiatives as a Maharashtra State fellow. Leading startup incubation, mentoring founders, and building strategic programs that connect academia to industry.",
    tags: ["Entrepreneurship", "Innovation", "Incubation", "Mentorship"],
  },
  {
    org: "Maharashtra State Innovation Society",
    role: "Innovation Seed Fund Recipient",
    period: "Government of Maharashtra",
    current: false,
    desc: "Secured ₹3 Lakh seed funding for developing scalable, impactful technology in the agri-food sector. Recognized for combining technical depth with entrepreneurial vision.",
    tags: ["₹3L Grant", "Gov't Backed", "AgriFood"],
  },
  {
    org: "Google Developers Group",
    role: "On-Campus Core Member",
    period: "Campus Chapter",
    current: false,
    desc: "Organized developer workshops, hackathons, and knowledge-sharing events. Fostered a culture of open-source contribution and technical excellence across the campus community.",
    tags: ["Community", "Google", "Workshops"],
  },
  {
    org: "Internshala",
    role: "Student Partner",
    period: "Campus Ambassador Program",
    current: false,
    desc: "Promoted career development programs on campus, facilitating internship registrations and awareness campaigns that connected students with industry opportunities.",
    tags: ["Marketing", "Leadership", "Outreach"],
  },
  {
    org: "IIT Guwahati",
    role: "Campus Ambassador",
    period: "National IIT Program",
    current: false,
    desc: "Represented IIT Guwahati's flagship technical fests and competitions, connecting students with national-level innovation challenges and building cross-institutional networks.",
    tags: ["IIT", "Technical Fests"],
  },
  {
    org: "MANAS Agro Industries",
    role: "Junior Developer",
    period: "AgriTech Development",
    current: false,
    desc: "Built digital tools for agricultural supply chain management, gaining real-world exposure to agri-tech challenges that directly shaped the AgriEase product vision.",
    tags: ["AgriTech", "Web Dev", "Supply Chain"],
  },
];

export default function Experience() {
  useReveal();
  return (
    <div className={styles.page}>
      <div className={styles.pageHeader}>
        <div className="container">
          <div className={styles.breadcrumb}>
            <Link href="/">Home</Link><span>/</span><span>Experience</span>
          </div>
          <div className={styles.pageHeaderGrid}>
            <h1 className={styles.pageTitle} data-reveal>
              Work<br /><span className={styles.outline}>History</span>
            </h1>
            <p className={styles.pageIntro} data-reveal data-delay="100">
              A track record built across fellowships, campus programs, development roles,
              and government-backed initiatives — each shaping my approach to building for Bharat.
            </p>
          </div>
        </div>
      </div>

      <section className={styles.timeline}>
        <div className="container">
          <div className={styles.timelineList}>
            {EXPERIENCE.map((exp, i) => (
              <div key={exp.org} className={styles.timelineItem} data-reveal data-delay={String(i * 60)}>
                <div className={styles.timelineMarker}>
                  <div className={`${styles.timelineDot} ${exp.current ? styles.dotActive : ""}`} />
                  {i < EXPERIENCE.length - 1 && <div className={styles.timelineLine} />}
                </div>
                <div className={styles.timelineCard}>
                  <div className={styles.timelineTop}>
                    <div>
                      <h2 className={styles.timelineOrg}>{exp.org}</h2>
                      <p className={styles.timelineRole}>{exp.role}</p>
                    </div>
                    <div className={styles.timelineRight}>
                      <span className={styles.timelinePeriod}>{exp.period}</span>
                      {exp.current && <span className={styles.currentBadge}>Current</span>}
                    </div>
                  </div>
                  <p className={styles.timelineDesc}>{exp.desc}</p>
                  <div className={styles.tagRow}>
                    {exp.tags.map((t) => <span key={t} className={styles.tagItem}>{t}</span>)}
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
