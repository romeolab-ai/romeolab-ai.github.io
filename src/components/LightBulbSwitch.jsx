import { motion } from 'framer-motion';

export default function LightBulbSwitch({ lightsOn, onToggle }) {
  return (
    <div className="relative z-30 flex flex-col items-center select-none">
      {/* Hanging Wire / Cord from Hero top */}
      <motion.div
        animate={{ height: lightsOn ? 38 : 32 }}
        transition={{ type: 'spring', stiffness: 280, damping: 16 }}
        className="w-[1.5px] bg-gradient-to-b from-white/30 to-[#E8DC1E]/80"
      />

      {/* Tactile Bulb Button */}
      <motion.button
        type="button"
        onClick={onToggle}
        whileHover={{ scale: 1.08, y: 3 }}
        whileTap={{ scale: 0.94, y: 8 }}
        aria-pressed={lightsOn}
        aria-label={lightsOn ? 'Turn studio lights off' : 'Light up the whole page'}
        className="group relative flex flex-col items-center cursor-pointer focus:outline-none"
      >
        {/* Ambient Glow Halo */}
        <motion.div
          animate={{
            opacity: lightsOn ? 0.95 : 0.35,
            scale: lightsOn ? 1.45 : 1,
          }}
          transition={{ duration: 0.4 }}
          className="absolute -inset-4 rounded-full bg-[#E8DC1E]/35 blur-xl pointer-events-none"
        />

        {/* Bulb SVG */}
        <svg
          width="48"
          height="62"
          viewBox="0 0 48 62"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="relative drop-shadow-[0_4px_14px_rgba(232,220,30,0.35)]"
        >
          {/* Socket Cap */}
          <rect
            x="17"
            y="2"
            width="14"
            height="10"
            rx="2"
            fill="#1D1D22"
            stroke="#E8DC1E"
            strokeOpacity="0.6"
            strokeWidth="1.2"
          />
          <line x1="17" y1="6" x2="31" y2="6" stroke="#E8DC1E" strokeOpacity="0.35" />

          {/* Glass Globe */}
          <path
            d="M11 25C11 17.8 16.8 12 24 12C31.2 12 37 17.8 37 25C37 29.8 34.4 33.4 31.4 36.8C30 38.4 29.5 40.4 29.5 42.5H18.5C18.5 40.4 18 38.4 16.6 36.8C13.6 33.4 11 29.8 11 25Z"
            fill={lightsOn ? '#E8DC1E' : '#141418'}
            fillOpacity={lightsOn ? '0.96' : '0.9'}
            stroke={lightsOn ? '#FAF8F0' : '#E8DC1E'}
            strokeWidth="1.8"
          />

          {/* Filament Coil */}
          <path
            d="M20 42V31L22 27L24 31L26 27L28 31V42"
            stroke={lightsOn ? '#111113' : '#E8DC1E'}
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Rays when Lit */}
          {lightsOn && (
            <g stroke="#E8DC1E" strokeWidth="1.8" strokeLinecap="round">
              <line x1="2" y1="25" x2="7" y2="25" />
              <line x1="41" y1="25" x2="46" y2="25" />
              <line x1="6" y1="12" x2="10" y2="16" />
              <line x1="42" y1="12" x2="38" y2="16" />
              <line x1="7" y1="38" x2="11" y2="34" />
              <line x1="41" y1="38" x2="37" y2="34" />
            </g>
          )}
        </svg>

        {/* Pill Caption */}
        <span
          className={`mt-1.5 px-2.5 py-0.5 rounded-full font-mono text-[9px] font-bold uppercase tracking-[0.16em] border transition-all whitespace-nowrap ${
            lightsOn
              ? 'bg-[#E8DC1E] text-[#0B0B0D] border-[#E8DC1E] shadow-[0_0_18px_rgba(232,220,30,0.45)]'
              : 'bg-[#121216]/95 text-[#E8DC1E] border-[#E8DC1E]/50 group-hover:bg-[#E8DC1E] group-hover:text-[#0B0B0D]'
          }`}
        >
          {lightsOn ? 'LIGHTS ON · DIM' : 'TURN LIGHTS ON'}
        </span>
      </motion.button>
    </div>
  );
}
