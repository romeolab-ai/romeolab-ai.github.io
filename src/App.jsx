import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import HeroTorch from './components/HeroTorch';
import ChapterSubject from './components/ChapterSubject';
import ChapterCaseFiles from './components/ChapterCaseFiles';
import ChapterToolkit from './components/ChapterToolkit';
import ChapterEvidence from './components/ChapterEvidence';
import ChapterFinale from './components/ChapterFinale';
import PlainModeModal from './components/PlainModeModal';
import CaseFileModal from './components/CaseFileModal';
import { PORTFOLIO_DATA } from './data/portfolioData';

export default function App() {
  const [activeChapter, setActiveChapter] = useState('hero');
  const [plainModeOpen, setPlainModeOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [lightsOn, setLightsOn] = useState(false);

  useEffect(() => {
    const ids = PORTFOLIO_DATA.chapters.map((c) => c.id);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveChapter(entry.target.id);
          }
        });
      },
      { rootMargin: '-35% 0px -50% 0px', threshold: 0.01 },
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleJumpToProject = (project) => {
    setPlainModeOpen(false);
    setSelectedProject(project);
    const el = document.getElementById('case-files');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div
      className={`min-h-screen transition-colors duration-500 ${
        lightsOn ? 'bg-[#17171B]' : 'bg-[#0B0B0D]'
      } text-[#F2EFE9]`}
    >
      <Navbar
        activeChapter={activeChapter}
        onOpenPlainMode={() => setPlainModeOpen(true)}
        lightsOn={lightsOn}
        onToggleLights={() => setLightsOn((prev) => !prev)}
      />

      <main>
        <HeroTorch
          onOpenPlainMode={() => setPlainModeOpen(true)}
          lightsOn={lightsOn}
          onToggleLights={() => setLightsOn((prev) => !prev)}
        />
        <ChapterSubject />
        <ChapterCaseFiles
          onSelectProject={(p) => setSelectedProject(p)}
          lightsOn={lightsOn}
        />
        <ChapterToolkit />
        <ChapterEvidence />
        <ChapterFinale onOpenPlainMode={() => setPlainModeOpen(true)} />
      </main>

      <PlainModeModal
        isOpen={plainModeOpen}
        onClose={() => setPlainModeOpen(false)}
        onJumpToProject={handleJumpToProject}
      />

      <CaseFileModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
