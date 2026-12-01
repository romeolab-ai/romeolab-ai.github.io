import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Check, Copy, FileText, X } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export default function PlainModeModal({ isOpen, onClose, onJumpToProject }) {
  const { identity, contacts, caseFiles, plainMode } = PORTFOLIO_DATA;
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(contacts.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${contacts.email}`;
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-50 bg-[#0B0B0D]/98 text-[#F2EFE9] overflow-y-auto dark-blueprint-grid"
          role="dialog"
          aria-modal="true"
          aria-label="Executive Plain Summary Mode"
        >
          <div className="editorial-grain fixed inset-0 pointer-events-none" />

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 py-8 sm:py-12 min-h-screen flex flex-col justify-between">
            {/* Top Bar */}
            <div className="flex items-center justify-between gap-4 pb-6 border-b border-white/10">
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#E8DC1E]">
                  {plainMode.chapterTag}
                </span>
                <span className="hidden sm:inline text-white/30">·</span>
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-white/60">
                  {plainMode.eyebrow}
                </span>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#E84A3C]/70 bg-[#E84A3C]/10 text-[#F2EFE9] hover:bg-[#E84A3C] hover:text-white font-mono text-xs uppercase tracking-[0.16em] transition-colors cursor-pointer"
              >
                <span>Close</span>
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Split Executive Summary Content */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 py-10 sm:py-14 items-center">
              {/* Left Column */}
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.08 }}
                className="lg:col-span-7"
              >
                <p className="font-serif italic text-4xl sm:text-5xl lg:text-6xl leading-[1.02] text-[#F2EFE9] mb-5">
                  {plainMode.headline}
                </p>

                <h2 className="font-display text-5xl sm:text-7xl uppercase tracking-tight text-[#F2EFE9] leading-[0.9]">
                  {identity.fullName}
                </h2>

                <p className="mt-3 font-mono text-xs sm:text-sm uppercase tracking-[0.2em] text-[#E8DC1E]">
                  {identity.roleTitle.toUpperCase()} | GENAI CREATOR &amp; B.TECH CSE &apos;30
                </p>

                <p className="mt-5 text-base sm:text-lg text-white/75 leading-relaxed max-w-xl">
                  {identity.pitch}
                </p>

                {/* 3 Action Pills */}
                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <a
                    href={`mailto:${contacts.email}?subject=Opportunity%20for%20Pratyush%20Kumar`}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#E8DC1E] text-[#0B0B0D] font-mono text-xs font-bold uppercase tracking-[0.14em] hover:bg-[#F2EFE9] transition-colors"
                  >
                    <span>Let&apos;s Talk</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>

                  <a
                    href={contacts.resumeUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#F2EFE9] text-[#0B0B0D] font-mono text-xs font-bold uppercase tracking-[0.14em] hover:bg-[#E8DC1E] transition-colors"
                  >
                    <FileText className="w-4 h-4" />
                    <span>View My Resume</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      const el = document.getElementById('case-files');
                      if (el) el.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/25 text-[#F2EFE9] font-mono text-xs uppercase tracking-[0.14em] hover:border-[#E8DC1E] hover:text-[#E8DC1E] transition-colors cursor-pointer"
                  >
                    <span>Explore My Work</span>
                  </button>
                </div>

                {/* Copyable Email + Phone */}
                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <div className="inline-flex items-center gap-3 px-4 py-2.5 rounded-lg border border-white/15 bg-white/[0.04]">
                    <span className="font-mono text-sm text-[#F2EFE9]">
                      {contacts.email}
                    </span>
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-white/10 hover:bg-[#E8DC1E] hover:text-[#0B0B0D] font-mono text-[10px] uppercase tracking-wider transition-colors cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3 h-3" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                  <span className="font-mono text-xs text-white/55">
                    {contacts.phone}
                  </span>
                </div>
              </motion.div>

              {/* Right Column: 2x2 KPIs + Quick Project List */}
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.15 }}
                className="lg:col-span-5 space-y-8"
              >
                {/* 2x2 KPI Grid */}
                <div className="grid grid-cols-2 gap-4">
                  {plainMode.kpis.map((kpi) => (
                    <div
                      key={kpi.value}
                      className="p-4 rounded-lg border border-white/15 bg-[#121216]"
                    >
                      <div className="font-display text-2xl sm:text-3xl text-[#E8DC1E] leading-tight">
                        {kpi.value}
                      </div>
                      <div className="font-mono text-[10px] uppercase tracking-wider text-white/60 mt-1">
                        {kpi.label}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Compact Project List */}
                <div className="border-t border-white/15 pt-5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/45 mb-3">
                    FEATURED CASE FILES
                  </p>
                  <div className="divide-y divide-white/10">
                    {caseFiles.projects.map((p) => (
                      <button
                        key={p.slug}
                        type="button"
                        onClick={() => onJumpToProject(p)}
                        className="w-full py-3 flex items-center justify-between gap-3 text-left group cursor-pointer"
                      >
                        <div>
                          <span className="font-mono text-xs text-[#E8DC1E] mr-2.5">
                            {p.index}
                          </span>
                          <span className="font-sans text-sm sm:text-base font-medium text-[#F2EFE9] group-hover:text-[#E8DC1E] transition-colors">
                            {p.title}
                          </span>
                        </div>
                        <ArrowUpRight className="w-4 h-4 text-white/40 group-hover:text-[#E8DC1E] shrink-0 transition-colors" />
                      </button>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Bottom Links Bar */}
            <div className="pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 font-mono text-xs uppercase tracking-[0.16em]">
              <div className="flex flex-wrap items-center gap-5">
                <a
                  href={contacts.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-white/75 hover:text-[#E8DC1E]"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <a
                  href={contacts.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-white/75 hover:text-[#E8DC1E]"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <a
                  href={contacts.youtube}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-white/75 hover:text-[#E8DC1E]"
                >
                  <span>YouTube @RomeoAILab</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <a
                  href={contacts.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-white/75 hover:text-[#E8DC1E]"
                >
                  <span>Instagram</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
              <span className="text-white/40">{identity.location.toUpperCase()}</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
