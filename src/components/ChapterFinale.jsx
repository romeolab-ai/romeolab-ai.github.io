import { useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowUp, Check, Copy, FileText } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export default function ChapterFinale({ onOpenPlainMode }) {
  const { finale, identity, contacts } = PORTFOLIO_DATA;
  const [pulled, setPulled] = useState(false);
  const [copied, setCopied] = useState(false);

  const dragX = useMotionValue(0);
  const smoothX = useSpring(dragX, { stiffness: 260, damping: 18 });
  const handOffsetX = useTransform(smoothX, [-30, 80], [-6, 14]);
  const stringScaleX = useTransform(smoothX, [-24, 64], [0.92, 1.25]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contacts.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${contacts.email}`;
    }
  };

  return (
    <section id="hire" className="relative bg-[#0B0B0D] text-[#F2EFE9]">
      {/* Part A: Dark Interlude — ONE LAST THING. */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 pt-24 pb-20 sm:pt-32 sm:pb-28">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-3 mb-5">
            <span className="bg-[#E8DC1E] text-[#0B0B0D] font-mono text-xs font-bold uppercase tracking-[0.18em] px-2.5 py-1">
              {finale.chapterTag}
            </span>
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-white/55">
              THE FINALE
            </span>
          </div>

          <h2 className="font-display text-6xl sm:text-8xl lg:text-[7.5rem] leading-[0.86] uppercase tracking-tight text-[#F2EFE9]">
            {finale.interludeTitle}
          </h2>

          <p className="mt-5 font-serif italic text-2xl sm:text-4xl text-white/80 max-w-2xl">
            {finale.interludeSubtitle}
          </p>

          <p className="mt-8 font-display text-2xl sm:text-3xl tracking-wide uppercase text-[#E8DC1E]">
            {identity.fullName}
          </p>
        </motion.div>
      </div>

      {/* Part B: Sliding Warm Cream Card — PULL ME INTO your team. */}
      <div className="relative bg-[#F2EFE9] text-[#111113] rounded-t-[2rem] sm:rounded-t-[3rem] light-editorial-grid pt-16 sm:pt-24 pb-10 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          {/* Top-Left Editorial Headline */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
          >
            <h3 className="leading-[0.86]">
              <span className="block font-display text-5xl sm:text-7xl lg:text-8xl uppercase tracking-tight text-[#111113]">
                {finale.ctaBold}
              </span>
              <span className="block font-serif italic text-5xl sm:text-7xl lg:text-8xl text-[#111113] mt-1">
                {finale.ctaItalic}
              </span>
            </h3>
          </motion.div>

          {/* Interactive Pull-String Hand Stage */}
          <div
            onMouseEnter={() => setPulled(true)}
            onMouseLeave={() => setPulled(false)}
            className="relative my-14 sm:my-20 py-12 sm:py-16 flex flex-col md:flex-row items-center justify-between gap-0"
          >
            {/* Left Illustrated Suited Hand + Dynamic SVG Elastic Strings */}
            <div className="relative w-full md:w-[64%] flex items-center">
              <motion.div
                style={{ x: handOffsetX }}
                animate={{ x: pulled ? 10 : 0 }}
                transition={{ type: 'spring', stiffness: 200, damping: 18 }}
                className="relative z-10 w-[250px] sm:w-[330px] shrink-0 -ml-6 sm:-ml-10"
              >
                <svg
                  viewBox="0 0 360 190"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-full h-auto drop-shadow-md"
                  aria-hidden="true"
                >
                  {/* Black Suit Sleeve */}
                  <path
                    d="M0 32L126 42L120 156L0 162V32Z"
                    fill="#111113"
                  />
                  {/* White Shirt Cuff + Button */}
                  <path
                    d="M124 46L154 49L149 152L118 154L124 46Z"
                    fill="#FAF8F3"
                    stroke="#111113"
                    strokeWidth="2"
                  />
                  <circle cx="136" cy="134" r="4" fill="#111113" />

                  {/* Editorial Sketched Reaching Hand */}
                  <path
                    d="M153 68C178 60 206 54 226 56C239 57 248 64 252 72C264 68 282 69 294 74C303 78 302 88 292 90C276 93 262 93 251 95C270 96 292 98 304 103C313 107 311 116 300 118C284 120 264 118 249 118C268 122 287 126 296 132C303 136 300 144 289 144C272 144 252 138 238 135C249 143 262 150 268 156C273 161 268 168 258 166C240 162 214 148 196 144C178 140 164 142 149 142L153 68Z"
                    fill="#EAE5D9"
                    stroke="#111113"
                    strokeWidth="2.2"
                    strokeLinejoin="round"
                  />
                  {/* Finger & Knuckle Detail Lines */}
                  <path
                    d="M202 82C216 83 230 88 238 94M196 106C212 108 228 112 242 115M188 126C205 128 222 132 234 135"
                    stroke="#111113"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                    strokeOpacity="0.65"
                  />
                </svg>
              </motion.div>

              {/* Connecting Elastic SVG Strings — anchored cleanly from fingertips into HIRE ME pill */}
              <motion.div
                style={{ scaleX: stringScaleX }}
                className="hidden sm:block flex-1 h-32 -ml-14 -mr-14 relative origin-left z-0"
              >
                <svg
                  viewBox="0 0 320 120"
                  fill="none"
                  preserveAspectRatio="none"
                  className="w-full h-full overflow-visible"
                >
                  {[
                    { y1: 68, y2: 36, ctrlY: pulled ? 52 : 86 },
                    { y1: 72, y2: 54, ctrlY: pulled ? 63 : 95 },
                    { y1: 75, y2: 72, ctrlY: pulled ? 73 : 103 },
                    { y1: 78, y2: 90, ctrlY: pulled ? 84 : 112 },
                  ].map((line, i) => {
                    const initialD = `M 0 ${line.y1} Q 160 ${line.ctrlY} 320 ${line.y2}`;
                    return (
                      <motion.path
                        key={i}
                        d={initialD}
                        initial={{ d: initialD }}
                        animate={{ d: initialD }}
                        transition={{ type: 'spring', stiffness: 220, damping: 16 }}
                        stroke="#111113"
                        strokeWidth={i === 0 ? '1.6' : '1.15'}
                        strokeOpacity={0.75 - i * 0.1}
                      />
                    );
                  })}
                </svg>
              </motion.div>
            </div>

            {/* Right Interactive Draggable / Clickable HIRE ME Button + Kinetic Word Burst */}
            <div className="relative md:w-[36%] flex items-center justify-center py-12">
              {/* Kinetic Action Words */}
              {finale.burstWords.map((word, idx) => (
                <motion.span
                  key={word.text}
                  initial={false}
                  animate={
                    pulled
                      ? {
                          opacity: 1,
                          scale: 1,
                          x: word.x,
                          y: word.y,
                          rotate: word.rotate,
                        }
                      : {
                          opacity: 0.16,
                          scale: 0.84,
                          x: word.x * 0.72,
                          y: word.y * 0.72,
                          rotate: word.rotate * 0.5,
                        }
                  }
                  transition={{
                    type: 'spring',
                    stiffness: 280,
                    damping: 18,
                    delay: idx * 0.02,
                  }}
                  className={`absolute pointer-events-none font-display text-2xl sm:text-4xl uppercase tracking-tight select-none ${
                    word.accent ? 'text-[#E84A3C]' : 'text-[#111113]'
                  }`}
                >
                  {word.text}
                </motion.span>
              ))}

              {/* Glossy 3D Pill CTA */}
              <motion.button
                type="button"
                drag="x"
                dragConstraints={{ left: -24, right: 64 }}
                dragElastic={0.35}
                style={{ x: dragX }}
                onDragStart={() => setPulled(true)}
                onDragEnd={() => {
                  setPulled(false);
                  if (dragX.get() > 28) onOpenPlainMode();
                }}
                onClick={onOpenPlainMode}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.96 }}
                className="relative z-20 px-10 sm:px-14 py-5 sm:py-6 rounded-full bg-gradient-to-b from-[#2A2A30] via-[#111113] to-[#050506] text-[#F2EFE9] border border-[#E84A3C]/55 shadow-[0_18px_36px_rgba(11,11,13,0.38),0_0_24px_rgba(232,74,60,0.22)] cursor-pointer group"
              >
                <span className="block font-display text-3xl sm:text-5xl uppercase tracking-wider leading-none group-hover:text-[#E8DC1E] transition-colors">
                  HIRE ME
                </span>
                <span className="block font-mono text-[9px] uppercase tracking-[0.2em] text-white/55 mt-1.5">
                  PULL OR CLICK FOR EXECUTIVE VIEW
                </span>
              </motion.button>
            </div>
          </div>

          {/* Bottom Utility Links Strip */}
          <div className="pt-8 pb-6 border-t border-[#111113]/20 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-4 sm:gap-6 font-mono text-xs uppercase tracking-[0.12em]">
              <button
                type="button"
                onClick={onOpenPlainMode}
                className="font-bold underline underline-offset-4 decoration-[#E8DC1E] decoration-2 hover:text-[#E84A3C] transition-colors cursor-pointer"
              >
                PREFER IT PLAIN?
              </button>

              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex items-center gap-1.5 text-[#111113]/80 hover:text-[#111113] cursor-pointer lowercase"
              >
                <span>{contacts.email}</span>
                {copied ? (
                  <Check className="w-3.5 h-3.5 text-emerald-700" />
                ) : (
                  <Copy className="w-3.5 h-3.5 opacity-60" />
                )}
              </button>

              <a
                href={contacts.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-[#111113]/80 hover:text-[#E84A3C] transition-colors"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Resume (PDF)</span>
              </a>

              <a
                href={contacts.github}
                target="_blank"
                rel="noreferrer"
                className="text-[#111113]/80 hover:text-[#E84A3C] transition-colors"
              >
                GitHub
              </a>

              <a
                href={contacts.linkedin}
                target="_blank"
                rel="noreferrer"
                className="text-[#111113]/80 hover:text-[#E84A3C] transition-colors"
              >
                LinkedIn
              </a>

              <a
                href={contacts.youtube}
                target="_blank"
                rel="noreferrer"
                className="text-[#111113]/80 hover:text-[#E84A3C] transition-colors"
              >
                YouTube
              </a>

              <a
                href={contacts.instagram}
                target="_blank"
                rel="noreferrer"
                className="text-[#111113]/80 hover:text-[#E84A3C] transition-colors"
              >
                Instagram
              </a>
            </div>
          </div>

          {/* Copyright Footer Hairline */}
          <footer className="pt-4 border-t border-[#111113]/15 flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.18em] text-[#111113]/60">
            <span>© {identity.year} {identity.fullName}</span>
            <span>{identity.location.toUpperCase()}</span>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="inline-flex items-center gap-1 text-[#111113] font-bold hover:text-[#E84A3C] transition-colors cursor-pointer"
            >
              <span>BACK TO THE TOP</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </footer>
        </div>
      </div>
    </section>
  );
}
