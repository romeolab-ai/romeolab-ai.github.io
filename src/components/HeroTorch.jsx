import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Sparkles } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import PortraitSilhouette from './PortraitSilhouette';
import LightBulbSwitch from './LightBulbSwitch';

const clamp = (val, min, max) => Math.max(min, Math.min(max, val));

export default function HeroTorch({ onOpenPlainMode, lightsOn, onToggleLights }) {
  const heroRef = useRef(null);
  const [torch, setTorch] = useState({ x: 74, y: 54, active: false });
  const [mobileLit, setMobileLit] = useState(null);
  const { identity } = PORTFOLIO_DATA;

  // Smooth idle sweep gliding between shadowed left and portrait right until pointer moves
  useEffect(() => {
    if (torch.active || lightsOn) return;
    let frame = 0;
    let rafId;
    const animateIdle = () => {
      frame += 0.014;
      const idleX = 56 + Math.sin(frame) * 22;
      const idleY = 48 + Math.cos(frame * 0.85) * 14;
      setTorch((prev) => (prev.active ? prev : { x: idleX, y: idleY, active: false }));
      rafId = requestAnimationFrame(animateIdle);
    };
    rafId = requestAnimationFrame(animateIdle);
    return () => cancelAnimationFrame(rafId);
  }, [torch.active, lightsOn]);

  const handlePointerMove = (e) => {
    if (lightsOn) return;
    const rect = heroRef.current?.getBoundingClientRect();
    if (!rect) return;
    const xPct = ((e.clientX - rect.left) / rect.width) * 100;
    const yPct = ((e.clientY - rect.top) / rect.height) * 100;
    setTorch({
      x: clamp(xPct, 0, 100),
      y: clamp(yPct, 0, 100),
      active: true,
    });
  };

  // Compute how directly the torch spotlight illuminates the full right-side portrait
  const dxCenter = torch.x - 74;
  const dyCenter = torch.y - 54;
  const normalizedDist = Math.hypot(dxCenter / 36, dyCenter / 40);
  const beamOnSubject = clamp(1 - normalizedDist * 0.78, 0, 1);
  const litAmount = lightsOn ? 1 : beamOnSubject;
  const isMobilePop = lightsOn || (mobileLit !== null ? mobileLit : beamOnSubject > 0.45);

  // Multi-plane 3D depth separation: Acid-Yellow wall counter-shifts while full-height portrait pops forward
  const bgParallaxX = lightsOn ? -6 : clamp(dxCenter * -0.22, -10, 10);
  const bgParallaxY = lightsOn ? -4 : clamp(dyCenter * -0.18, -8, 8);
  const bgScale = (0.93 + litAmount * 0.09).toFixed(3);

  const fgShiftX = lightsOn ? 0 : clamp(dxCenter * 0.22, -10, 10);
  const fgLiftY = (18 - litAmount * 28).toFixed(1);
  const fgScale = (0.93 + litAmount * 0.125).toFixed(3);
  const rotateY = (lightsOn ? -2.4 : clamp(dxCenter * -0.15, -6.5, 6.5)).toFixed(2);
  const rotateX = (lightsOn ? 1.4 : clamp(dyCenter * 0.12, -4.5, 4.5)).toFixed(2);

  const fg3DTransform = `perspective(1200px) translate3d(${fgShiftX.toFixed(1)}px, ${fgLiftY}px, 0) scale(${fgScale}) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  const bg3DTransform = `perspective(1200px) translate3d(${bgParallaxX.toFixed(1)}px, ${bgParallaxY.toFixed(1)}px, 0) scale(${bgScale}) rotateX(${(Number(rotateX) * 0.45).toFixed(2)}deg) rotateY(${(Number(rotateY) * 0.45).toFixed(2)}deg)`;

  const fg3DDropShadow = `drop-shadow(0 ${Math.round(10 + litAmount * 22)}px ${Math.round(20 + litAmount * 38)}px rgba(0,0,0,${(0.55 + litAmount * 0.35).toFixed(2)})) drop-shadow(0 0 ${Math.round(litAmount * 34)}px rgba(232,220,30,${(litAmount * 0.36).toFixed(2)}))`;

  const torchMask = `radial-gradient(circle 380px at ${torch.x}% ${torch.y}%, rgba(0,0,0,1) 0%, rgba(0,0,0,0.92) 48%, rgba(0,0,0,0) 100%)`;

  return (
    <section
      id="hero"
      ref={heroRef}
      onMouseMove={handlePointerMove}
      onTouchMove={(e) => {
        if (e.touches[0]) handlePointerMove(e.touches[0]);
      }}
      className={`relative min-h-[100dvh] md:min-h-screen pt-14 overflow-hidden flex flex-col justify-between transition-colors duration-500 ${
        lightsOn
          ? 'bg-[#17171B] text-[#F2EFE9]'
          : 'bg-[#0B0B0D] text-[#F2EFE9] dark-blueprint-grid'
      }`}
    >
      <div className="editorial-grain absolute inset-0 pointer-events-none" />

      {/* Warm Whole-Room Ambient Glow when Lights are ON */}
      <motion.div
        initial={false}
        animate={{ opacity: lightsOn ? 1 : 0 }}
        transition={{ duration: 0.55 }}
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 74% 46%, rgba(232, 220, 30, 0.25), rgba(232, 220, 30, 0.06) 48%, transparent 78%)',
        }}
      />

      {/* Top Edition Bar + Hanging Creative Bulb Switch */}
      <div className="relative z-30 max-w-7xl w-full mx-auto px-4 sm:px-8 pt-2.5 md:pt-5 flex items-start justify-between gap-2 md:gap-3 border-b border-white/10 pb-2 md:pb-3.5">
        <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-x-6 gap-y-0.5 pt-0.5 md:pt-1 min-w-0">
          <span className="font-mono text-[8.5px] sm:text-[11px] tracking-[0.12em] sm:tracking-[0.22em] uppercase text-[#F2EFE9]/75 whitespace-nowrap">
            {identity.editionTag}
          </span>
          <span className="hidden sm:inline font-mono text-[11px] tracking-[0.22em] uppercase text-[#F2EFE9]/50">
            EST. {identity.year} — {identity.location.toUpperCase()}
          </span>
          <span className="sm:hidden font-mono text-[8.5px] tracking-[0.12em] uppercase text-[#F2EFE9]/45 whitespace-nowrap">
            EST. {identity.year} · {identity.shortLocation.toUpperCase()}
          </span>
        </div>

        {/* Hanging Bulb Switch in Upper-Right */}
        <div className="-mt-3 md:-mt-5 scale-[0.82] md:scale-100 origin-top-right shrink-0">
          <LightBulbSwitch lightsOn={lightsOn} onToggle={onToggleLights} />
        </div>
      </div>

      {/* MOBILE HERO VISUAL STAGE (< 768px): Full above-the-fold right-side cutout + 3D lighting */}
      <div
        onClick={() =>
          !lightsOn && setMobileLit((prev) => !(prev !== null ? prev : beamOnSubject > 0.45))
        }
        className="md:hidden relative flex-1 min-h-[220px] max-h-[340px] w-full overflow-hidden flex items-end justify-between px-4 pt-2 cursor-pointer"
        style={{ perspective: '950px' }}
      >
        {/* Torch radial glow on mobile stage */}
        <div
          className="absolute inset-0 pointer-events-none transition-opacity duration-500"
          style={{
            opacity: isMobilePop ? 1 : 0.35,
            background:
              'radial-gradient(circle 210px at 74% 48%, rgba(232, 220, 30, 0.24), transparent 72%)',
          }}
        />

        {/* Mobile Left Column: Outlined KUMAR + Compact Badges (strictly left of portrait) */}
        <div className="relative z-20 self-start pt-1 max-w-[54%]">
          <div className="flex items-center gap-1.5 mb-0.5">
            <span className="w-2.5 h-2.5 bg-[#E84A3C] inline-block" />
            <span className="font-mono text-[8.5px] uppercase tracking-[0.18em] text-[#F2EFE9]/70">
              FIG. 01
            </span>
          </div>
          <div
            className={`font-display text-[17.5vw] leading-[0.82] tracking-tight uppercase select-none transition-colors duration-300 ${
              isMobilePop ? 'text-stroke-white opacity-90' : 'text-stroke-dim'
            }`}
          >
            {identity.lastName}
          </div>

          {/* Left Callout Pills clear of right-side portrait */}
          <div className="mt-2.5 flex flex-col items-start gap-2">
            <span className="bg-[#E8DC1E] text-[#0B0B0D] font-mono text-[9.5px] font-bold uppercase tracking-wider px-2.5 py-1 shadow-md">
              {identity.annotations.primarySkillLabel}
            </span>
            <span className="border border-[#E84A3C] bg-[#0B0B0D]/60 text-[#F2EFE9] font-serif italic text-xs px-2.5 py-0.5 rounded-full">
              {identity.annotations.circledStat}
            </span>
          </div>
        </div>

        {/* Mobile Right-Side Full-Height Subject + Acid-Yellow Panel + 3D Popout */}
        <div className="absolute right-0 top-0 bottom-0 w-[62%] max-w-[270px] flex items-end justify-end pointer-events-none">
          <div
            className="absolute right-3 top-[12%] w-[68%] h-[54%] bg-[#E8DC1E] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{
              opacity: isMobilePop ? 0.96 : 0.3,
              transform: isMobilePop
                ? 'scale(1.03) translate3d(-4px, -3px, 0)'
                : 'scale(0.92)',
              boxShadow: isMobilePop ? '0 16px 38px rgba(232,220,30,0.28)' : 'none',
            }}
          />
          <div
            className="relative z-10 h-full flex items-end justify-end origin-bottom transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{
              transformOrigin: '80% bottom',
              transform: isMobilePop
                ? 'perspective(950px) translateY(-6px) scale(1.05) rotateY(-2deg)'
                : 'perspective(950px) translateY(8px) scale(0.95)',
              filter: isMobilePop
                ? 'brightness(1.03) contrast(1.05) drop-shadow(0 18px 34px rgba(0,0,0,0.8)) drop-shadow(0 0 22px rgba(232,220,30,0.32))'
                : 'brightness(0.58) contrast(1.18)',
            }}
          >
            <PortraitSilhouette
              portraitUrl={identity.portraitUrl}
              variant="hero-tall"
              className="!max-w-none h-[96%] w-auto"
            />
          </div>
        </div>

        {/* Bottom atmospheric fade so portrait melts smoothly into mobile headline */}
        <div
          className={`absolute inset-x-0 bottom-0 h-10 z-10 pointer-events-none bg-gradient-to-t ${
            lightsOn
              ? 'from-[#17171B] via-[#17171B]/75'
              : 'from-[#0B0B0D] via-[#0B0B0D]/75'
          } to-transparent`}
        />
      </div>

      {/* DESKTOP Layer 1: Moody Low-Key Shadow Layer (>= 768px, synchronized 3D fade as lit subject pops forward) */}
      {!lightsOn && (
        <div className="hidden md:block absolute inset-0 top-24 pointer-events-none overflow-hidden">
          <div className="max-w-7xl w-full mx-auto px-4 sm:px-8 relative z-20 h-full">
            <div className="pt-8 sm:pt-12 lg:pt-14">
              <div className="font-display text-[22vw] sm:text-[14.5vw] lg:text-[14rem] xl:text-[15.5rem] leading-[0.82] tracking-tight uppercase text-stroke-dim select-none">
                {identity.lastName}
              </div>
            </div>
          </div>

          {/* Synchronized Full Top-to-Bottom Portrait on Right */}
          <div
            className="hidden md:flex absolute right-0 top-0 bottom-0 items-end justify-end overflow-visible"
            style={{ perspective: '1200px' }}
          >
            <div className="relative h-full flex items-end justify-end">
              <div
                className="absolute right-[6%] top-[16%] w-[76%] h-[44%] bg-[#E8DC1E]/10"
                style={{
                  transform: bg3DTransform,
                  transition: 'transform 340ms cubic-bezier(0.22, 1, 0.36, 1)',
                }}
              />
              <div
                className="relative z-10 h-full flex items-end justify-end"
                style={{
                  opacity: clamp(0.46 - litAmount * 0.34, 0.1, 0.46),
                  filter: 'brightness(0.42) contrast(1.22)',
                  transform: fg3DTransform,
                  transformOrigin: '80% bottom',
                  transition:
                    'transform 320ms cubic-bezier(0.22, 1, 0.36, 1), opacity 280ms ease-out',
                }}
              >
                <PortraitSilhouette
                  portraitUrl={identity.portraitUrl}
                  variant="hero-tall"
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* DESKTOP Layer 2: Torch-Revealed OR Bulb-Flooded Full-Color 3D Layer (>= 768px) */}
      <motion.div
        initial={false}
        animate={
          lightsOn
            ? { clipPath: 'circle(160% at 90% 10%)' }
            : { clipPath: 'circle(150% at 50% 50%)' }
        }
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="hidden md:block absolute inset-0 top-24 pointer-events-none overflow-hidden"
        style={
          lightsOn
            ? {}
            : {
                WebkitMaskImage: torchMask,
                maskImage: torchMask,
              }
        }
      >
        {!lightsOn && (
          <div
            className="absolute inset-0"
            style={{
              background: `radial-gradient(circle 400px at ${torch.x}% ${torch.y}%, rgba(232, 220, 30, 0.24), transparent 72%)`,
            }}
          />
        )}

        <div className="max-w-7xl w-full mx-auto px-4 sm:px-8 relative z-20 h-full">
          {/* Upper Outlined Surname + Coral Square + Micro Tag */}
          <div className="relative pt-8 sm:pt-12 lg:pt-14">
            <div className="relative inline-block">
              <div
                className={`font-display text-[22vw] sm:text-[14.5vw] lg:text-[14rem] xl:text-[15.5rem] leading-[0.82] tracking-tight uppercase select-none ${
                  lightsOn ? 'text-stroke-white opacity-85' : 'text-stroke-white'
                }`}
              >
                {identity.lastName}
              </div>

              {/* Coral Red Square Accent & Micro Figure Caption */}
              <div className="hidden sm:flex items-center gap-2.5 absolute -top-7 left-[56%]">
                <span className="w-4 h-4 bg-[#E84A3C] inline-block shadow-md" />
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#F2EFE9]/80 whitespace-nowrap">
                  FIG. 01 — THE SUBJECT
                </span>
              </div>
            </div>

            {/* Yellow Arrow Annotation + Red Circled Stat */}
            <div className="hidden sm:flex items-center gap-3 lg:gap-5 mt-2 lg:mt-3 ml-1 md:ml-2 lg:ml-14">
              <div className="inline-flex items-center gap-2">
                <span className="bg-[#E8DC1E] text-[#0B0B0D] font-mono text-xs font-bold uppercase tracking-wider px-3 py-1 shadow-lg">
                  {identity.annotations.primarySkillLabel}
                </span>
                <svg
                  width="58"
                  height="30"
                  viewBox="0 0 68 38"
                  fill="none"
                  className="text-[#E8DC1E]"
                >
                  <path
                    d="M2 28C22 10 44 8 63 14M63 14L53 6M63 14L55 23"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>

              <div className="relative px-6 py-2">
                <svg
                  viewBox="0 0 220 72"
                  fill="none"
                  className="w-full h-full absolute inset-0 text-[#E84A3C]"
                  preserveAspectRatio="none"
                >
                  <ellipse
                    cx="110"
                    cy="36"
                    rx="102"
                    ry="28"
                    transform="rotate(-2.5 110 36)"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeDasharray="6 3"
                  />
                </svg>
                <span className="relative font-serif italic text-xl sm:text-2xl text-[#F2EFE9] tracking-wide whitespace-nowrap">
                  {identity.annotations.circledStat}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Full Top-to-Bottom Right-Side Portrait with Smooth 3D Depth Popup */}
        <div
          className="hidden md:flex absolute right-0 top-0 bottom-0 items-end justify-end overflow-visible"
          style={{ perspective: '1200px' }}
        >
          <div className="relative h-full flex items-end justify-end">
            {/* Plane 1: Acid-Yellow Architectural Backdrop Block */}
            <div
              className="absolute right-[6%] top-[16%] w-[76%] h-[44%] bg-[#E8DC1E]"
              style={{
                opacity: (0.28 + litAmount * 0.7).toFixed(2),
                transform: bg3DTransform,
                boxShadow: `0 ${Math.round(14 + litAmount * 22)}px ${Math.round(35 + litAmount * 45)}px rgba(232,220,30,${(0.16 + litAmount * 0.24).toFixed(2)})`,
                transition:
                  'transform 340ms cubic-bezier(0.22, 1, 0.36, 1), opacity 320ms ease-out, box-shadow 320ms ease-out',
              }}
            />

            {/* Plane 2: Volumetric Studio Rim-Light Halo */}
            <div
              className="absolute right-[4%] top-[6%] w-[90%] h-[82%] rounded-full bg-[#E8DC1E]/45 blur-3xl pointer-events-none"
              style={{
                opacity: (0.14 + litAmount * 0.78).toFixed(2),
                transform: `scale(${(0.84 + litAmount * 0.28).toFixed(3)})`,
                transition:
                  'transform 380ms cubic-bezier(0.22, 1, 0.36, 1), opacity 340ms ease-out',
              }}
            />

            {/* Plane 3: Full-Height Foreground Subject Pop-Out in 3D Space */}
            <div
              className="relative z-10 h-full flex items-end justify-end"
              style={{
                transform: fg3DTransform,
                transformOrigin: '80% bottom',
                filter: fg3DDropShadow,
                transition:
                  'transform 320ms cubic-bezier(0.22, 1, 0.36, 1), filter 320ms ease-out',
              }}
            >
              <PortraitSilhouette
                portraitUrl={identity.portraitUrl}
                variant="hero-tall"
              />
            </div>
          </div>
        </div>
      </motion.div>

      {/* Layer 3: Foreground Hero Typography + Mobile Above-The-Fold CTAs */}
      <div className="relative z-20 max-w-7xl w-full mx-auto px-4 sm:px-8 -mt-3 md:mt-auto pt-0 md:pt-36 pb-3.5 md:pb-10">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 mb-1.5 md:mb-3"
          >
            <span
              className={`w-2 h-2 md:w-2.5 md:h-2.5 rounded-full bg-[#E8DC1E] shrink-0 ${
                lightsOn ? '' : 'animate-pulse'
              }`}
            />
            <span className="font-mono text-[10px] md:text-[11px] uppercase tracking-[0.16em] md:tracking-[0.22em] text-[#E8DC1E]">
              {lightsOn ? (
                'STUDIO LIGHTS ON — FULL SUBJECT REVEALED.'
              ) : (
                <>
                  <span className="md:hidden">TAP SUBJECT OR FLIP THE BULB.</span>
                  <span className="hidden md:inline">MOVE THE TORCH. OR FLIP THE BULB.</span>
                </>
              )}
            </span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="font-mono text-[10px] sm:text-sm uppercase tracking-[0.22em] md:tracking-[0.26em] text-[#F2EFE9]/80 mb-1"
          >
            {identity.heroLabel}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.14 }}
            className="font-display text-[15.5vw] md:text-[8.5rem] lg:text-[9.8rem] leading-[0.84] tracking-tight uppercase text-[#F2EFE9] drop-shadow-[0_8px_24px_rgba(0,0,0,0.55)]"
          >
            {identity.firstName}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.22 }}
            className="mt-2 md:mt-4 text-[13.5px] sm:text-base md:text-xl text-[#F2EFE9]/90 font-sans max-w-sm lg:max-w-md xl:max-w-lg leading-snug md:leading-relaxed drop-shadow-[0_2px_12px_rgba(0,0,0,0.65)]"
          >
            {identity.tagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.3 }}
            className="mt-3 md:mt-6 flex flex-wrap items-center gap-2 md:gap-3"
          >
            <a
              href="#subject"
              className="inline-flex items-center gap-1 md:gap-2 px-3.5 py-2 md:px-5 md:py-2.5 rounded-full bg-[#E8DC1E] text-[#0B0B0D] font-mono text-[10px] md:text-xs font-bold uppercase tracking-[0.08em] md:tracking-[0.14em] hover:bg-[#F2EFE9] transition-colors whitespace-nowrap"
            >
              <span>Enter Chapter 01</span>
              <ArrowDown className="w-3 h-3 md:w-3.5 md:h-3.5" />
            </a>
            <button
              onClick={onOpenPlainMode}
              className="inline-flex items-center gap-1 md:gap-2 px-3.5 py-2 md:px-5 md:py-2.5 rounded-full border border-white/25 bg-[#0B0B0D]/60 backdrop-blur-sm text-[#F2EFE9] font-mono text-[10px] md:text-xs uppercase tracking-[0.08em] md:tracking-[0.14em] hover:border-[#E8DC1E] hover:text-[#E8DC1E] transition-colors cursor-pointer whitespace-nowrap"
            >
              <Sparkles className="w-3 h-3 md:w-3.5 md:h-3.5 text-[#E8DC1E]" />
              <span>Recruiter Plain Mode</span>
              <ArrowUpRight className="w-3 h-3 md:w-3.5 md:h-3.5" />
            </button>
          </motion.div>
        </div>
      </div>

      {/* Bottom Hero Metadata Bar */}
      <div className="relative z-20 max-w-7xl w-full mx-auto px-4 sm:px-8 pb-3 pt-2.5 md:pb-5 md:pt-3.5 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 md:gap-4 font-mono text-[9.5px] md:text-[11px] uppercase tracking-[0.14em] md:tracking-[0.18em] text-[#F2EFE9]/55">
        <span>CH. 00 — {lightsOn ? 'STUDIO LIT' : 'TORCH REVEAL'}</span>
        <span className="hidden sm:inline">@ROMEOAILAB · @PROMPTWITHROMEO</span>
        <span>SCROLL ↓</span>
      </div>
    </section>
  );
}
