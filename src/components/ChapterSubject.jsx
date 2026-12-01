import { motion } from 'framer-motion';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import PortraitSilhouette from './PortraitSilhouette';

export default function ChapterSubject() {
  const { subject, identity } = PORTFOLIO_DATA;
  let highlightIndex = 0;

  return (
    <section
      id="subject"
      className="relative z-10 bg-[#F2EFE9] text-[#111113] light-editorial-grid py-20 sm:py-28 border-t border-[#111113]/15 shadow-[0_-28px_70px_rgba(0,0,0,0.65)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Chapter Opener — Rising "The subject" + Split Statement matching reel */}
        <motion.div
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mb-14 sm:mb-20 border-b border-[#111113]/15 pb-12"
        >
          <div className="flex items-center gap-3 mb-5">
            <span className="bg-[#111113] text-[#E8DC1E] font-mono text-xs font-bold uppercase tracking-[0.18em] px-2.5 py-1">
              {subject.chapterTag}
            </span>
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#111113]/60">
              {subject.sectionTitle}
            </span>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif italic text-5xl sm:text-7xl md:text-8xl leading-[0.95] text-[#111113] mb-8"
          >
            {subject.sectionTitle}
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="leading-[0.9]"
          >
            <span className="block font-display text-4xl sm:text-6xl lg:text-7xl uppercase tracking-tight text-[#111113]">
              {subject.statementBold}
            </span>
            <span className="block font-serif italic text-3xl sm:text-5xl lg:text-6xl text-[#111113] mt-1">
              {subject.statementItalic}
            </span>
          </motion.h2>
        </motion.div>

        {/* Two-Column Split: Curtain-Revealed Subject Photo + Highlighted Bio & Spec Sheet */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left: As-Is Full Subject Photo inside Editorial Acid-Yellow Frame with Curtain-Wipe Reveal */}
          <div className="lg:col-span-6 lg:sticky lg:top-24">
            <motion.div
              initial={{ opacity: 0.92, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="group relative bg-[#E8DC1E] p-2 sm:p-2.5 overflow-hidden border border-[#111113] shadow-[8px_8px_0px_#111113]"
            >
              <motion.div
                initial={{ opacity: 0, y: 28, scale: 1.04 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{
                  duration: 0.85,
                  delay: 0.12,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="w-full overflow-hidden transition-transform duration-500 ease-out group-hover:scale-[1.02]"
              >
                <PortraitSilhouette
                  portraitUrl={subject.portraitUrl || identity.portraitUrl}
                  variant="natural"
                />
              </motion.div>

              {/* Editorial Curtain-Wipe Reveal Layer */}
              <motion.div
                initial={{ scaleY: 1 }}
                whileInView={{ scaleY: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0 bg-[#F2EFE9] origin-top z-20 pointer-events-none"
              />

              {/* Corner tag */}
              <div className="absolute top-4 left-4 z-30 bg-[#111113] text-[#E8DC1E] font-mono text-[10px] uppercase tracking-[0.18em] px-2.5 py-1 shadow-md">
                SUBJECT // 01
              </div>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, delay: 0.3 }}
              className="mt-3.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#111113]/70"
            >
              {subject.figureCaption}
            </motion.p>
          </div>

          {/* Right: Animated Marker-Swept Bio + Spec Table */}
          <div className="lg:col-span-6">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55 }}
              className="font-serif text-2xl sm:text-3xl lg:text-[2.15rem] leading-[1.35] text-[#111113]"
            >
              {subject.bioSegments.map((seg, i) => {
                if (!seg.highlight) {
                  return <span key={i}>{seg.text}</span>;
                }
                const delay = 0.18 + highlightIndex * 0.1;
                highlightIndex += 1;
                return (
                  <motion.mark
                    key={i}
                    initial={{ backgroundSize: '0% 100%' }}
                    whileInView={{ backgroundSize: '100% 100%' }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.55,
                      delay,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    style={{
                      backgroundImage: 'linear-gradient(to right, #E8DC1E, #E8DC1E)',
                      backgroundRepeat: 'no-repeat',
                      backgroundPosition: 'left center',
                    }}
                    className="bg-transparent text-[#111113] px-1 py-0.5 rounded-[2px] italic box-decoration-clone"
                  >
                    {seg.text}
                  </motion.mark>
                );
              })}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.12 }}
              className="mt-6 text-base sm:text-lg text-[#111113]/75 leading-relaxed max-w-2xl"
            >
              {subject.secondaryParagraph}
            </motion.p>

            {/* Hairline Specification Table */}
            <div className="mt-10 border-t border-[#111113]/25">
              {subject.specs.map((row, idx) => (
                <motion.div
                  key={row.label}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  className="grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 py-4 border-b border-[#111113]/20 hover:bg-[#111113]/[0.03] px-2 -mx-2 transition-colors"
                >
                  <div className="sm:col-span-4 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#111113]/55">
                    {row.label}
                  </div>
                  <div className="sm:col-span-8 font-sans text-sm sm:text-base font-medium text-[#111113]">
                    {row.value}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
