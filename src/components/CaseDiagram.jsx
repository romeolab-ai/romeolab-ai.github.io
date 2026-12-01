import { useRef, useState } from 'react';
import { Radio, Cloud, MessageSquare, Database, Cpu, Volume2, Film, Sparkles, Palette } from 'lucide-react';

const BRAND_THEMES = [
  {
    id: 'charcoal',
    name: 'Obsidian Drop',
    swatch: '#111114',
    accent: '#E8DC1E',
    text: '#F2EFE9',
    tag: 'DROP 01 // DARK CORE',
  },
  {
    id: 'cyber',
    name: 'Acid Cyber',
    swatch: '#E8DC1E',
    accent: '#111113',
    text: '#111113',
    tag: 'DROP 02 // HIGH-VIS',
  },
  {
    id: 'crimson',
    name: 'Crimson Cupid',
    swatch: '#E84A3C',
    accent: '#F2EFE9',
    text: '#F2EFE9',
    tag: 'DROP 03 // ANIME CAPSULE',
  },
];

export default function CaseDiagram({ type, hint, lightsOn = false }) {
  const cardRef = useRef(null);
  const [spot, setSpot] = useState({ x: 52, y: 48, hovered: false });
  const [brandIdx, setBrandIdx] = useState(0);
  const [brandFont, setBrandFont] = useState('display'); // 'display' | 'serif'

  const handleMove = (e) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    setSpot({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      hovered: true,
    });
  };

  const activeBrand = BRAND_THEMES[brandIdx];

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMove}
      onMouseLeave={() => setSpot((s) => ({ ...s, hovered: false }))}
      className="relative rounded-lg border border-white/15 bg-[#09090B] overflow-hidden p-4 sm:p-5 select-none group"
    >
      {/* Torch Spotlight Aura (or Full Illumination when Lights are ON) */}
      <div
        className="absolute inset-0 pointer-events-none transition-all duration-500"
        style={{
          background: lightsOn
            ? 'radial-gradient(circle 480px at 50% 50%, rgba(232, 220, 30, 0.24), rgba(232, 220, 30, 0.06) 75%)'
            : `radial-gradient(circle 210px at ${spot.x}% ${spot.y}%, rgba(232, 220, 30, ${
                spot.hovered ? 0.22 : 0.1
              }), transparent 72%)`,
        }}
      />

      {/* Top Terminal Strip */}
      <div className="relative z-10 flex items-center justify-between gap-2 pb-3 mb-4 border-b border-white/10">
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-[#E84A3C]" />
          <span className="w-2 h-2 rounded-full bg-[#E8DC1E]" />
          <span className="w-2 h-2 rounded-full bg-white/30" />
        </div>
        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#E8DC1E]/80">
          {hint}
        </span>
      </div>

      {/* Variant 1: TrustCam Live Architecture Topology */}
      {type === 'trustcam' && (
        <div className="relative z-10 space-y-3">
          {/* Top Node Row */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 items-center">
            <div className="p-3 rounded border border-white/15 bg-[#121216] group-hover:border-[#E8DC1E]/40 transition-colors">
              <div className="flex items-center justify-between mb-1.5">
                <Radio className="w-4 h-4 text-[#E84A3C] animate-pulse" />
                <span className="font-mono text-[9px] text-[#E84A3C] uppercase tracking-wider">
                  LIVE RTMP
                </span>
              </div>
              <p className="font-mono text-xs font-bold text-[#F2EFE9]">4G Body Cam</p>
              <p className="font-mono text-[10px] text-white/50 mt-0.5">Kotlin Edge Stream</p>
            </div>

            <div className="p-3 rounded border border-[#E8DC1E]/40 bg-[#16161B] shadow-[0_0_24px_rgba(232,220,30,0.08)]">
              <div className="flex items-center justify-between mb-1.5">
                <Cloud className="w-4 h-4 text-[#E8DC1E]" />
                <span className="font-mono text-[9px] text-[#E8DC1E] uppercase tracking-wider">
                  WEBRTC SFU
                </span>
              </div>
              <p className="font-mono text-xs font-bold text-[#F2EFE9]">LiveKit Cloud</p>
              <p className="font-mono text-[10px] text-white/50 mt-0.5">Supabase Auth Room</p>
            </div>

            <div className="space-y-2">
              <div className="p-2.5 rounded border border-white/15 bg-[#121216] flex items-center gap-2.5">
                <MessageSquare className="w-4 h-4 text-[#E8DC1E] shrink-0" />
                <div>
                  <p className="font-mono text-[11px] font-bold text-[#F2EFE9]">WhatsApp Viewer</p>
                  <p className="font-mono text-[9px] text-white/50">Zero-App Instant Link</p>
                </div>
              </div>
              <div className="p-2.5 rounded border border-white/15 bg-[#121216] flex items-center gap-2.5">
                <Database className="w-4 h-4 text-white/75 shrink-0" />
                <div>
                  <p className="font-mono text-[11px] font-bold text-[#F2EFE9]">Cloudflare R2</p>
                  <p className="font-mono text-[9px] text-white/50">Proof Recording Vault</p>
                </div>
              </div>
            </div>
          </div>

          {/* Signal Trace Bar */}
          <div className="pt-2 flex items-center gap-2">
            <span className="font-mono text-[9px] uppercase tracking-widest text-white/45">
              LATENCY &lt; 450MS
            </span>
            <div className="flex-1 h-1.5 rounded-full bg-white/10 overflow-hidden">
              <div className="h-full w-3/4 bg-gradient-to-r from-[#E84A3C] via-[#E8DC1E] to-[#E8DC1E] rounded-full animate-pulse" />
            </div>
            <span className="font-mono text-[9px] uppercase tracking-widest text-[#E8DC1E]">
              VERIFIED
            </span>
          </div>
        </div>
      )}

      {/* Variant 2: @RomeoAILab Motion Pipeline */}
      {type === 'pipeline' && (
        <div className="relative z-10 space-y-3">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {[
              { icon: Sparkles, step: '01', title: 'Gemini Prompt', sub: 'Hinglish Script', accent: '#E8DC1E' },
              { icon: Volume2, step: '02', title: 'edge-tts Audio', sub: 'Auto Voiceover', accent: '#F2EFE9' },
              { icon: Cpu, step: '03', title: 'OpenCV / FFmpeg', sub: 'Collage Render', accent: '#E8DC1E' },
              { icon: Film, step: '04', title: 'Final Short', sub: 'CapCut Export', accent: '#E84A3C' },
            ].map((node) => {
              const Icon = node.icon;
              return (
                <div
                  key={node.step}
                  className="p-2.5 rounded border border-white/15 bg-[#121216] hover:border-[#E8DC1E]/50 transition-colors"
                >
                  <div className="flex items-center justify-between mb-2">
                    <Icon className="w-3.5 h-3.5" style={{ color: node.accent }} />
                    <span className="font-mono text-[9px] text-white/40">{node.step}</span>
                  </div>
                  <p className="font-mono text-[11px] font-bold text-[#F2EFE9] leading-tight">
                    {node.title}
                  </p>
                  <p className="font-mono text-[9px] text-white/50 mt-0.5">{node.sub}</p>
                </div>
              );
            })}
          </div>

          {/* Documentary Timeline Visualizer */}
          <div className="p-2.5 rounded border border-white/10 bg-[#121216] space-y-1.5">
            <div className="flex items-center justify-between font-mono text-[9px] text-white/45 uppercase">
              <span>TIMELINE // REEL_RENDER.MP4</span>
              <span className="text-[#E8DC1E]">1080×1920 · 60FPS</span>
            </div>
            <div className="grid grid-cols-12 gap-1 h-2.5">
              <div className="col-span-4 rounded-sm bg-[#E8DC1E]" />
              <div className="col-span-3 rounded-sm bg-[#E84A3C]" />
              <div className="col-span-3 rounded-sm bg-white/75" />
              <div className="col-span-2 rounded-sm bg-[#E8DC1E]/60" />
            </div>
            <div className="grid grid-cols-12 gap-1 h-1.5">
              <div className="col-span-7 rounded-sm bg-white/20" />
              <div className="col-span-5 rounded-sm bg-[#E8DC1E]/40" />
            </div>
          </div>
        </div>
      )}

      {/* Variant 3: BUDU & CUPID Interactive Swatch & Typography Switcher */}
      {type === 'brand-switcher' && (
        <div className="relative z-10 space-y-3">
          {/* Interactive Controls */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              <Palette className="w-3.5 h-3.5 text-[#E8DC1E] mr-1" />
              {BRAND_THEMES.map((theme, idx) => (
                <button
                  key={theme.id}
                  type="button"
                  onClick={() => setBrandIdx(idx)}
                  className={`px-2 py-1 rounded font-mono text-[9px] uppercase tracking-wider border transition-all cursor-pointer ${
                    brandIdx === idx
                      ? 'border-[#E8DC1E] bg-[#E8DC1E] text-[#0B0B0D] font-bold'
                      : 'border-white/15 bg-[#121216] text-white/70 hover:text-white'
                  }`}
                >
                  {theme.name}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setBrandFont('display')}
                className={`px-2 py-1 rounded font-mono text-[9px] uppercase border cursor-pointer ${
                  brandFont === 'display'
                    ? 'border-white/50 text-white bg-white/10'
                    : 'border-white/15 text-white/45'
                }`}
              >
                CONDENSED
              </button>
              <button
                type="button"
                onClick={() => setBrandFont('serif')}
                className={`px-2 py-1 rounded font-mono text-[9px] uppercase border cursor-pointer ${
                  brandFont === 'serif'
                    ? 'border-white/50 text-white bg-white/10'
                    : 'border-white/15 text-white/45'
                }`}
              >
                SERIF
              </button>
            </div>
          </div>

          {/* Live Apparel Hang-Tag & Identity Preview */}
          <div
            className="rounded border border-white/15 p-4 transition-colors duration-300 flex items-center justify-between gap-4"
            style={{
              backgroundColor: activeBrand.swatch,
              color: activeBrand.text,
            }}
          >
            <div>
              <span
                className="font-mono text-[9px] uppercase tracking-[0.2em] px-1.5 py-0.5 inline-block mb-1.5"
                style={{
                  backgroundColor: activeBrand.accent,
                  color: activeBrand.swatch === '#E8DC1E' ? '#F2EFE9' : '#0B0B0D',
                }}
              >
                {activeBrand.tag}
              </span>
              <div
                className={`text-2xl sm:text-3xl leading-none ${
                  brandFont === 'display'
                    ? 'font-display uppercase tracking-wide'
                    : 'font-serif italic tracking-normal'
                }`}
              >
                BUDU × CUPID
              </div>
              <p className="font-mono text-[10px] opacity-75 mt-1">
                ANIME STREETWEAR · CAPSULE SYSTEM
              </p>
            </div>

            <div
              className="w-16 h-16 rounded-full border-2 flex items-center justify-center font-mono text-[10px] font-bold tracking-widest shrink-0"
              style={{ borderColor: activeBrand.accent }}
            >
              2026
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
