import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { FaQuoteLeft } from 'react-icons/fa';
import { useTheme } from '../ThemeContext';
import FireworksCelebration from './FireworksCelebration';

const ALL_DEV_QUOTES = [
  { text: 'First, solve the problem. Then, write the code.', author: 'John Johnson' },
  { text: 'Any fool can write code that a computer can understand. Good programmers write code that humans can understand.', author: 'Martin Fowler' },
  { text: 'Clean code always looks like it was written by someone who cares.', author: 'Robert C. Martin' },
  { text: 'Make it work, make it right, make it fast.', author: 'Kent Beck' },
  { text: 'Simplicity is the soul of efficiency.', author: 'Austin Freeman' },
  { text: "Code is like humor. When you have to explain it, it's bad.", author: 'Cory House' },
  { text: 'It works on my machine.', author: 'Every Developer Ever 😄' },
  { text: 'The best error message is the one that never shows up.', author: 'Thomas Fuchs' },
  { text: 'Every great developer you know got there by solving problems they were unqualified to solve.', author: 'Patrick McKenzie' },
  { text: "Programming isn't about what you know; it's about what you can figure out.", author: 'Chris Pine' },
  { text: 'The most powerful tool we have as developers is automation.', author: 'Scott Hanselman' },
  { text: 'One of the best programming skills you can have is knowing when to walk away for a while.', author: 'Oscar Godson' },
  { text: 'Software is eating the world.', author: 'Marc Andreessen' },
  { text: 'The best way to predict the future is to implement it.', author: 'David Heinemeier Hansson' },
  { text: 'Talk is cheap. Show me the code.', author: 'Linus Torvalds' },
  { text: 'Before software can be reusable, it first has to be usable.', author: 'Ralph Johnson' },
  { text: 'Good software, like wine, takes time.', author: 'Joel Spolsky' },
  { text: 'Weeks of coding can save you hours of planning.', author: 'Unknown Developer' },
  { text: 'Debugging is twice as hard as writing the code in the first place.', author: 'Brian W. Kernighan' },
  { text: 'If debugging is the process of removing software bugs, then programming must be the process of putting them in.', author: 'Edsger Dijkstra' },
  { text: 'The art of debugging is figuring out what you really told your program to do rather than what you thought you told it to do.', author: 'Andrew Singer' },
  { text: "It's not a bug — it's an undocumented feature.", author: 'Anonymous Developer 😂' },
  { text: 'The computer is incredibly fast, accurate, and stupid.', author: 'Leo Cherne' },
  { text: 'Artificial intelligence is the new electricity.', author: 'Andrew Ng' },
  { text: 'Technology is best when it brings people together.', author: 'Matt Mullenweg' },
  { text: 'The web is more a social creation than a technical one.', author: 'Tim Berners-Lee' },
  { text: "The advance of technology is based on making it fit in so that you don't really even notice it.", author: 'Bill Gates' },
  { text: 'It has become appallingly obvious that our technology has exceeded our humanity.', author: 'Albert Einstein' },
  { text: 'Premature optimization is the root of all evil.', author: 'Donald Knuth' },
  { text: 'Programs must be written for people to read, and only incidentally for machines to execute.', author: 'Harold Abelson' },
  { text: 'The only way to go fast is to go well.', author: 'Robert C. Martin' },
  { text: 'Experience is the name everyone gives to their mistakes.', author: 'Oscar Wilde' },
  { text: 'Every line of code is a hypothesis.', author: 'Michael Feathers' },
  { text: 'There are only two hard things in Computer Science: cache invalidation and naming things.', author: 'Phil Karlton' },
  { text: 'Code never lies; comments sometimes do.', author: 'Ron Jeffries' },
  { text: "The most dangerous phrase in the language is: we've always done it this way.", author: 'Grace Hopper' },
  { text: 'In software, the most important thing is the interface. Everything else is implementation detail.', author: 'Scott Meyers' },
  { text: 'A good programmer looks both ways before crossing a one-way street.', author: 'Doug Linder' },
  { text: "JavaScript is the only language where people think it's okay to not learn it fully before using it.", author: 'Douglas Crockford' },
  { text: 'React makes it painless to create interactive UIs.', author: 'React Docs' },
  { text: 'First make it possible. Then make it beautiful. Then make it fast.', author: 'Michael Nygard' },
  { text: 'The best code is no code at all.', author: 'Jeff Atwood' },
  { text: "You don't have to be great to start, but you have to start to be great.", author: 'Zig Ziglar' },
  { text: "If it's not tested, it's broken.", author: 'Bruce Eckel' },
  { text: 'Measuring programming progress by lines of code is like measuring aircraft building progress by weight.', author: 'Bill Gates' },
  { text: 'Always code as if the guy who ends up maintaining your code will be a violent psychopath who knows where you live.', author: 'John Woods' },
  { text: 'The function of good software is to make the complex appear to be simple.', author: 'Grady Booch' },
  { text: "Software undergoes beta testing shortly before it's dead.", author: 'Anonymous' },
  { text: "The Internet is the world's largest library. It's just that all the books are on the floor.", author: 'John Allen Paulos' },
  { text: "An API that isn't comprehensible isn't usable.", author: 'James Gosling' },
];

function shuffleQuotes(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const QUOTE_LS_KEY = 'devQuoteQueue';

function getOrInitQuoteQueue() {
  try {
    const raw = localStorage.getItem(QUOTE_LS_KEY);
    if (raw) {
      const q = JSON.parse(raw);
      if (Array.isArray(q) && q.length > 0) return q;
    }
  } catch { /* ignore */ }
  const fresh = shuffleQuotes(ALL_DEV_QUOTES.map((_, i) => i));
  try { localStorage.setItem(QUOTE_LS_KEY, JSON.stringify(fresh)); } catch { /* ignore */ }
  return fresh;
}

function consumeNextQuote(currentText = '') {
  let queue = getOrInitQuoteQueue();
  let idx = queue.shift();
  if (queue.length === 0) queue = shuffleQuotes(ALL_DEV_QUOTES.map((_, i) => i));
  let picked = ALL_DEV_QUOTES[idx] || ALL_DEV_QUOTES[0];
  if (currentText && picked.text === currentText && ALL_DEV_QUOTES.length > 1) {
    idx = queue.shift();
    if (queue.length === 0) queue = shuffleQuotes(ALL_DEV_QUOTES.map((_, i) => i));
    picked = ALL_DEV_QUOTES[idx] || ALL_DEV_QUOTES[1];
  }
  try { localStorage.setItem(QUOTE_LS_KEY, JSON.stringify(queue)); } catch { /* ignore */ }
  return picked;
}

const WISDOM_ACCENT_COLORS = [
  '#00D4FF', '#7C3AED', '#F472B6', '#10B981', '#F59E0B', '#6366F1', '#C026D3', '#38BDF8',
];

function DevWisdomStrip({ dark }) {
  const [quote, setQuote] = useState(() => consumeNextQuote());
  const [accentIdx, setAccentIdx] = useState(0);

  const accent = WISDOM_ACCENT_COLORS[accentIdx];

  const advanceQuote = () => {
    setQuote((prev) => consumeNextQuote(prev?.text || ''));
    setAccentIdx((i) => (i + 1) % WISDOM_ACCENT_COLORS.length);
  };

  useEffect(() => {
    const timer = window.setTimeout(advanceQuote, 5000);
    return () => window.clearTimeout(timer);
  }, [quote]);

  return (
    <div className="mt-5 w-full max-w-3xl mx-auto">
      <div className="flex items-center justify-center gap-3 sm:gap-5 mb-3.5 sm:mb-4">
        <div
          className="flex-1 h-px"
          style={{
            background: dark
              ? 'linear-gradient(to right, transparent, rgba(0, 212, 255, 0.3), rgba(255, 255, 255, 0.1))'
              : 'linear-gradient(to right, transparent, rgba(2, 132, 199, 0.35), rgba(15, 23, 42, 0.1))',
          }}
        />
        <span
          className={`inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-semibold tracking-[3px] uppercase border transition-all duration-300 ${dark
            ? 'bg-cyan-500/10 border-cyan-500/25 text-[#00D4FF]'
            : 'bg-white/85 border-sky-200 text-[#0284C7] shadow-sm'
            }`}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-current opacity-80" />
          Dev Wisdom
        </span>
        <div
          className="flex-1 h-px"
          style={{
            background: dark
              ? 'linear-gradient(to left, transparent, rgba(168, 85, 247, 0.3), rgba(255, 255, 255, 0.1))'
              : 'linear-gradient(to left, transparent, rgba(168, 85, 247, 0.35), rgba(15, 23, 42, 0.1))',
          }}
        />
      </div>

      <motion.div
        onClick={advanceQuote}
        whileTap={{ scale: 0.99 }}
        className="relative flex flex-col items-center text-center cursor-pointer select-none group px-3"
        title="Click to see another quote"
      >
        <div className="mb-2">
          <span
            className="inline-flex items-center justify-center w-7 h-7 sm:w-8 sm:h-8 rounded-full border transition-all duration-500 shadow-sm"
            style={{
              backgroundColor: `${accent}14`,
              borderColor: `${accent}40`,
              color: accent,
            }}
          >
            <FaQuoteLeft className="text-[10px] sm:text-xs" />
          </span>
        </div>

        <div className="relative min-h-[60px] sm:min-h-[52px] flex items-center justify-center w-full">
          <AnimatePresence mode="wait">
            <motion.div
              key={quote.text}
              initial={{ opacity: 0, y: 10, filter: 'blur(3px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -10, filter: 'blur(3px)' }}
              transition={{ duration: 0.32, ease: 'easeOut' }}
            >
              <blockquote
                className={`text-[15px] sm:text-[17px] md:text-[18px] font-medium leading-[1.6] italic tracking-tight ${dark ? 'text-slate-200' : 'text-slate-800'
                  }`}
              >
                &ldquo;{quote.text}&rdquo;
              </blockquote>

              <div className="mt-2.5 flex items-center justify-center gap-2.5">
                <span
                  className="inline-block w-5 sm:w-7 h-[1.5px] rounded-full transition-all duration-500"
                  style={{ backgroundColor: accent }}
                />
                <span
                  className="text-xs sm:text-sm font-bold tracking-wide font-inter transition-colors duration-500"
                  style={{ color: accent }}
                >
                  {quote.author}
                </span>
                <span
                  className="inline-block w-5 sm:w-7 h-[1.5px] rounded-full transition-all duration-500"
                  style={{ backgroundColor: accent }}
                />
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}

const STAGES = [
  {
    id: 'design',
    label: 'DESIGN',
    title: 'Design',
    detail: 'UI/UX & Wireframes',
    bubbleLine1: 'UI/UX Design &',
    bubbleLine2: 'Wireframing >',
    positionClass: 'left-[13%] sm:left-[18%]',
    jumpPct: 20,
    range: [0, 38],
  },
  {
    id: 'developed',
    label: 'DEVELOPED',
    title: 'Developed',
    detail: 'React, TS & Tailwind',
    bubbleLine1: 'Developed in',
    bubbleLine2: 'React & Next.js >',
    positionClass: 'left-[42%] sm:left-[50%]',
    jumpPct: 50,
    range: [38, 68],
  },
  {
    id: 'deploy',
    label: 'DEPLOY',
    title: 'Deploy',
    detail: 'Fast Live Production',
    bubbleLine1: 'Deployed Live',
    bubbleLine2: '& Lightning Fast >',
    positionClass: 'left-[70%] sm:left-[81%]',
    jumpPct: 78,
    range: [68, 101],
  },
];

const LOOP_DURATION_MS = 16000;

function PixelCloud({ dark, className = '', variant = 'wide' }) {
  const modeKey = dark ? 'dark' : 'light';
  const gradId = variant === 'puff' ? `realCloudPuff-${modeKey}` : `realCloudWide-${modeKey}`;
  const topColor = dark ? '#7DD3FC' : '#FFFFFF';
  const midColor = dark ? '#33486E' : '#F8FAFC';
  const bottomColor = dark ? '#17223B' : '#DCEBF7';

  if (variant === 'puff') {
    return (
      <svg
        viewBox="0 0 180 86"
        className={`w-36 sm:w-44 h-auto ${dark ? 'opacity-65 drop-shadow-[0_10px_22px_rgba(56,189,248,0.15)]' : 'opacity-95 drop-shadow-[0_10px_18px_rgba(148,163,184,0.28)]'} ${className}`}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={topColor} stopOpacity={dark ? 0.65 : 1} />
            <stop offset="52%" stopColor={midColor} stopOpacity={dark ? 0.85 : 1} />
            <stop offset="100%" stopColor={bottomColor} stopOpacity={dark ? 0.95 : 1} />
          </linearGradient>
        </defs>
        <path
          d="M36 70 C20 70 10 60 10 47 C10 35 20 26 32 26 C37 14 50 6 66 6 C84 6 98 16 103 30 C108 26 115 24 122 24 C138 24 150 35 151 49 C162 50 170 58 170 66 C170 72 162 74 150 74 L40 74 C38 74 37 72 36 70 Z"
          fill={`url(#${gradId})`}
        />
        <ellipse cx="68" cy="24" rx="22" ry="11" fill={dark ? 'rgba(186,230,253,0.24)' : 'rgba(255,255,255,0.85)'} />
        <ellipse cx="122" cy="37" rx="16" ry="8" fill={dark ? 'rgba(165,180,252,0.18)' : 'rgba(255,255,255,0.75)'} />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 240 100"
      className={`w-48 sm:w-60 h-auto ${dark ? 'opacity-70 drop-shadow-[0_12px_24px_rgba(56,189,248,0.16)]' : 'opacity-95 drop-shadow-[0_12px_20px_rgba(148,163,184,0.3)]'} ${className}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={topColor} stopOpacity={dark ? 0.65 : 1} />
          <stop offset="52%" stopColor={midColor} stopOpacity={dark ? 0.85 : 1} />
          <stop offset="100%" stopColor={bottomColor} stopOpacity={dark ? 0.95 : 1} />
        </linearGradient>
      </defs>
      <path
        d="M34 82 C17 82 6 71 6 57 C6 45 15 35 27 33 C31 19 44 10 60 10 C70 10 79 14 86 20 C95 9 110 3 127 3 C151 3 171 18 176 38 C181 35 188 33 195 33 C214 33 228 46 228 63 C234 65 236 70 236 74 C236 80 228 84 214 84 L42 84 C38 84 36 83 34 82 Z"
        fill={`url(#${gradId})`}
      />
      <ellipse cx="126" cy="22" rx="34" ry="14" fill={dark ? 'rgba(186,230,253,0.26)' : 'rgba(255,255,255,0.9)'} />
      <ellipse cx="62" cy="26" rx="20" ry="10" fill={dark ? 'rgba(165,180,252,0.18)' : 'rgba(255,255,255,0.8)'} />
      <ellipse cx="192" cy="48" rx="18" ry="9" fill={dark ? 'rgba(148,163,184,0.16)' : 'rgba(255,255,255,0.75)'} />
    </svg>
  );
}

function PixelCoderCat({ stepFrame }) {
  return (
    <svg
      viewBox="0 0 22 24"
      className="w-[70px] h-[78px] sm:w-[82px] sm:h-[92px] drop-shadow-[0_4px_6px_rgba(0,0,0,0.32)]"
      shapeRendering="crispEdges"
      aria-label="Cute pixel coder cat walking"
    >
      {/* Ground shadow */}
      <rect x="5" y="22" width="11" height="2" fill="rgba(0,0,0,0.26)" />

      {/* Cute wagging tail (alternates height with walk frame) */}
      <rect x="2" y={stepFrame === 0 ? 15 : 14} width="2" height="2" fill="#D97706" />
      <rect x="1" y={stepFrame === 0 ? 13 : 11} width="2" height="3" fill="#F59E0B" />
      <rect x="1" y={stepFrame === 0 ? 12 : 10} width="1" height="1" fill="#FEF3C7" />

      {/* Tiny cute wizard / coder hat with gold emblem */}
      <rect x="9" y="0" width="4" height="1" fill="#4C1D95" />
      <rect x="8" y="1" width="6" height="2" fill="#6D28D9" />
      <rect x="10" y="2" width="2" height="1" fill="#FBBF24" />
      <rect x="5" y="3" width="12" height="2" fill="#5B21B6" />
      <rect x="6" y="4" width="10" height="1" fill="#00D4FF" />

      {/* Cute Kitty Ears peeking on both sides */}
      <rect x="5" y="4" width="2" height="2" fill="#F59E0B" />
      <rect x="6" y="5" width="1" height="1" fill="#FDE68A" />
      <rect x="14" y="4" width="2" height="2" fill="#F59E0B" />
      <rect x="14" y="5" width="1" height="1" fill="#FDE68A" />

      {/* Fluffy Kitty Head & Face */}
      <rect x="5" y="5" width="11" height="6" fill="#FBBF24" />
      <rect x="6" y="6" width="9" height="4" fill="#FDE68A" />
      {/* Top forehead tabby stripes */}
      <rect x="9" y="5" width="1" height="1" fill="#B45309" />
      <rect x="11" y="5" width="1" height="1" fill="#B45309" />

      {/* Big Cute Shiny Eyes */}
      <rect x="7" y="7" width="2" height="2" fill="#0F172A" />
      <rect x="7" y="7" width="1" height="1" fill="#FFFFFF" />
      <rect x="12" y="7" width="2" height="2" fill="#0F172A" />
      <rect x="12" y="7" width="1" height="1" fill="#FFFFFF" />

      {/* Rosy Kawaii Cheeks */}
      <rect x="6" y="9" width="2" height="1" fill="#FB7185" />
      <rect x="13" y="9" width="2" height="1" fill="#FB7185" />

      {/* Cute Pink Nose & ":3" Smile */}
      <rect x="10" y="8" width="1" height="1" fill="#F43F5E" />
      <rect x="9" y="9" width="3" height="1" fill="#92400E" />

      {/* Cozy Violet/Indigo Coder Robe & Cyan Neck Ribbon */}
      <rect x="5" y="11" width="11" height="1" fill="#00D4FF" />
      <rect x="5" y="12" width="11" height="6" fill="#6D28D9" />
      <rect x="6" y="12" width="9" height="5" fill="#7C3AED" />
      {/* Gold star/code buttons down center */}
      <rect x="10" y="13" width="1" height="1" fill="#FDE047" />
      <rect x="10" y="15" width="1" height="1" fill="#FDE047" />

      {/* Cute Paw holding a Glowing Cyan Code Crystal / Orb */}
      <rect
        x={stepFrame === 0 ? 15 : 14}
        y="13"
        width="2"
        height="2"
        fill="#FDE68A"
      />
      <rect x="17" y="11" width="4" height="4" fill="#0EA5E9" />
      <rect x="18" y="12" width="2" height="2" fill="#67E8F9" />
      <rect x="18" y="12" width="1" height="1" fill="#FFFFFF" />

      {/* Cute Animated Kitty Paws (2-frame walk stride) */}
      {stepFrame === 0 ? (
        <>
          {/* Front paw step forward */}
          <rect x="6" y="18" width="3" height="3" fill="#F59E0B" />
          <rect x="6" y="21" width="4" height="1" fill="#FEF3C7" />
          {/* Back paw tucked slightly up */}
          <rect x="12" y="18" width="3" height="2" fill="#D97706" />
          <rect x="12" y="20" width="3" height="1" fill="#FEF3C7" />
        </>
      ) : (
        <>
          {/* Left paw tucked, right paw step forward */}
          <rect x="7" y="18" width="3" height="2" fill="#D97706" />
          <rect x="7" y="20" width="3" height="1" fill="#FEF3C7" />
          <rect x="11" y="18" width="3" height="3" fill="#F59E0B" />
          <rect x="11" y="21" width="4" height="1" fill="#FEF3C7" />
        </>
      )}
    </svg>
  );
}

function PixelTree({ dark, tall = false }) {
  return (
    <svg
      viewBox={tall ? '0 0 16 28' : '0 0 16 20'}
      className={tall ? 'w-12 h-20 sm:w-16 sm:h-28' : 'w-11 h-14 sm:w-14 sm:h-[72px]'}
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      <rect x="6" y={tall ? 18 : 12} width="4" height={tall ? 9 : 7} fill={dark ? '#563928' : '#8B6F47'} />
      <rect x="7" y={tall ? 19 : 13} width="1" height={tall ? 7 : 5} fill={dark ? '#744F38' : '#A6895B'} />
      <rect x="3" y="4" width="10" height={tall ? 15 : 9} fill={dark ? '#1F2E14' : '#557A46'} />
      <rect x="2" y="6" width="12" height={tall ? 11 : 6} fill={dark ? '#314720' : '#6A9356'} />
      <rect x="4" y="2" width="8" height={tall ? 13 : 8} fill={dark ? '#44632D' : '#85AD6D'} />
      <rect x="5" y="3" width="4" height={tall ? 8 : 5} fill={dark ? '#597E3D' : '#A4C88B'} />
    </svg>
  );
}

function PixelChest({ dark, active }) {
  return (
    <div className="relative flex flex-col items-center">
      <motion.span
        animate={{ y: active ? [-2, -7, -2] : [0, -4, 0], scale: active ? 1.1 : 1 }}
        transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        className={`mb-1 px-1.5 py-0.5 rounded text-[9px] font-mono font-bold border transition-colors ${active
          ? dark
            ? 'bg-emerald-500/25 border-emerald-400 text-emerald-300 shadow-[0_0_16px_rgba(16,185,129,0.65)]'
            : 'bg-emerald-100 border-emerald-600 text-emerald-800 shadow-md'
          : dark
            ? 'bg-[#0B1221]/90 border-cyan-400/50 text-cyan-300 shadow-[0_0_12px_rgba(0,212,255,0.45)]'
            : 'bg-amber-100 border-amber-400 text-amber-800 shadow-sm'
          }`}
      >
        {active ? 'SHIPPED!' : 'LIVE'}
      </motion.span>
      <svg
        viewBox="0 0 16 14"
        className="w-11 h-10 sm:w-14 sm:h-12 drop-shadow-[0_4px_6px_rgba(0,0,0,0.35)]"
        shapeRendering="crispEdges"
        aria-hidden="true"
      >
        <rect x="1" y="2" width="14" height="11" fill="#451A03" />
        <rect x="2" y={active ? 1 : 3} width="12" height="4" fill="#B45309" />
        <rect x="2" y="7" width="12" height="5" fill="#92400E" />
        {active && <rect x="4" y="5" width="8" height="2" fill="#38BDF8" />}
        <rect x="1" y="6" width="14" height="2" fill="#F59E0B" />
        <rect x="3" y="3" width="2" height="9" fill="#FBBF24" />
        <rect x="11" y="3" width="2" height="9" fill="#FBBF24" />
        <rect x="7" y="5" width="2" height="4" fill="#FDE68A" />
        <rect x="7" y="7" width="2" height="1" fill="#78350F" />
      </svg>
    </div>
  );
}

function GreenCodeJourney({ dark }) {
  const uid = dark ? 'dark' : 'light';
  return (
    <div
      className="pointer-events-none select-none flex items-center justify-center"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 260 150"
        className="w-[122px] h-[70px] sm:w-[196px] sm:h-[112px] lg:w-[228px] lg:h-[130px] overflow-visible"
      >
        <defs>
          <radialGradient id={`meadowMist-${uid}`} cx="50%" cy="56%" r="50%">
            <stop offset="0%" stopColor={dark ? '#4ADE80' : '#DCFCE7'} stopOpacity={dark ? '0.26' : '0.48'} />
            <stop offset="65%" stopColor={dark ? '#16A34A' : '#86EFAC'} stopOpacity={dark ? '0.1' : '0.18'} />
            <stop offset="100%" stopColor="#22C55E" stopOpacity="0" />
          </radialGradient>

          <linearGradient id={`padTop-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#86EFAC" />
            <stop offset="55%" stopColor="#22C55E" />
            <stop offset="100%" stopColor="#15803D" />
          </linearGradient>

          <linearGradient id={`roadPath-${uid}`} x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#16A34A" />
            <stop offset="50%" stopColor="#22C55E" />
            <stop offset="100%" stopColor="#86EFAC" />
          </linearGradient>

          <linearGradient id={`peakLit-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#BBF7D0" />
            <stop offset="45%" stopColor="#4ADE80" />
            <stop offset="100%" stopColor="#16A34A" />
          </linearGradient>

          <linearGradient id={`peakShade-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#22C55E" />
            <stop offset="100%" stopColor="#14532D" />
          </linearGradient>
        </defs>

        {/* Soft luminous green hillside backdrop */}
        <ellipse cx="132" cy="84" rx="116" ry="56" fill={`url(#meadowMist-${uid})`} />

        {/* Orbiting dotted branch arcs around the S-curve (coding pipeline milestones) */}
        <path
          d="M 48 104 C 14 70, 32 34, 92 26"
          fill="none"
          stroke={dark ? '#86EFAC' : '#166534'}
          strokeOpacity={dark ? '0.35' : '0.35'}
          strokeWidth="1.4"
          strokeDasharray="3 4"
        />
        <path
          d="M 116 66 C 174 52, 226 84, 212 118 C 194 140, 118 140, 74 126"
          fill="none"
          stroke={dark ? '#86EFAC' : '#166534'}
          strokeOpacity={dark ? '0.35' : '0.35'}
          strokeWidth="1.4"
          strokeDasharray="3 4"
        />
        <path
          d="M 96 92 C 138 112, 198 110, 224 88"
          fill="none"
          stroke={dark ? '#4ADE80' : '#15803D'}
          strokeOpacity={dark ? '0.3' : '0.28'}
          strokeWidth="1.2"
          strokeDasharray="2.5 3.5"
        />

        {/* 3D Sculpted Green Code Summit Peak */}
        <g transform="translate(0, 2)">
          {/* Mountain soft ground shadow */}
          <ellipse cx="198" cy="64" rx="34" ry="8" fill={dark ? 'rgba(0,0,0,0.35)' : 'rgba(20,83,45,0.22)'} />
          {/* Left lit emerald slope */}
          <path
            d="M 164 62 Q 186 52 198 20 L 201 66 Q 182 67 164 62 Z"
            fill={`url(#peakLit-${uid})`}
          />
          {/* Right shaded forest slope */}
          <path
            d="M 198 20 Q 212 52 234 62 Q 216 68 201 66 Z"
            fill={`url(#peakShade-${uid})`}
          />
          {/* Subtle ridge highlight */}
          <path
            d="M 198 20 L 194 42 L 201 58"
            fill="none"
            stroke="#ECFDF5"
            strokeOpacity="0.6"
            strokeWidth="1.3"
            strokeLinecap="round"
          />

          {/* Flagpole + Waving Green Production Flag */}
          <rect x="197" y="4" width="2.2" height="17" rx="1" fill={dark ? '#DCFCE7' : '#14532D'} />
          <circle cx="198.1" cy="20" r="2.6" fill="#4ADE80" stroke={dark ? '#052E16' : '#14532D'} strokeWidth="1" />
          <motion.path
            d="M 199 4.5 Q 210 2.5 220 5.5 L 214 9.5 L 220 13.5 Q 210 11 199 13 Z"
            fill="#22C55E"
            stroke={dark ? '#ECFDF5' : '#14532D'}
            strokeWidth="0.9"
            animate={{ skewY: [0, -4, 2, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: '199px 9px' }}
          />
        </g>

        {/* Smooth S-Curve Winding Pipeline Path (Extruded 3D edge + top gradient + glowing data pulse) */}
        <path
          d="M 68 119 C 122 126, 178 116, 166 93 C 154 71, 68 74, 82 54 C 95 36, 152 38, 180 56"
          fill="none"
          stroke={dark ? '#052E16' : '#14532D'}
          strokeWidth="13"
          strokeLinecap="round"
          transform="translate(0, 3.5)"
        />
        <path
          d="M 68 119 C 122 126, 178 116, 166 93 C 154 71, 68 74, 82 54 C 95 36, 152 38, 180 56"
          fill="none"
          stroke={`url(#roadPath-${uid})`}
          strokeWidth="10.5"
          strokeLinecap="round"
        />
        <motion.path
          d="M 68 119 C 122 126, 178 116, 166 93 C 154 71, 68 74, 82 54 C 95 36, 152 38, 180 56"
          fill="none"
          stroke="#ECFDF5"
          strokeOpacity="0.82"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeDasharray="6 14"
          animate={{ strokeDashoffset: [40, 0] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: 'linear' }}
        />

        {/* Milestone Nodes on Winding Curve & Orbit Branches */}
        {[
          { cx: 165, cy: 96, tag: '{}' },
          { cx: 83, cy: 55, tag: '<>' },
          { cx: 42, cy: 56, tag: 'git' },
          { cx: 212, cy: 112, tag: '⚡' },
        ].map((node, idx) => (
          <g key={idx}>
            <circle
              cx={node.cx}
              cy={node.cy}
              r="7.5"
              fill={dark ? '#064E3B' : '#DCFCE7'}
              stroke="#22C55E"
              strokeWidth="1.6"
            />
            <text
              x={node.cx}
              y={node.cy + 2.4}
              textAnchor="middle"
              fontSize="6.4"
              fontWeight="800"
              fontFamily="monospace"
              fill={dark ? '#86EFAC' : '#14532D'}
            >
              {node.tag}
            </text>
          </g>
        ))}

        {/* Bottom-Left 3D Glowing Green Code Launch Platform (< />) */}
        <g transform="translate(48, 114)">
          <ellipse cx="0" cy="6" rx="30" ry="13.5" fill={dark ? 'rgba(0,0,0,0.4)' : 'rgba(20,83,45,0.25)'} />
          <ellipse cx="0" cy="4" rx="28" ry="12.5" fill="#14532D" />
          <ellipse cx="0" cy="0" rx="28" ry="12.5" fill={`url(#padTop-${uid})`} stroke="#BBF7D0" strokeWidth="1.1" />
          <ellipse cx="0" cy="0" rx="19" ry="8" fill="#052E16" fillOpacity="0.35" />

          {/* Glowing Floating Code Core Badge (</>) */}
          <motion.g
            animate={{ y: [-1, -4, -1] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          >
            <rect
              x="-11"
              y="-9"
              width="22"
              height="13"
              rx="3.5"
              fill="#ECFDF5"
              stroke="#16A34A"
              strokeWidth="1.5"
            />
            <text
              x="0"
              y="0.5"
              textAnchor="middle"
              fontSize="7.8"
              fontWeight="900"
              fontFamily="monospace"
              fill="#15803D"
            >
              &lt;/&gt;
            </text>
          </motion.g>
        </g>
      </svg>
    </div>
  );
}

function PixelSignpost({ stage, isActive, dark, onSelect }) {
  const palette = isActive
    ? dark
      ? {
          board: '#8B6242',
          highlight: '#B0825B',
          shadow: '#5C3D26',
          border: '#FCD34D',
          grain: '#6E4B30',
          post: '#5F412B',
          postHighlight: '#7E593D',
          postBorder: '#26180F',
          text: 'text-[#FEF3C7]',
        }
      : {
          board: '#A87C56',
          highlight: '#C79B74',
          shadow: '#755236',
          border: '#24140B',
          grain: '#855E3E',
          post: '#76563D',
          postHighlight: '#967152',
          postBorder: '#3B2516',
          text: 'text-[#1E1008]',
        }
    : dark
      ? {
          board: '#6F4E35',
          highlight: '#896346',
          shadow: '#4C3320',
          border: '#26180F',
          grain: '#573B26',
          post: '#543A26',
          postHighlight: '#6D4D34',
          postBorder: '#26180F',
          text: 'text-[#FDE68A]/90',
        }
      : {
          board: '#8F6B4D',
          highlight: '#AF8868',
          shadow: '#664830',
          border: '#3B2516',
          grain: '#725137',
          post: '#6F523B',
          postHighlight: '#8D6B4F',
          postBorder: '#3B2516',
          text: 'text-[#24140B]',
        };

  return (
    <motion.button
      type="button"
      onClick={() => onSelect(stage.jumpPct)}
      animate={{ y: isActive ? -3 : 0, scale: isActive ? 1.06 : 1 }}
      whileHover={{ y: -4, scale: 1.07 }}
      whileTap={{ scale: 0.96 }}
      transition={{ type: 'spring', stiffness: 320, damping: 22 }}
      title={`${stage.title}: ${stage.detail}`}
      className={`group absolute -translate-x-1/2 top-[62px] sm:top-[44px] z-20 flex flex-col items-center cursor-pointer focus:outline-none ${stage.positionClass}`}
    >
      {/* Top wooden post finial knob */}
      <div
        className="w-2 sm:w-3.5 h-1.5 sm:h-2.5 border-2 border-b-0"
        style={{ backgroundColor: palette.post, borderColor: palette.postBorder }}
        aria-hidden="true"
      />

      {/* Proper Wooden Arrow Signboard with Complete Outline & Wood Grain */}
      <div
        className={`relative w-[70px] h-[24px] sm:w-[132px] sm:h-[44px] md:w-[152px] md:h-[48px] flex items-center justify-center transition-all duration-300 ${
          isActive && dark ? 'drop-shadow-[0_0_12px_rgba(251,191,36,0.32)]' : 'drop-shadow-[0_4px_4px_rgba(0,0,0,0.28)]'
        }`}
      >
        <svg
          viewBox="0 0 156 50"
          className="absolute inset-0 w-full h-full"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          {/* Main arrow plank body */}
          <polygon
            points="3,3 122,3 152,25 122,47 3,47"
            fill={palette.board}
          />
          {/* Top wood bevel highlight */}
          <polygon
            points="6,6 121,6 146,24 140,24 120,10 6,10"
            fill={palette.highlight}
          />
          {/* Bottom wood bevel shadow */}
          <polygon
            points="6,44 121,44 146,26 140,26 120,40 6,40"
            fill={palette.shadow}
          />
          {/* Subtle wood grain & post rivets */}
          <rect x="14" y="13" width="16" height="2" fill={palette.grain} opacity="0.55" />
          <rect x="86" y="34" width="22" height="2" fill={palette.grain} opacity="0.55" />
          <rect x="11" y="14" width="3" height="3" fill={palette.postBorder} opacity="0.65" />
          <rect x="11" y="33" width="3" height="3" fill={palette.postBorder} opacity="0.65" />
          {/* Crisp continuous outer border including the angled arrow tip */}
          <polygon
            points="3,3 122,3 152,25 122,47 3,47"
            fill="none"
            stroke={palette.border}
            strokeWidth="3.2"
            strokeLinejoin="miter"
          />
        </svg>

        <span
          className={`relative z-10 pr-2 sm:pr-4 md:pr-5 font-mono text-[7.5px] sm:text-[11.5px] md:text-[13px] font-extrabold tracking-[0.6px] sm:tracking-[1.5px] uppercase leading-none transition-colors duration-300 ${palette.text}`}
        >
          {stage.label}
        </span>
      </div>

      {/* Wooden Support Post */}
      <div
        className="relative w-2 sm:w-3.5 h-8 sm:h-12 md:h-14 border-x-2"
        style={{ backgroundColor: palette.post, borderColor: palette.postBorder }}
        aria-hidden="true"
      >
        <div
          className="absolute inset-y-0 left-0 w-1 opacity-75"
          style={{ backgroundColor: palette.postHighlight }}
        />
      </div>
    </motion.button>
  );
}

export default function FrontendAdventureBanner() {
  const { dark } = useTheme();
  const [stepFrame, setStepFrame] = useState(0);
  const [walkPct, setWalkPct] = useState(0);
  const [paused, setPaused] = useState(false);

  const bannerRef = useRef(null);
  const inViewRef = useRef(false);
  const progressRef = useRef(0);
  const lastFrameTimeRef = useRef(null);

  useEffect(() => {
    const el = bannerRef.current;
    if (!el) return undefined;

    let rafId = null;
    let walkTimer = null;

    const tick = (now) => {
      if (lastFrameTimeRef.current !== null && !paused && inViewRef.current) {
        const dt = now - lastFrameTimeRef.current;
        progressRef.current = (progressRef.current + (dt / LOOP_DURATION_MS) * 100) % 100;
        setWalkPct(progressRef.current);
      }
      lastFrameTimeRef.current = now;
      if (inViewRef.current && !paused) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    };

    const startLoops = () => {
      if (paused || !inViewRef.current) return;
      if (rafId === null) {
        lastFrameTimeRef.current = performance.now();
        rafId = window.requestAnimationFrame(tick);
      }
      if (walkTimer === null) {
        walkTimer = window.setInterval(() => {
          if (!paused && inViewRef.current) {
            setStepFrame((prev) => (prev === 0 ? 1 : 0));
          }
        }, 220);
      }
    };

    const stopLoops = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      if (walkTimer !== null) {
        window.clearInterval(walkTimer);
        walkTimer = null;
      }
      lastFrameTimeRef.current = null;
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        inViewRef.current = entry.isIntersecting;
        if (inViewRef.current) startLoops();
        else stopLoops();
      },
      { threshold: 0.05 },
    );
    observer.observe(el);

    return () => {
      stopLoops();
      observer.disconnect();
    };
  }, [paused]);

  const jumpToPct = (pct) => {
    progressRef.current = pct;
    setWalkPct(pct);
  };

  const activeStage =
    STAGES.find((s) => walkPct >= s.range[0] && walkPct < s.range[1]) || STAGES[0];
  const boyLeftPercent = -6 + (walkPct / 100) * 112;

  return (
    <section
      ref={bannerRef}
      aria-label="Hire a Senior Frontend Developer"
      className={`relative w-full overflow-hidden transition-colors duration-300 ${dark ? 'bg-[#0B1221]' : 'bg-[#DDEAF2]'
        }`}
    >
      {/* Full-Banner Fireworks & Crackers Celebration on Completing Step 3 (Deploy) */}
      <FireworksCelebration dark={dark} active={walkPct >= 81} loop zIndexClass="z-40" />

      {/* SKY BACKDROP LAYER */}
      <div
        className={`relative pt-4 md:pt-6 pb-6 sm:pb-7 ${dark
          ? 'bg-gradient-to-b from-[#0A0D14] via-[#131C2E] to-[#233227]'
          : 'bg-gradient-to-b from-[#F8FAFC] via-[#E5F0F7] to-[#D8EAF4]'
          }`}
      >
        {/* Ambient Radial Spotlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[680px] h-[300px] rounded-full"
          style={{ background: dark ? 'radial-gradient(ellipse, rgba(6,182,212,0.14) 0%, transparent 70%)' : 'radial-gradient(ellipse, rgba(125,211,252,0.28) 0%, transparent 70%)' }}
        />

        {/* Twinkling Stars (Dark Mode) */}
        {dark && (
          <div className="pointer-events-none absolute inset-0 opacity-80" aria-hidden="true">
            {[
              { top: '16%', left: '12%', delay: 0 },
              { top: '28%', left: '30%', delay: 0.7 },
              { top: '15%', left: '68%', delay: 1.3 },
              { top: '34%', left: '84%', delay: 0.4 },
              { top: '20%', left: '92%', delay: 1.1 },
            ].map((star, idx) => (
              <motion.span
                key={idx}
                animate={{ opacity: [0.3, 1, 0.3], scale: [1, 1.3, 1] }}
                transition={{ duration: 2.8, repeat: Infinity, delay: star.delay }}
                style={{ top: star.top, left: star.left }}
                className="absolute w-1.5 h-1.5 bg-cyan-300"
              />
            ))}
          </div>
        )}

        {/* Continuous Moving Realistic Clouds across the Sky */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden z-10" aria-hidden="true">
          {[
            { dur: '26s', delay: '-2s', pos: 'top-2 sm:top-3', variant: 'wide', bobY: -5, bobDur: 5 },
            { dur: '34s', delay: '-7s', pos: 'top-14 sm:top-16 opacity-85 scale-90', variant: 'puff', bobY: 4, bobDur: 6 },
            { dur: '22s', delay: '-12s', pos: 'bottom-2 sm:bottom-3 opacity-80 scale-75', variant: 'wide', bobY: -4, bobDur: 4.5 },
            { dur: '30s', delay: '-17s', pos: 'top-4 sm:top-5 opacity-90 scale-95', variant: 'puff', bobY: 5, bobDur: 5.5 },
            { dur: '28s', delay: '-23s', pos: 'top-20 sm:top-24 opacity-80 scale-75', variant: 'wide', bobY: -4, bobDur: 5.2 },
            { dur: '36s', delay: '-29s', pos: 'top-8 opacity-85 scale-90', variant: 'puff', bobY: 4, bobDur: 6.2 },
            { dur: '24s', delay: '-5s', pos: 'hidden sm:block bottom-5 opacity-75 scale-[0.7]', variant: 'puff', bobY: -3, bobDur: 4.8 },
            { dur: '32s', delay: '-14s', pos: 'hidden sm:block top-1 opacity-85 scale-[0.85]', variant: 'wide', bobY: 4, bobDur: 5.8 },
            { dur: '25s', delay: '-20s', pos: 'hidden md:block bottom-1 opacity-75 scale-90', variant: 'puff', bobY: -4, bobDur: 5.0 },
            { dur: '38s', delay: '-33s', pos: 'hidden md:block top-16 opacity-75 scale-105', variant: 'wide', bobY: 5, bobDur: 6.4 },
            { dur: '21s', delay: '-10s', pos: 'hidden lg:block top-10 opacity-70 scale-[0.68]', variant: 'puff', bobY: -3, bobDur: 4.4 },
            { dur: '29s', delay: '-25s', pos: 'hidden lg:block bottom-6 opacity-85 scale-80', variant: 'wide', bobY: 4, bobDur: 5.4 },
          ].map((cloud, idx) => (
            <div
              key={idx}
              style={{ animationDuration: cloud.dur, animationDelay: cloud.delay }}
              className={`animate-cloud-drift absolute left-0 ${cloud.pos}`}
            >
              <motion.div
                animate={{ y: [0, cloud.bobY, 0] }}
                transition={{ duration: cloud.bobDur, repeat: Infinity, ease: 'easeInOut' }}
              >
                <PixelCloud dark={dark} variant={cloud.variant} />
              </motion.div>
            </div>
          ))}
        </div>

        {/* CENTERED SENIOR FRONTEND DEVELOPER HIRING CTA & STACK PILLS */}
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 relative z-20 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl sm:text-4xl lg:text-[42px] 2xl:text-5xl font-bold font-inter tracking-tight leading-[1.15]">
              <span className={dark ? 'text-white' : 'text-[#0F172A]'}>Hire a </span>
              <span className="gradient-text-cyan-purple">Senior Frontend Developer</span>
            </h2>

            <p
              className={`mt-3 text-sm sm:text-base 2xl:text-lg max-w-2xl mx-auto leading-relaxed font-inter font-medium ${dark ? 'text-slate-300' : 'text-slate-600'
                }`}
            >
              Need clean architecture, fast Core Web Vitals, and pixel-perfect React &amp; Next.js UI? I take products smoothly from design to live deploy.
            </p>

            {/* Dev Wisdom Quote Carousel */}
            <DevWisdomStrip dark={dark} />
          </div>
        </div>
      </div>

      {/* PIXEL MEADOW + 3 SIGNPOST STAGES (DESIGN -> DEVELOPED -> DEPLOY) + CUTE CODER CAT */}
      <div
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        className={`relative h-[220px] sm:h-[246px] w-full select-none ${dark
          ? 'bg-gradient-to-b from-[#334623] via-[#3A5026] to-[#2B3D1C]'
          : 'bg-gradient-to-b from-[#91B568] via-[#84AA5B] to-[#749B4B]'
          }`}
      >
        {/* Grass horizon blend */}
        <div
          className={`absolute top-0 inset-x-0 ${dark
            ? 'h-6 bg-gradient-to-b from-[#233227] to-transparent'
            : 'h-2 bg-[#739B49]'
            }`}
          aria-hidden="true"
        />

        {/* Continuous Horizontal Pixel Stone Road */}
        <div
          className={`absolute inset-x-0 top-[128px] sm:top-[142px] h-12 sm:h-14 border-y-2 z-10 overflow-hidden ${dark ? 'bg-[#63666D] border-[#26282E]' : 'bg-[#B2B7BE] border-[#888E96]'
            }`}
          style={{
            boxShadow: dark ? 'inset 0 3px 0 rgba(0,0,0,0.28), inset 0 -3px 0 rgba(0,0,0,0.35)' : undefined,
            backgroundImage: dark
              ? 'repeating-linear-gradient(90deg, rgba(0,0,0,0.14) 0px, rgba(0,0,0,0.14) 2px, transparent 2px, transparent 28px), repeating-linear-gradient(0deg, rgba(255,255,255,0.06) 0px, rgba(255,255,255,0.06) 2px, transparent 2px, transparent 20px)'
              : 'repeating-linear-gradient(90deg, rgba(0,0,0,0.12) 0px, rgba(0,0,0,0.12) 2px, transparent 2px, transparent 28px), repeating-linear-gradient(0deg, rgba(255,255,255,0.25) 0px, rgba(255,255,255,0.25) 2px, transparent 2px, transparent 20px)',
          }}
          aria-hidden="true"
        />

        {/* Centered Stage Elements Wrapper */}
        <div className="relative mx-auto h-full w-full max-w-container">
          {/* Green Coding Journey Peak & S-Curve Pipeline (inspired by green milestone trail) */}
          <div className="pointer-events-none absolute left-[64%] sm:left-[64.5%] -translate-x-1/2 top-[12px] sm:top-[6px] z-[4] scale-[0.65] sm:scale-90 md:scale-100 origin-top">
            <GreenCodeJourney dark={dark} />
          </div>

          {/* Right-side Pixel Trees */}
          <div className="pointer-events-none absolute right-2 sm:right-10 -top-5 sm:-top-8 flex items-end gap-1 sm:gap-2 z-[5] opacity-95 scale-90 sm:scale-100 origin-bottom-right">
            <PixelTree dark={dark} />
            <PixelTree dark={dark} tall />
            <span className="hidden sm:inline-flex"><PixelTree dark={dark} /></span>
            <span className="hidden sm:inline-flex"><PixelTree dark={dark} tall /></span>
          </div>

          {/* 3 Clickable Wooden Pixel Signposts: DESIGN, DEVELOPED, DEPLOY */}
          {STAGES.map((stage) => (
            <PixelSignpost
              key={stage.id}
              stage={stage}
              isActive={activeStage.id === stage.id}
              dark={dark}
              onSelect={jumpToPct}
            />
          ))}

          {/* Far-Right Live Treasure Chest */}
          <div className="pointer-events-none absolute right-1.5 sm:right-8 top-[96px] sm:top-[94px] z-20 scale-[0.78] sm:scale-100 origin-bottom-right">
            <PixelChest dark={dark} active={activeStage.id === 'deploy'} />
          </div>

          {/* CUTE WALKING PIXEL CODER CAT MOVING FROM START TO END ACROSS ALL 3 STAGES */}
          <div
            style={{ left: `${boyLeftPercent}%` }}
            className="absolute top-[84px] sm:top-[78px] z-30 flex items-end will-change-[left] scale-[0.84] sm:scale-100 origin-bottom-left"
          >
            <motion.div
              animate={{ y: paused ? 0 : [0, -3.5, 0] }}
              transition={{ duration: 0.4, repeat: Infinity, ease: 'easeInOut' }}
              className="relative flex items-end"
            >
              <PixelCoderCat stepFrame={stepFrame} />

              {/* Big 2-Line Retro RPG Speech Bubble */}
              <div
                className={`absolute bottom-[46px] sm:bottom-11 px-2 sm:px-5 md:px-6 py-1 sm:py-3 border-2 sm:border-[3px] font-mono text-[8.5px] sm:text-xs md:text-sm font-bold leading-snug text-center whitespace-nowrap ${walkPct > 55 ? 'right-full mr-2 sm:mr-3' : 'left-full ml-2 sm:ml-3'
                  } ${dark
                    ? 'bg-white border-[#1F1814] text-[#1E140F] shadow-[3px_3px_0px_rgba(0,0,0,0.42)] sm:shadow-[6px_6px_0px_rgba(0,0,0,0.42)]'
                    : 'bg-white border-[#291C16] text-[#291C16] shadow-[3px_3px_0px_rgba(41,28,22,0.22)] sm:shadow-[6px_6px_0px_rgba(41,28,22,0.22)]'
                  }`}
              >
                <span
                  className={`absolute bottom-3 sm:bottom-4 w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 rotate-45 ${walkPct > 55
                    ? '-right-[7px] sm:-right-[9px] border-r-2 sm:border-r-[3px] border-t-2 sm:border-t-[3px]'
                    : '-left-[7px] sm:-left-[9px] border-l-2 sm:border-l-[3px] border-b-2 sm:border-b-[3px]'
                    } ${dark ? 'bg-white border-[#1F1814]' : 'bg-white border-[#291C16]'}`}
                  aria-hidden="true"
                />
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeStage.id}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.18 }}
                    className="relative z-10"
                  >
                    <span className="block">{activeStage.bubbleLine1}</span>
                    <span className="block">{activeStage.bubbleLine2}</span>
                  </motion.div>
                </AnimatePresence>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
