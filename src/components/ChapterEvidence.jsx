import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Award } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

function AnimatedCounter({ target, suffix, label, delay = 0 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let startTime = null;
    let rafId;
    const duration = 1100;

    const timer = setTimeout(() => {
      const tick = (now) => {
        if (!startTime) startTime = now;
        const progress = Math.min(1, (now - startTime) / duration);
        // Ease-out cubic
        const eased = 1 - Math.pow(1 - progress, 3);
        setCount(Math.round(eased * target));
        if (progress < 1) {
          rafId = requestAnimationFrame(tick);
        }
      };
      rafId = requestAnimationFrame(tick);
    }, delay);

    return () => {
      clearTimeout(timer);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [inView, target, delay]);

  return (
    <div
      ref={ref}
      className="py-5 border-b border-[#111113]/25 flex items-baseline justify-between gap-4"
    >
      <div className="font-display text-5xl sm:text-6xl leading-none tracking-tight text-[#111113]">
        {count}
        <span>{suffix}</span>
      </div>
      <div className="font-mono text-xs uppercase tracking-[0.14em] text-[#111113]/80 text-right max-w-[170px]">
        {label}
      </div>
    </div>
  );
}

export default function ChapterEvidence() {
  const { evidence } = PORTFOLIO_DATA;

  return (
    <section
      id="evidence"
      className="relative bg-[#E8DC1E] text-[#111113] py-20 sm:py-28 border-t border-[#111113]/20"
    >
      <div className="editorial-grain absolute inset-0 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8">
        {/* Chapter Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="mb-14 border-b border-[#111113]/25 pb-10"
        >
          <span className="inline-block bg-[#111113] text-[#E8DC1E] font-mono text-xs font-bold uppercase tracking-[0.18em] px-2.5 py-1 mb-5">
            {evidence.chapterTag}
          </span>

          <h2 className="leading-[0.88]">
            <span className="block font-display text-5xl sm:text-7xl lg:text-8xl uppercase tracking-tight text-[#111113]">
              {evidence.titleBold}
            </span>
            <span className="block font-serif italic text-5xl sm:text-7xl lg:text-8xl text-[#111113] mt-1">
              {evidence.titleItalic}
            </span>
          </h2>
        </motion.div>

        {/* Top Split: Experience Roles + Scroll-Animated Counters */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left: Experience Timeline */}
          <div className="lg:col-span-7 divide-y divide-[#111113]/25 border-t border-b border-[#111113]/25">
            {evidence.roles.map((item, idx) => (
              <motion.article
                key={item.org}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="py-7"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1.5">
                  <h3 className="font-display text-2xl sm:text-3xl uppercase tracking-tight text-[#111113]">
                    {item.org}
                  </h3>
                  <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#111113]/75">
                    {item.period}
                  </span>
                </div>

                <p className="font-serif italic text-xl sm:text-2xl text-[#111113]/90 mb-3">
                  {item.role}
                </p>

                <ul className="space-y-1.5">
                  {item.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2.5 text-sm sm:text-base text-[#111113]/85 leading-relaxed"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#111113] mt-2 shrink-0" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            ))}
          </div>

          {/* Right: Animated Headline Counters */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 border-t border-[#111113]/25">
            {evidence.counters.map((counter, idx) => (
              <AnimatedCounter
                key={counter.label}
                target={counter.target}
                suffix={counter.suffix}
                label={counter.label}
                delay={idx * 90}
              />
            ))}
          </div>
        </div>

        {/* Bottom 4-Column Dark Certification Bento Grid */}
        <div className="mt-16 sm:mt-20">
          <div className="flex items-center justify-between gap-4 mb-6">
            <h3 className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#111113]/80">
              {evidence.certificationsHeading}
            </h3>
            <span className="font-mono text-xs uppercase tracking-widest text-[#111113]/60">
              04 VERIFIED ITEMS
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {evidence.certifications.map((cert, idx) => (
              <motion.div
                key={cert.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                whileHover={{ y: -4 }}
                className="group rounded-lg bg-[#111113] text-[#F2EFE9] p-5 border border-[#111113] hover:border-[#F2EFE9]/40 shadow-[6px_6px_0px_rgba(17,17,19,0.22)] flex flex-col justify-between min-h-[175px] transition-all"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="font-mono text-[9px] uppercase tracking-[0.18em] px-2 py-0.5 bg-[#E8DC1E]/15 text-[#E8DC1E] border border-[#E8DC1E]/30">
                      {cert.tag}
                    </span>
                    <Award className="w-4 h-4 text-[#E8DC1E]/70 group-hover:text-[#E8DC1E] transition-colors" />
                  </div>

                  <h4 className="font-sans text-base font-bold leading-snug text-[#F2EFE9]">
                    {cert.title}
                  </h4>
                </div>

                <div className="mt-5 pt-3 border-t border-white/10 flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-wider text-white/60">
                  <span>{cert.issuer}</span>
                  <span className="text-[#E8DC1E]">{cert.date}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
