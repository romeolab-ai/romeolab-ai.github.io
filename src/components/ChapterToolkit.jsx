import { motion } from 'framer-motion';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export default function ChapterToolkit() {
  const { toolkit } = PORTFOLIO_DATA;

  return (
    <section
      id="toolkit"
      className="relative bg-[#F2EFE9] text-[#111113] light-editorial-grid py-20 sm:py-28 border-t border-[#111113]/15"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Chapter Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="mb-14 border-b border-[#111113]/25 pb-10"
        >
          <div className="flex items-center gap-3 mb-4">
            <span className="bg-[#E8DC1E] text-[#111113] border border-[#111113]/20 font-mono text-xs font-bold uppercase tracking-[0.18em] px-2.5 py-1">
              {toolkit.chapterTag}
            </span>
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#111113]/60">
              {toolkit.eyebrow}
            </span>
          </div>

          <h2 className="leading-[0.88] flex flex-wrap items-baseline gap-x-4">
            <span className="font-display text-5xl sm:text-7xl lg:text-8xl uppercase tracking-tight text-[#111113]">
              {toolkit.titleBold}
            </span>
            <span className="font-serif italic text-5xl sm:text-7xl lg:text-8xl text-[#111113]">
              {toolkit.titleItalic}
            </span>
          </h2>
        </motion.div>

        {/* Hairline-Divided Skill Rows */}
        <div className="divide-y divide-[#111113]/20 border-b border-[#111113]/20">
          {toolkit.categories.map((group, idx) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.04 }}
              className="py-5 sm:py-7 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-baseline"
            >
              {/* Category Label */}
              <div className="lg:col-span-3 flex flex-wrap items-center gap-2">
                <span className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#111113]/55">
                  {group.category}
                </span>
                {group.badge && (
                  <span className="font-mono text-[9px] font-bold uppercase tracking-widest bg-[#E8DC1E] text-[#111113] px-1.5 py-0.5">
                    {group.badge}
                  </span>
                )}
              </div>

              {/* Oversized Condensed Skill Words */}
              <div className="lg:col-span-9 flex flex-wrap items-baseline gap-x-4 sm:gap-x-6 gap-y-2.5">
                {group.skills.map((skill) => (
                  <span
                    key={skill.name}
                    className={`inline-block font-display text-2xl sm:text-4xl lg:text-[2.65rem] uppercase tracking-tight leading-none transition-all duration-200 cursor-default hover:-rotate-2 hover:scale-[1.06] ${
                      skill.featured
                        ? 'bg-[#E8DC1E] text-[#111113] px-2.5 py-1 hover:bg-[#E84A3C] hover:text-[#F2EFE9]'
                        : 'text-[#111113] hover:text-[#E84A3C]'
                    }`}
                  >
                    {skill.name}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
