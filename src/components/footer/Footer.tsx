"use client";

import Image from "next/image";
import { useState } from "react";
import styles from "./footer.module.css";

export default function Footer() {
  const [submitting, setSubmitting] = useState(false);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const email = String(data.get("email") || "").trim();
    if (!email) return;
    setSubmitting(true);
    // TODO: replace with your API route
    alert(`Subscribed: ${email}`);
    e.currentTarget.reset();
    setSubmitting(false);
  };

  return (
    <footer className={styles.footer} aria-labelledby="site-footer">
      <div className={styles.container}>
        {/* Top: brand + form and link columns */}
        <div className={styles.topRow}>
          {/* Brand + newsletter */}
          <div className={styles.brandBlock}>
            <div className={styles.brandRow}>
              <div className={styles.brandLogoWrap} aria-hidden>
                {/* Replace src with your logo if you have one */}
                <Image
                  src="/assets/img/background-shadow-1.svg"
                  alt=""
                  width={32}
                  height={32}
                  className={styles.brandLogo}
                />
              </div>
              <div className={styles.brandName}>
                <span className={styles.brandPrimary}>wandering</span>{" "}
                <span className={styles.brandSecondary}>aimfully</span>
              </div>
            </div>

            <p className={styles.blurb}>
              Subscribe to get our newsletter with a brand new AI power prompt every Monday
              to make your business more profitable, more predictable, and more peaceful.
            </p>

            <form onSubmit={onSubmit} className={styles.form}>
              <label htmlFor="footer-email" className={styles.srOnly}>
                Email address
              </label>
              <input
                id="footer-email"
                name="email"
                type="email"
                inputMode="email"
                required
                placeholder="Enter your email"
                className={styles.input}
                disabled={submitting}
              />
              <button className={styles.button} type="submit" disabled={submitting}>
                <span className={styles.btnIcon} aria-hidden>
                  {/* envelope icon */}
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
                    <path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2Zm0 2v.01L12 12 4 6.01V6h16ZM4 18V8l8 6 8-6v10H4Z" />
                  </svg>
                </span>
                Subscribe
              </button>
            </form>

            <p className={styles.formNote}>
              By subscribing you agree to our <a href="#" className={styles.link}>Privacy Policy</a>{" "}
              and consent to receive updates from our company.
            </p>
          </div>

          {/* Link columns */}
          <nav className={styles.linksGrid} aria-label="Footer">
            <div className={styles.linkCol}>
              <h3 className={styles.colTitle}>About</h3>
              <ul className={styles.colList}>
                <li><a href="#" className={styles.link}>Member Login</a></li>
                <li><a href="#" className={styles.link}>About Us</a></li>
                <li><a href="#" className={styles.link}>Contact Us</a></li>
                <li><a href="#" className={styles.link}>Now</a></li>
              </ul>
            </div>

            <div className={styles.linkCol}>
              <h3 className={styles.colTitle}>Free Resources</h3>
              <ul className={styles.colList}>
                <li><a href="#" className={styles.link}>Newsletter</a></li>
                <li><a href="#" className={styles.link}>Podcast</a></li>
                <li><a href="#" className={styles.link}>Articles</a></li>
                <li><a href="#" className={styles.link}>Free Canva Whiteboard</a></li>
                <li><a href="#" className={styles.link}>Tools We Love</a></li>
              </ul>
            </div>

            <div className={styles.linkCol}>
              <h3 className={styles.colTitle}>Products</h3>
              <ul className={styles.colList}>
                <li><a href="#" className={styles.link}>WAIM Unfiltered</a></li>
                <li><a href="#" className={styles.link}>Calm Launch Formula</a></li>
                <li><a href="#" className={styles.link}>Launch Magic</a></li>
                <li><a href="#" className={styles.link}>AI Prompt Pack</a></li>
              </ul>
            </div>

            <div className={styles.linkCol}>
              <h3 className={styles.colTitle}>Connect</h3>
              <ul className={styles.colList}>
                <li>
                  <a href="#" className={styles.linkIcon}>
                    <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden>
                      <path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7Zm5 3.5a5.5 5.5 0 1 1 0 11 5.5 5.5 0 0 1 0-11Zm0 2a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Zm5.75-.75a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z"/>
                    </svg>
                    Instagram
                  </a>
                </li>
                <li>
                  <a href="#" className={styles.linkIcon}>
                    <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden>
                      <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6a3 3 0 0 0-2.1 2.1C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1C4.5 20.5 12 20.5 12 20.5s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1C24 15.9 24 12 24 12s0-3.9-.5-5.8ZM9.8 15.5v-7l6.4 3.5-6.4 3.5Z"/>
                    </svg>
                    YouTube
                  </a>
                </li>
              </ul>
            </div>
          </nav>
        </div>

        {/* Divider */}
        <hr className={styles.hr} />

        {/* Bottom bar */}
        <div className={styles.bottomRow}>
          <p className={styles.copy}>
            © 2025 Really Awesome Company. All rights reserved.
          </p>

          <ul className={styles.bottomLinks}>
            <li>
              <a href="#" className={styles.linkIcon}>
                <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden>
                  <path d="M12.1 21.35 10 19.45C5.4 15.36 2 12.28 2 8.5 2 6 4 4 6.5 4c1.54 0 3.04.99 3.57 2.36h.86C11.46 4.99 12.96 4 14.5 4 17 4 19 6 19 8.5c0 3.78-3.4 6.86-8 10.95l-1.1 1.9Z"/>
                </svg>
                What We Stand For
              </a>
            </li>
            <li><a href="#" className={styles.link}>Privacy Policy</a></li>
            <li><a href="#" className={styles.link}>Terms of Service</a></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
