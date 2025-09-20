"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./Header.module.css";

export default function Header() {
  const [open, setOpen] = useState(false);          // mobile menu
  const [prodOpen, setProdOpen] = useState(false);  // mobile Products submenu
  const [scrolled, setScrolled] = useState(false);  // sticky visual
  const menuRef = useRef<HTMLDivElement>(null);

  // close mobile menu on outside click
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (!menuRef.current) return;
      if (!menuRef.current.contains(e.target as Node)) {
        setOpen(false);
        setProdOpen(false);
      }
    }
    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);

  // toggle "scrolled" style when page moves
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // close product submenu when collapsing mobile menu
  useEffect(() => {
    if (!open) setProdOpen(false);
  }, [open]);

  return (
    <header
      className={`${styles.header} ${scrolled ? styles.scrolled : ""}`}
      ref={menuRef}
    >
      <div className={`${styles.container} ${scrolled ? styles.containerScrolled : ""}`}>
        {/* Left: logo */}
        <a href="#" className={styles.brand}>
          <span className={styles.logo} aria-hidden>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path
                d="M4 17h16M7 13l3-3 3 2 4-5"
                stroke="white"
                strokeWidth="2"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <span className={styles.brandText}>
            <span className={styles.brandPrimary}>wandering</span>{" "}
            <span className={styles.brandMuted}>aimfully</span>
          </span>
        </a>

        {/* Mobile toggler */}
        <button
          aria-label="Toggle menu"
          aria-expanded={open}
          className={styles.burger}
          onClick={() => setOpen(v => !v)}
        >
          <span />
          <span />
          <span />
        </button>

        {/* Center nav */}
        <nav className={`${styles.nav} ${open ? styles.navOpen : ""}`}>
          <a href="#" className={styles.link}>Newsletter</a>
          <a href="#" className={styles.link}>Podcast</a>
          <a href="#" className={styles.link}>Start Here</a>

          {/* Dropdown: hover on desktop (CSS), click on mobile (state) */}
          <div className={`${styles.dropdown} ${styles.hoverable}`}>
            <button
              className={`${styles.link} ${styles.dropdownBtn}`}
              aria-haspopup="menu"
              aria-expanded={prodOpen}
              type="button"
              onClick={() => setProdOpen(v => !v)}   // mobile click
            >
              Products
              <svg className={styles.caret} viewBox="0 0 20 20">
                <path d="M6 8l4 4 4-4" fill="currentColor" />
              </svg>
            </button>
            <div
              className={`${styles.menu} ${prodOpen ? styles.mobileOpen : ""}`}
              role="menu"
            >
              <a href="#" role="menuitem">Coaching</a>
              <a href="#" role="menuitem">Courses</a>
              <a href="#" role="menuitem">Templates</a>
            </div>
          </div>

          {/* CTA inside mobile menu (bottom). Hidden on desktop via CSS */}
          <a href="#" className={styles.ctaMobile}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path
                d="M4 17h16M7 13l3-3 3 2 4-5"
                stroke="black"
                strokeWidth="2"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            Improve Launches
          </a>
        </nav>

        {/* Right CTA (desktop only) */}
        <a href="#" className={styles.cta}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path
              d="M4 17h16M7 13l3-3 3 2 4-5"
              stroke="black"
              strokeWidth="2"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          Improve Launches
        </a>
      </div>
    </header>
  );
}
