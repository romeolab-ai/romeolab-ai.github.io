import { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useMotionValueEvent } from 'framer-motion';
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import CaseDiagram from './CaseDiagram';

export default function ChapterCaseFiles({ onSelectProject, lightsOn = false }) {
  const { caseFiles } = PORTFOLIO_DATA;
  const containerRef = useRef(null);
  const [activeSlide, setActiveSlide] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 56px', 'end end'],
  });

  // Dwell plateaus at 01 (0..0.06), 02 (0.46..0.56), and 03 (0.94..1) prevent edge clipping
  const trackX = useTransform(
    scrollYProgress,
    [0, 0.06, 0.46, 0.56, 0.94, 1],
    ['0%', '0%', '-33.3333%', '-33.3333%', '-66.6667%', '-66.6667%'],
  );
  const progressBarScale = useTransform(scrollYProgress, [0, 1], [0.33, 1]);

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (latest < 0.3) setActiveSlide(0);
    else if (latest < 0.74) setActiveSlide(1);
    else setActiveSlide(2);
  });

  const jumpToSlide = (idx) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const absoluteTop = window.scrollY + rect.top - 56;
    const scrollableDistance = el.offsetHeight - window.innerHeight + 56;
    const ratio = idx === 0 ? 0.02 : idx === 1 ? 0.51 : 0.97;
    window.scrollTo({
      top: absoluteTop + scrollableDistance * ratio,
      behavior: 'smooth',
    });
  };

  return (
    <section
      id="case-files"
      ref={containerRef}
      className={`relative text-[#F2EFE9] dark-blueprint-grid lg:h-[260vh] scroll-mt-14 transition-colors duration-500 ${
        lightsOn ? 'bg-[#17171B]' : 'bg-[#0B0B0D]'
      }`}
    >
      <div className="editorial-grain absolute inset-0 pointer-events-none" />

      {/* Desktop Sticky Horizontal Stage */}
      <div className="lg:sticky lg:top-14 lg:h-[calc(100vh-3.5rem)] flex flex-col justify-center py-16 lg:py-0 overflow-hidden">
        <div className="max-w-7xl w-full mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Sticky Left Rail */}
            <div className="lg:col-span-4 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <span className="bg-[#E8DC1E] text-[#0B0B0D] font-mono text-xs font-bold uppercase tracking-[0.18em] px-2.5 py-1">
                    {caseFiles.chapterTag}
                  </span>
                  <span className="font-mono text-xs uppercase tracking-[0.2em] text-white/55">
                    {caseFiles.eyebrow}
                  </span>
                </div>

                <h2 className="leading-[0.88]">
                  <span className="block font-display text-5xl sm:text-6xl xl:text-7xl uppercase tracking-tight text-[#F2EFE9]">
                    {caseFiles.titleBold}
                  </span>
                  <span className="block font-serif italic text-4xl sm:text-5xl xl:text-6xl text-[#E8DC1E] mt-1">
                    {caseFiles.titleItalic}
                  </span>
                </h2>

                <p className="mt-5 text-sm sm:text-base text-white/70 leading-relaxed max-w-md">
                  {caseFiles.teaser}
                </p>
              </div>

              {/* Desktop Slide Nav + Progress Bar */}
              <div className="hidden lg:block mt-10 pt-6 border-t border-white/10">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    {caseFiles.projects.map((p, idx) => (
                      <button
                        key={p.slug}
                        type="button"
                        onClick={() => jumpToSlide(idx)}
                        className={`px-2.5 py-1 font-mono text-xs uppercase tracking-widest border transition-all cursor-pointer ${
                          activeSlide === idx
                            ? 'border-[#E8DC1E] bg-[#E8DC1E] text-[#0B0B0D] font-bold'
                            : 'border-white/20 text-white/60 hover:border-white/50 hover:text-white'
                        }`}
                      >
                        {p.index}
                      </button>
                    ))}
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => jumpToSlide(Math.max(0, activeSlide - 1))}
                      disabled={activeSlide === 0}
                      className="p-1.5 rounded border border-white/20 text-white/70 hover:border-[#E8DC1E] hover:text-[#E8DC1E] disabled:opacity-30 cursor-pointer"
                      aria-label="Previous project"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => jumpToSlide(Math.min(2, activeSlide + 1))}
                      disabled={activeSlide === 2}
                      className="p-1.5 rounded border border-white/20 text-white/70 hover:border-[#E8DC1E] hover:text-[#E8DC1E] disabled:opacity-30 cursor-pointer"
                      aria-label="Next project"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Progress Track */}
                <div className="h-[2px] w-full bg-white/15 overflow-hidden">
                  <motion.div
                    style={{ scaleX: progressBarScale }}
                    className="h-full bg-[#E8DC1E] origin-left"
                  />
                </div>
                <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.18em] text-white/45">
                  SCROLL TO ADVANCE CASE FILES · {activeSlide + 1} / {caseFiles.projects.length}
                </p>
              </div>
            </div>

            {/* Right Horizontal Track (Desktop) */}
            <div className="hidden lg:block lg:col-span-8 overflow-hidden">
              <motion.div style={{ x: trackX }} className="flex w-[300%]">
                {caseFiles.projects.map((project) => (
                  <div key={project.slug} className="w-1/3 px-2 box-border">
                    <ProjectCard
                      project={project}
                      onSelectProject={onSelectProject}
                      lightsOn={lightsOn}
                    />
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Mobile / Tablet Vertical Stack */}
            <div className="lg:hidden space-y-8">
              {caseFiles.projects.map((project) => (
                <ProjectCard
                  key={project.slug}
                  project={project}
                  onSelectProject={onSelectProject}
                  lightsOn={lightsOn}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project, onSelectProject, lightsOn }) {
  return (
    <article className="rounded-xl border border-white/15 bg-[#111115]/95 p-5 sm:p-7 shadow-2xl">
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* Left Project Metadata */}
        <div className="xl:col-span-6">
          <div className="flex items-baseline gap-4 mb-3">
            <span className="font-display text-5xl sm:text-6xl leading-none text-stroke-yellow">
              {project.index}
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/55">
              {project.category}
            </span>
          </div>

          <h3 className="font-display text-3xl sm:text-4xl uppercase tracking-tight text-[#F2EFE9] leading-[0.95]">
            {project.title}
          </h3>

          <p className="mt-3 text-sm text-white/75 leading-relaxed">
            {project.description}
          </p>

          {/* Tech Stack Tags */}
          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-1 rounded border border-white/15 bg-white/[0.04] font-mono text-[10px] uppercase tracking-wider text-white/80"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="mt-5 flex flex-wrap items-center gap-2.5">
            {project.primaryAction.type === 'modal' ? (
              <button
                type="button"
                onClick={() => onSelectProject(project)}
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#E8DC1E] text-[#0B0B0D] font-mono text-[11px] font-bold uppercase tracking-[0.14em] hover:bg-[#F2EFE9] transition-colors cursor-pointer"
              >
                <span>{project.primaryAction.label}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            ) : (
              <a
                href={project.primaryAction.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#E8DC1E] text-[#0B0B0D] font-mono text-[11px] font-bold uppercase tracking-[0.14em] hover:bg-[#F2EFE9] transition-colors"
              >
                <span>{project.primaryAction.label}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            )}

            <a
              href={project.secondaryAction.url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 border border-white/25 text-[#F2EFE9] font-mono text-[11px] uppercase tracking-[0.14em] hover:border-[#E8DC1E] hover:text-[#E8DC1E] transition-colors"
            >
              <span>{project.secondaryAction.label}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Right Interactive Dark Diagram + 4 Impact Metrics */}
        <div className="xl:col-span-6 space-y-4">
          <CaseDiagram
            type={project.diagramType}
            hint={project.diagramHint}
            lightsOn={lightsOn}
          />

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 border-t border-white/10">
            {project.metrics.map((m) => (
              <div key={m.label}>
                <div className="font-display text-lg sm:text-xl text-[#E8DC1E] leading-none">
                  {m.value}
                </div>
                <div className="font-mono text-[9px] uppercase tracking-wider text-white/55 mt-1 leading-snug">
                  {m.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
