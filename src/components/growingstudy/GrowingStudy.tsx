"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import styles from "./GrowingStudy.module.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAngleRight } from "@fortawesome/free-solid-svg-icons";

type Issue = {
  id: number;
  number: string;
  tag: string;
  title: string;
  thumbnail: string;
};

const ALL_ISSUES: Issue[] = [
  { id: 1, number: "#0042", tag: "AI Prompt", title: "An AI Prompt to Create Your Own Repeatable Reels Series", thumbnail: "/assets/img/card1.png" },
  { id: 2, number: "#0041", tag: "AI Prompt", title: "Make an Existing Offer More Irresistible With This Prompt", thumbnail: "/assets/img/card2.svg" },
  { id: 3, number: "#0040", tag: "AI Prompt", title: "Kickstart Your Next Launch in 5 Minutes With This Prompt", thumbnail: "/assets/img/card3.svg" },
  { id: 4, number: "#0039", tag: "AI Prompt", title: "Reframe Self-Doubt and Launch Hesitation With This Prompt", thumbnail: "/assets/img/card4.svg" },
  { id: 5, number: "#0038", tag: "AI Prompt", title: "An AI Prompt for Regrouping After a Lackluster Launch", thumbnail: "/assets/img/card5.svg" },
  { id: 6, number: "#0037", tag: "AI Prompt", title: "5 AI Prompts for Sustainable Content Creation", thumbnail: "/assets/img/card6.svg" },
  { id: 7, number: "#0036", tag: "AI Prompt", title: "Prompt Pack: Audience Discovery in 20 Minutes", thumbnail: "/assets/img/card2.svg" },
  { id: 8, number: "#0035", tag: "AI Prompt", title: "Write a Week of Tweets From One Idea", thumbnail: "/assets/img/card3.svg" },
  { id: 9, number: "#0034", tag: "AI Prompt", title: "Turn Testimonials Into Offers", thumbnail: "/assets/img/card4.svg" },
  { id: 10, number: "#0033", tag: "AI Prompt", title: "Reduce Support Load With Better Help Articles", thumbnail: "/assets/img/card5.svg" },
  { id: 11, number: "#0032", tag: "AI Prompt", title: "Find the One Metric That Matters", thumbnail: "/assets/img/card6.svg" },
  { id: 12, number: "#0031", tag: "AI Prompt", title: "Repurpose Long-Form Into Shorts", thumbnail: "/assets/img/card2.svg" },
];

export default function GrowingStudy() {
  const START = 6;
  const STEP = 2;
  const [visible, setVisible] = useState(START);
  const issues = useMemo(() => ALL_ISSUES.slice(0, visible), [visible]);
  const hasMore = visible < ALL_ISSUES.length;

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const email = String(data.get("email") || "").trim();
    if (!email) return;
    alert(`Subscribed: ${email}`); // replace with your API route
    e.currentTarget.reset();
  };

  return (
    <section aria-labelledby="gs-heading" className={styles.wrapper}>
      <div className={styles.container}>
        {/* Left */}
        <div className={styles.leftCol}>
            <h2 id="gs-heading" className={styles.heading}>
              Latest issues of Growing Steady
            </h2>

          <ul role="list" className={styles.grid}>
            {issues.map((item) => (
              <li key={item.id} className={styles.card}>
                <div className={styles.cardHeader}>
                  <span className={styles.number}>{item.number}</span>
                  <span aria-hidden className={styles.dot}>•</span>
                  <span className={styles.tag}>{item.tag}</span>
                </div>

                <h3 className={styles.cardTitle}>{item.title}</h3>

                <div className={styles.thumbWrap}>
                  <Image
                    src={item.thumbnail}
                    alt=""
                    fill
                    sizes="(max-width:768px) 100vw, 33vw"
                    className={styles.thumb}
                  />
                </div>
              </li>
            ))}
          </ul>

          <div className={styles.loadMoreWrap}>
            {hasMore ? (
              <button
                onClick={() => setVisible((v) => Math.min(v + STEP, ALL_ISSUES.length))}
                className={styles.loadMore}
              >
                Load More <FontAwesomeIcon icon={faAngleRight} />
              </button>
            ) : (
              <span className={styles.endText}>You’re all caught up 🎉</span>
            )}
          </div>
        </div>

        {/* Right (sticky) */}
        <aside aria-labelledby="subscribe-heading" className={styles.rightCol}>
          <div className={styles.stickyBox}>
            <h3 id="subscribe-heading" className={styles.subscribeTitle}>
              Subscribe to our <span className={styles.brand}>Growing Steady</span>
              <br /> newsletter!
            </h3>
            <p className={styles.subscribeText}>
              Join 7k+ readers for actionable tips on how to grow your creator business and
              make it more profitable, more predictable, and more peaceful.
            </p>

            <form onSubmit={onSubmit} className={styles.form}>
              <label htmlFor="gs-email" className={styles.srOnly}>Email address</label>
              <input
                id="gs-email"
                name="email"
                type="email"
                inputMode="email"
                required
                placeholder="name@email.com"
                className={styles.input}
              />
              <button type="submit" className={styles.subscribeBtn}>
                Subscribe
              </button>
            </form>
          </div>
        </aside>
      </div>
    </section>
  );
}
