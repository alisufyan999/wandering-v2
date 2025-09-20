"use client";

import Image from "next/image";
import styles from "./HomeBanner.module.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEnvelope } from "@fortawesome/free-solid-svg-icons";


export default function HomeBanner() {
  return (
    <section className={styles.banner}>

      <div className={styles.content}>
        {/* Logo image */}
        <Image
          src="/assets/img/group-2.png"
          alt="Growing Steady"
          width={320}
          height={120}
          className={styles.titleImage}
          priority
        />

        {/* Tagline */}
        <p className={styles.tagline}>
          A WEEKLY NEWSLETTER FOR SOLO CREATORS USING AI TO WORK LESS SO THEY
          CAN LIVE MORE
        </p>

        {/* Main heading */}
        <h1 className={styles.heading}>
          Practical prompts to help you grow your creator business — with the help of AI.
        </h1>

        {/* Subtext */}
        <p className={styles.subtext}>
          Every Monday you’ll get one expertly-crafted AI prompt for growing a
          calm business—one that is predictable, profitable, and peaceful.
        </p>

        {/* Form */}
        <form className={styles.form}>
          <input
            type="email"
            placeholder="name@email.com"
            className={styles.input}
            required
          />
          <button type="submit" className={styles.btn}>
            <FontAwesomeIcon icon={faEnvelope} className="me-2" /> Join 12,000+ Readers
          </button>
        </form>

        {/* People image */}
        <div className={styles.people}>
          <Image
            src="/assets/img/two-smiling-people.png"
            alt="3 People"
            width={820}
            height={280}
            priority
          />
        </div>
      </div>
    </section>
  );
}
