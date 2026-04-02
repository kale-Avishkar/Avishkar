"use client";
import { useEffect, useRef } from "react";
import Link from "next/link";
import styles from "./page.module.css";

function useReveal() {
  useEffect(() => {
    const all = document.querySelectorAll("[data-reveal],[data-reveal-left],[data-reveal-right]");
    const io = new IntersectionObserver(
      (e) => { e.forEach((en) => { if (en.isIntersecting) { const el = en.target as HTMLElement; setTimeout(() => el.classList.add("revealed"), parseInt(el.dataset.delay || "0")); io.unobserve(el); } }); },
      { threshold: 0.08 }
    );
    all.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

export default function Contact() {
  useReveal();
  const formRef = useRef<HTMLFormElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const form = formRef.current;
    if (!form) return;
    const btn = form.querySelector("button[type=submit]") as HTMLButtonElement;
    const success = form.querySelector("[data-success]") as HTMLElement;
    btn.disabled = true;
    btn.textContent = "Sending…";
    setTimeout(() => {
      btn.style.display = "none";
      if (success) { success.style.display = "block"; }
      setTimeout(() => { form.reset(); btn.disabled = false; btn.textContent = "Send Message"; btn.style.display = ""; if (success) success.style.display = "none"; }, 5000);
    }, 1600);
  };

  return (
    <div className={styles.page}>
      {/* ── HERO ── */}
      <div className={styles.contactHero}>
        <div className="container">
          <div className={styles.breadcrumb}>
            <Link href="/">Home</Link><span>/</span><span>Contact</span>
          </div>
          <h1 className={styles.bigText} data-reveal>
            Let&apos;s<br /><span className={styles.accent}>Talk.</span>
          </h1>
          <p className={styles.heroSub} data-reveal data-delay="100">
            Whether you're an investor, collaborator, or fellow builder —<br />
            I'm always open to meaningful conversations.
          </p>
        </div>
      </div>

      {/* ── MAIN ── */}
      <section className={styles.main}>
        <div className="container">
          <div className={styles.mainGrid}>
            {/* Info */}
            <div className={styles.info} data-reveal-left>
              <div className={styles.infoBlock}>
                <span className={styles.infoLabel}>Email</span>
                <a href="mailto:kaleavishkar500@gmail.com" className={styles.infoValue}>
                  kaleavishkar500@gmail.com
                </a>
              </div>
              <div className={styles.infoBlock}>
                <span className={styles.infoLabel}>LinkedIn</span>
                <a
                  href="https://linkedin.com/in/avishkar-narendra-kale"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.infoValue}
                >
                  avishkar-narendra-kale
                </a>
              </div>
              <div className={styles.infoBlock}>
                <span className={styles.infoLabel}>Location</span>
                <span className={styles.infoValueStatic}>Nagpur, Maharashtra, India</span>
              </div>

              <div className={styles.available}>
                <span className={styles.availDot} />
                <div>
                  <strong>Open to collaborate</strong>
                  <p>Partnerships · Investments · Projects</p>
                </div>
              </div>

              <div className={styles.infoLinks}>
                <Link href="/projects" className={styles.linkPill}>View Projects</Link>
                <Link href="/experience" className={styles.linkPill}>Experience</Link>
              </div>
            </div>

            {/* Form */}
            <div className={styles.formWrap} data-reveal data-delay="100">
              <form ref={formRef} className={styles.form} onSubmit={handleSubmit} noValidate>
                <div className={styles.formRow}>
                  <div className={styles.formGroup}>
                    <label htmlFor="name">Name</label>
                    <input id="name" type="text" name="name" placeholder="Your full name" required />
                  </div>
                  <div className={styles.formGroup}>
                    <label htmlFor="email">Email</label>
                    <input id="email" type="email" name="email" placeholder="your@email.com" required />
                  </div>
                </div>
                <div className={styles.formGroup}>
                  <label htmlFor="subject">Subject</label>
                  <input id="subject" type="text" name="subject" placeholder="Collaboration / Investment / Inquiry" />
                </div>
                <div className={styles.formGroup}>
                  <label htmlFor="message">Message</label>
                  <textarea id="message" name="message" rows={6} placeholder="Tell me about your idea or how we can work together…" required />
                </div>
                <button type="submit" className={styles.submit}>Send Message</button>
                <div data-success style={{ display: "none" }} className={styles.success}>
                  Message received — I will get back to you soon.
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
