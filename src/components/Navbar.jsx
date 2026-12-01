import { motion, useScroll, useSpring } from 'framer-motion';
import { Lightbulb } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export default function Navbar({
  activeChapter,
  onOpenPlainMode,
  lightsOn,
  onToggleLights,
}) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-[#0B0B0D]/90 backdrop-blur-md border-b border-white/10">
      {/* Top hairline progress track */}
      <motion.div
        style={{ scaleX }}
        className="h-[2.5px] bg-[#E8DC1E] origin-left w-full"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-8 h-14 flex items-center justify-between gap-3">
        {/* Monogram */}
        <button
          onClick={() => scrollToSection('hero')}
          className="group flex items-center gap-2 font-mono text-sm font-bold tracking-[0.2em] text-[#F2EFE9] hover:text-[#E8DC1E] transition-colors cursor-pointer"
          aria-label="Scroll to top"
        >
          <span className="inline-flex items-center justify-center px-2 py-1 border border-white/20 group-hover:border-[#E8DC1E] transition-colors">
            P<span className="text-[#E8DC1E] mx-0.5">·</span>K
          </span>
        </button>

        {/* Chapter Links */}
        <nav
          aria-label="Portfolio chapters"
          className="hidden lg:flex items-center gap-1 xl:gap-2"
        >
          {PORTFOLIO_DATA.chapters
            .filter((ch) => ch.id !== 'hero')
            .map((ch) => {
              const isActive = activeChapter === ch.id;
              return (
                <button
                  key={ch.id}
                  onClick={() => scrollToSection(ch.id)}
                  className={`px-3 py-1.5 rounded-full font-mono text-[11px] uppercase tracking-[0.14em] whitespace-nowrap shrink-0 transition-all flex items-center gap-1.5 cursor-pointer ${
                    isActive
                      ? 'text-[#E8DC1E] bg-white/[0.06]'
                      : 'text-[#F2EFE9]/60 hover:text-[#F2EFE9]'
                  }`}
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full transition-colors ${
                      isActive ? 'bg-[#E8DC1E]' : 'bg-white/25'
                    }`}
                  />
                  <span>{ch.label}</span>
                </button>
              );
            })}
        </nav>

        {/* Global Lights Switch + Plain Mode */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleLights}
            aria-pressed={lightsOn}
            title="Toggle full-page studio lights"
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border font-mono text-[11px] uppercase tracking-[0.12em] whitespace-nowrap shrink-0 transition-all cursor-pointer ${
              lightsOn
                ? 'bg-[#E8DC1E] text-[#0B0B0D] border-[#E8DC1E] font-bold shadow-[0_0_16px_rgba(232,220,30,0.35)]'
                : 'border-white/20 text-[#F2EFE9]/80 hover:border-[#E8DC1E] hover:text-[#E8DC1E]'
            }`}
          >
            <Lightbulb className="w-3.5 h-3.5 shrink-0" />
            <span className="hidden sm:inline">{lightsOn ? 'Lit' : 'Lights'}</span>
          </button>

          <button
            onClick={onOpenPlainMode}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-white/20 hover:border-[#E8DC1E] bg-white/[0.03] hover:bg-[#E8DC1E] text-[#F2EFE9] hover:text-[#0B0B0D] font-mono text-[11px] uppercase tracking-[0.14em] whitespace-nowrap shrink-0 transition-all cursor-pointer"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#E8DC1E]" />
            <span>Plain Mode</span>
          </button>
        </div>
      </div>
    </header>
  );
}
