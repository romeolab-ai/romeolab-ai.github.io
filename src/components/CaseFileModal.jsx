import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, X } from 'lucide-react';
import CaseDiagram from './CaseDiagram';

export default function CaseFileModal({ project, onClose }) {
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && project) onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={project.title}
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-xl border border-white/20 bg-[#0B0B0D] text-[#F2EFE9] p-6 sm:p-8 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4 pb-5 border-b border-white/10">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#E8DC1E]">
                  CASE FILE // {project.index}
                </span>
                <h3 className="font-display text-3xl sm:text-5xl uppercase tracking-tight mt-1">
                  {project.title}
                </h3>
                <p className="font-mono text-xs text-white/55 mt-1">
                  {project.category}
                </p>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="p-2 rounded-full border border-white/20 hover:border-[#E8DC1E] hover:text-[#E8DC1E] transition-colors cursor-pointer"
                aria-label="Close case file modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="mt-5 text-sm sm:text-base text-white/80 leading-relaxed">
              {project.description}
            </p>

            <div className="mt-6">
              <CaseDiagram type={project.diagramType} hint={project.diagramHint} />
            </div>

            {/* Deep-Dive Architecture Steps */}
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3">
              {project.deepDive.architectureNodes.map((node) => (
                <div
                  key={node.step}
                  className="p-4 rounded-lg border border-white/15 bg-[#121216]"
                >
                  <div className="font-mono text-[10px] uppercase tracking-widest text-[#E8DC1E] mb-1.5">
                    {node.step}
                  </div>
                  <h4 className="font-sans text-sm font-bold text-[#F2EFE9]">
                    {node.title}
                  </h4>
                  <p className="mt-1.5 text-xs text-white/65 leading-relaxed">
                    {node.detail}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
              <span className="font-mono text-[11px] text-white/50">
                {project.deepDive.liveDemoNote}
              </span>
              <a
                href={project.secondaryAction.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#E8DC1E] text-[#0B0B0D] font-mono text-xs font-bold uppercase tracking-wider hover:bg-[#F2EFE9] transition-colors"
              >
                <span>{project.secondaryAction.label}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
