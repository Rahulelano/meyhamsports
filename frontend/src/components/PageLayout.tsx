import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { RunningWordsRibbon } from './RunningWordsRibbon';

interface PageLayoutProps {
  kicker: string;
  title: ReactNode;
  intro: string;
  accent: string;
  children: ReactNode;
}

export function PageLayout({ kicker, title, intro, accent, children }: PageLayoutProps) {
  return (
    <>
      <section className={`page-hero page-hero-${accent}`}>
        <div className="page-container page-hero-inner">
          <motion.div
            className="eyebrow"
            initial={{ opacity: 0, x: -75 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="eyebrow-line" /> {kicker}
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, x: 75 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            {title}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, x: -65 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            {intro}
          </motion.p>
        </div>
      </section>
      <RunningWordsRibbon theme="dark" speedSeconds={34} badge="ACADEMY LIVE" />
      {children}
    </>
  );
}
