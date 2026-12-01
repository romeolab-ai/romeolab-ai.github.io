export const PORTFOLIO_DATA = {
  identity: {
    firstName: 'PRATYUSH',
    lastName: 'KUMAR',
    fullName: 'PRATYUSH KUMAR',
    monogram: 'P·K',
    roleTitle: 'AI Creative Technologist',
    tagline:
      'AI Creative Technologist. Generative AI Creator, Prompt Engineer & B.Tech CSE Student.',
    pitch:
      'I bridge code, generative AI pipelines, and bold visual design — turning emerging workflows into live-streamed startup MVPs, automated media engines, and distinctive brand ecosystems.',
    location: 'Greater Noida, Uttar Pradesh, India',
    shortLocation: 'Greater Noida, IN',
    // Cropped transparent-background portrait from uploaded studio photo
    portraitUrl: './pratyush-portrait.png',
    heroLabel: 'PRATYUSH KUMAR — B.TECH CSE',
    editionTag: 'A PORTFOLIO IN FIVE CHAPTERS',
    year: '2026',
    annotations: {
      circledStat: '100+ AI Prompts',
      primarySkillLabel: 'AI Creative Tech',
    },
  },

  contacts: {
    email: 'pratyushpratapsingh5@gmail.com',
    phone: '+91-7084475058',
    resumeUrl: './Pratyush_Kumar_Resume.pdf',
    github: 'https://github.com/romeolab-ai',
    linkedin: 'https://www.linkedin.com/in/pratyush-kumar-ai',
    youtube: 'https://youtube.com/@RomeoAILab',
    instagram: 'https://instagram.com/promptwithromeo',
  },

  chapters: [
    { id: 'hero', num: '00', label: 'Intro' },
    { id: 'subject', num: '01', label: 'Subject' },
    { id: 'case-files', num: '02', label: 'Case Files' },
    { id: 'toolkit', num: '03', label: 'Toolkit' },
    { id: 'evidence', num: '04', label: 'Evidence' },
    { id: 'hire', num: '05', label: 'Hire Me' },
  ],

  subject: {
    chapterTag: 'CH. 01',
    sectionTitle: 'The subject',
    portraitUrl: './pratyush-subject-overpass.png',
    statementBold: 'BUILDING AT THE INTERSECTION',
    statementItalic: 'of code, generative AI, and visual design.',
    figureCaption: 'FIG. 01 — PRATYUSH KUMAR, GREATER NOIDA, UTTAR PRADESH, INDIA',
    // Highlighted phrases match user spec verbatim
    bioSegments: [
      { text: 'I’m a first-year B.Tech CSE student and ', highlight: false },
      { text: 'AI Creative Technologist', highlight: true },
      { text: ' building at the intersection of code, ', highlight: false },
      { text: 'generative AI', highlight: true },
      { text: ', and visual design. From prototyping ', highlight: false },
      { text: 'live-streamed startup MVPs', highlight: true },
      { text: ' to running ', highlight: false },
      { text: 'automated content pipelines', highlight: true },
      { text: ' at @RomeoAILab, I turn emerging AI workflows into ', highlight: false },
      { text: 'high-impact digital products', highlight: true },
      { text: ' and brand identities.', highlight: false },
    ],
    secondaryParagraph:
      'Whether engineering low-latency camera-to-WhatsApp prototypes, orchestrating Python + FFmpeg motion pipelines, or crafting streetwear brand worlds, every build combines systems thinking with crisp motion.',
    specs: [
      {
        label: 'DEGREE',
        value: 'B.Tech in Computer Science & Engineering (CSE Core)',
      },
      {
        label: 'INSTITUTION',
        value: 'G.N. Group of Institutes, Greater Noida (AKTU)',
      },
      {
        label: 'PERIOD',
        value: '2026 – 2030 (1st Year, Sem 1)',
      },
      {
        label: 'PREVIOUS EDUCATION',
        value: 'Class 12 CBSE — PCM & Computer Science (2025–26)',
      },
      {
        label: 'CORE FOCUS',
        value: 'Generative AI, Prompt Engineering, Motion Graphics, Full-Stack Prototyping',
      },
      {
        label: 'BASE',
        value: 'Greater Noida, UP, India',
      },
    ],
  },

  caseFiles: {
    chapterTag: 'CH. 02',
    eyebrow: 'CASE FILES',
    titleBold: 'THREE SYSTEMS.',
    titleItalic: 'Built in 2026.',
    teaser:
      'A live-streamed doorstep verification prototype, an end-to-end automated Hinglish AI motion-graphics engine, and a streetwear brand ecosystem. The diagrams are dark — bring the torch.',
    projects: [
      {
        index: '01',
        slug: 'trustcam-live',
        category: 'B2B STARTUP PROTOTYPE · LIVE VIDEO VERIFICATION',
        title: 'TRUSTCAM LIVE (NAZAR)',
        description:
          'Early-stage B2B startup prototype for live-streamed doorstep home-service verification using 4G body cameras and instant WhatsApp homeowner viewing links.',
        tags: [
          'Next.js',
          'LiveKit Cloud',
          'Supabase',
          'Cloudflare R2',
          'WhatsApp API',
          'Kotlin',
        ],
        primaryAction: {
          label: 'INSPECT ARCHITECTURE',
          type: 'modal',
        },
        secondaryAction: {
          label: 'GITHUB REPO',
          url: 'https://github.com/romeolab-ai',
        },
        diagramType: 'trustcam',
        diagramHint: 'HOVER TO ILLUMINATE STREAM TOPOLOGY',
        metrics: [
          { value: '4G RTMP', label: 'Real-time body-cam stream' },
          { value: 'ZERO-APP', label: 'Homeowner WhatsApp link' },
          { value: 'R2 CLOUD', label: 'Encrypted proof archive' },
          { value: 'NOIDA', label: 'Greater Noida pilot ready' },
        ],
        deepDive: {
          liveDemoNote: '[LIVE_DEMO_URL] — Prototype stream topology simulated locally',
          architectureNodes: [
            {
              step: '01 / EDGE',
              title: '4G Body Camera (Kotlin / RTMP)',
              detail: 'Field technician activates hardware stream with GPS timestamp & session token.',
            },
            {
              step: '02 / MEDIA SFU',
              title: 'LiveKit Cloud Ingress',
              detail: 'Sub-second WebRTC edge routing paired with Supabase auth & live session state.',
            },
            {
              step: '03 / VIEW & ARCHIVE',
              title: 'WhatsApp Viewer + Cloudflare R2',
              detail: 'Homeowner clicks instant WhatsApp link in browser while R2 archives tamper-proof footage.',
            },
          ],
        },
      },
      {
        index: '02',
        slug: 'romeo-ai-pipeline',
        category: '@ROMEOAILAB · AUTOMATED GENAI CONTENT ENGINE',
        title: 'AUTOMATED AI MOTION-GRAPHICS PIPELINE',
        description:
          'End-to-end Python and generative AI workflow producing Hinglish AI-tool tutorials, automated voiceovers, and documentary-collage Shorts/Reels.',
        tags: [
          'Python',
          'FFmpeg',
          'OpenCV',
          'Pillow',
          'edge-tts',
          'Google Gemini',
          'CapCut',
        ],
        primaryAction: {
          label: 'YOUTUBE @ROMEOAILAB',
          type: 'link',
          url: 'https://youtube.com/@RomeoAILab',
        },
        secondaryAction: {
          label: 'INSTAGRAM REELS',
          url: 'https://instagram.com/promptwithromeo',
        },
        diagramType: 'pipeline',
        diagramHint: 'HOVER TO TRACE PIPELINE STAGES',
        metrics: [
          { value: 'AUTO VO', label: 'Voiceover & captioning' },
          { value: '100+ PACK', label: 'AI Image Prompts on SuperProfile' },
          { value: 'PLAYBOOK', label: 'Mastering NotebookLM' },
          { value: 'HINGLISH', label: 'Multi-platform content engine' },
        ],
        deepDive: {
          liveDemoNote: 'Active production workflow powering @RomeoAILab & @promptwithromeo',
          architectureNodes: [
            {
              step: '01 / IDEATE',
              title: 'Script & Visual Prompting (Google Gemini)',
              detail: 'Structured Hinglish hooks, pacing beats, and frame-by-frame visual cues.',
            },
            {
              step: '02 / AUDIO',
              title: 'edge-tts & pydub Voice Sync',
              detail: 'Automated Hinglish narration generation with word-level caption timing.',
            },
            {
              step: '03 / COMPOSITE',
              title: 'OpenCV / Pillow / FFmpeg Render',
              detail: 'Programmatic documentary-collage assembly exported ready for CapCut polish & Shorts.',
            },
          ],
        },
      },
      {
        index: '03',
        slug: 'budu-cupid-brand',
        category: 'BRAND ECOSYSTEM · APPAREL & AI AD CREATIVES',
        title: 'BUDU & CUPID — STREETWEAR IDENTITY SUITE',
        description:
          'Complete digital branding ecosystem for streetwear apparel concepts, covering logos, anime-inspired t-shirt mockups, packaging, AI ad creatives, and web showcase.',
        tags: [
          'Canva Pro',
          'Adobe Premiere Pro',
          'Higgsfield AI',
          'Google Flow',
          'Visual Branding',
        ],
        primaryAction: {
          label: 'OPEN BRAND KIT',
          type: 'modal',
        },
        secondaryAction: {
          label: 'VIEW ON INSTAGRAM',
          url: 'https://instagram.com/promptwithromeo',
        },
        diagramType: 'brand-switcher',
        diagramHint: 'INTERACTIVE SWATCH & TYPE SWITCHER',
        metrics: [
          { value: 'IDENTITY', label: 'Logos, tags & packaging' },
          { value: 'ANIME TEES', label: 'Custom apparel mockups' },
          { value: 'AI ADS', label: 'Higgsfield & Flow spots' },
          { value: 'WEB UI', label: 'Storefront prototype built' },
        ],
        deepDive: {
          liveDemoNote: '[PORTFOLIO_LINK] — Interactive identity playground embedded in diagram',
          architectureNodes: [
            {
              step: '01 / SYSTEM',
              title: 'Logomarks, Woven Tags & Packaging',
              detail: 'Dual-brand visual grammar balancing dark cyber minimalism with bold anime drops.',
            },
            {
              step: '02 / MOTION ADS',
              title: 'Higgsfield AI + Google Flow Video Ads',
              detail: 'Prompt-directed product teasers edited in Premiere Pro for high-retention Reels.',
            },
            {
              step: '03 / STOREFRONT',
              title: 'Web Lookbook & Drop Concept',
              detail: 'High-contrast digital storefront prototype designed for limited capsule launches.',
            },
          ],
        },
      },
    ],
  },

  toolkit: {
    chapterTag: 'CH. 03',
    eyebrow: 'THE TOOLKIT',
    titleBold: 'WHAT I BUILD',
    titleItalic: 'with.',
    categories: [
      {
        category: 'LANGUAGES',
        skills: [
          { name: 'C', featured: false },
          { name: 'PYTHON', featured: true },
          { name: 'HTML', featured: false },
          { name: 'CSS', featured: false },
          { name: 'JAVASCRIPT', featured: false },
        ],
      },
      {
        category: 'AI & GENERATIVE TECH',
        badge: 'PRIMARY STACK',
        skills: [
          { name: 'GOOGLE GEMINI', featured: true },
          { name: 'PROMPT ENGINEERING', featured: true },
          { name: 'CLAUDE AI', featured: false },
          { name: 'CHATGPT', featured: false },
          { name: 'GOOGLE FLOW', featured: false },
          { name: 'HIGGSFIELD', featured: false },
          { name: 'CURSOR AI', featured: false },
          { name: 'ANTIGRAVITY', featured: false },
          { name: 'NOTEBOOKLM', featured: false },
        ],
      },
      {
        category: 'DESIGN & VIDEO',
        badge: 'CREATIVE CORE',
        skills: [
          { name: 'CANVA PRO', featured: true },
          { name: 'ADOBE PREMIERE PRO', featured: true },
          { name: 'CAPCUT', featured: false },
          { name: 'VISUAL BRANDING', featured: false },
          { name: 'TYPOGRAPHY', featured: false },
        ],
      },
      {
        category: 'MEDIA & AUTOMATION',
        skills: [
          { name: 'FFMPEG', featured: false },
          { name: 'OPENCV', featured: false },
          { name: 'PILLOW', featured: false },
          { name: 'PYDUB', featured: false },
          { name: 'EDGE-TTS', featured: false },
        ],
      },
      {
        category: 'WEB & CLOUD PROTOTYPING',
        skills: [
          { name: 'NEXT.JS', featured: false },
          { name: 'SUPABASE', featured: false },
          { name: 'LIVEKIT CLOUD', featured: false },
          { name: 'CLOUDFLARE R2', featured: false },
        ],
      },
      {
        category: 'ENGINEERING CORE',
        skills: [
          { name: '3D CAD (CATIA)', featured: false },
          { name: '8051 MICROCONTROLLERS', featured: false },
        ],
      },
    ],
  },

  evidence: {
    chapterTag: 'CH. 04',
    titleBold: 'THE EVIDENCE,',
    titleItalic: 'in order.',
    roles: [
      {
        org: 'NOW 100 RETAIL GROCERY (NOIDA SECTOR 71)',
        role: 'Social Media Marketing & Graphic Designer',
        period: '2026 – Present',
        bullets: [
          'Managing monthly social media marketing, promotional graphics, and Instagram content strategy.',
          'Designing high-conversion retail campaigns, offer posters, and local brand visuals.',
        ],
      },
      {
        org: 'ROMEO AI LAB (@ROMEOAILAB)',
        role: 'Founder & AI Content Creator',
        period: '2026 – Present',
        bullets: [
          'Producing Hinglish AI-tool tutorials, "Master AI Tools" episodes, and prompt carousels.',
          'Launched the 100+ AI Image Prompts Pack on SuperProfile and Mastering NotebookLM Playbook.',
        ],
      },
      {
        org: 'PARI OUTFITS & INDEPENDENT CLIENTS',
        role: 'Freelance Graphic Designer',
        period: 'Mar 2026 – Present',
        bullets: [
          'Designed commercial banners, wall posters, price boards, and Instagram product ads for retail clients.',
          'Created custom esports branding (BIGDE NAWAB) and cinematic event invitation videos.',
        ],
      },
    ],
    counters: [
      { target: 100, suffix: '+', label: 'AI Prompts Shipped' },
      { target: 3, suffix: '+', label: 'Active Ventures & Clients' },
      { target: 2, suffix: '', label: 'Digital Products Launched' },
      { target: 1, suffix: 'st', label: 'Year B.Tech CSE' },
    ],
    certificationsHeading: 'CREDENTIALS & ARENA EVIDENCE',
    certifications: [
      {
        title: 'Book Cover Battle 2026',
        issuer: 'Abhivyakti Literary Club',
        date: '2026',
        tag: 'DESIGN AWARD',
      },
      {
        title: 'InnovateX Tech Event',
        issuer: 'Tech4hack',
        date: 'Nov 2026',
        tag: 'TECH EVENT',
      },
      {
        title: 'Adobe Premiere Pro & Video Editing Assessment',
        issuer: 'Internshala',
        date: 'Nov 2026',
        tag: 'VERIFIED SKILL',
      },
      {
        title: 'BATTLE X Esports Tournament',
        issuer: 'GNC Institute',
        date: 'Oct 2026',
        tag: 'COMPETITION',
      },
    ],
  },

  finale: {
    chapterTag: 'CH. 05',
    interludeTitle: 'ONE LAST THING.',
    interludeSubtitle: 'Your next AI creative technologist might be right here.',
    ctaBold: 'PULL ME INTO',
    ctaItalic: 'your team.',
    burstWords: [
      { text: 'SHIP', x: -186, y: -76, rotate: -9, accent: false },
      { text: 'TOGETHER', x: -10, y: -116, rotate: -4, accent: false },
      { text: 'HELLO', x: 185, y: -82, rotate: 7, accent: false },
      { text: 'BUILD', x: -124, y: 92, rotate: 6, accent: false },
      { text: "LET'S", x: 224, y: 6, rotate: -5, accent: false },
      { text: 'TALK', x: 128, y: 96, rotate: -4, accent: true },
    ],
  },

  plainMode: {
    chapterTag: 'CH. 00 — THE EXECUTIVE SUMMARY',
    eyebrow: 'ENOUGH ABOUT MY PORTFOLIO.',
    headline: "Let's talk about what I can build for you.",
    kpis: [
      { value: "B.TECH CSE '30", label: 'G.N. Group / AKTU' },
      { value: '100+ AI PROMPTS', label: 'Shipped & Published' },
      { value: '3+ VENTURES', label: 'Clients & Active Labs' },
      { value: 'GREATER NOIDA, IN', label: 'NCR / Remote Ready' },
    ],
  },
};
