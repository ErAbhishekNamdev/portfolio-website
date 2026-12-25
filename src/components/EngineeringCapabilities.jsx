import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaArrowRight, FaCheck, FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import { SERVICES_DATA, FILTER_TABS } from './servicesData';

const CARD_ACCENTS = {
  'web-dev': {
    halo: 'bg-blue-50 ring-1 ring-blue-100/90 dark:bg-blue-500/10 dark:ring-blue-400/20',
    iconBg: 'bg-gradient-to-br from-blue-500 via-blue-600 to-sky-400 text-white shadow-[0_8px_20px_-6px_rgba(37,99,235,0.55)]',
    check: 'bg-blue-100 text-blue-600 dark:bg-blue-500/20 dark:text-blue-300',
    numHover: 'group-hover:text-blue-500/40',
    btn: 'bg-blue-50 text-blue-700 group-hover:bg-blue-600 group-hover:text-white dark:bg-blue-500/15 dark:text-blue-300 dark:group-hover:bg-blue-500 dark:group-hover:text-white',
    borderHover: 'hover:border-blue-300/90 dark:hover:border-blue-400/40',
  },
  'react-next': {
    halo: 'bg-indigo-50 ring-1 ring-indigo-100/90 dark:bg-indigo-500/10 dark:ring-indigo-400/20',
    iconBg: 'bg-gradient-to-br from-indigo-500 via-indigo-600 to-blue-500 text-white shadow-[0_8px_20px_-6px_rgba(79,70,229,0.55)]',
    check: 'bg-indigo-100 text-indigo-600 dark:bg-indigo-500/20 dark:text-indigo-300',
    numHover: 'group-hover:text-indigo-500/40',
    btn: 'bg-indigo-50 text-indigo-700 group-hover:bg-indigo-600 group-hover:text-white dark:bg-indigo-500/15 dark:text-indigo-300 dark:group-hover:bg-indigo-500 dark:group-hover:text-white',
    borderHover: 'hover:border-indigo-300/90 dark:hover:border-indigo-400/40',
  },
  'mobile-dev': {
    halo: 'bg-violet-50 ring-1 ring-violet-100/90 dark:bg-violet-500/10 dark:ring-violet-400/20',
    iconBg: 'bg-gradient-to-br from-violet-500 via-purple-600 to-fuchsia-500 text-white shadow-[0_8px_20px_-6px_rgba(124,58,237,0.55)]',
    check: 'bg-violet-100 text-violet-600 dark:bg-violet-500/20 dark:text-violet-300',
    numHover: 'group-hover:text-violet-500/40',
    btn: 'bg-violet-50 text-violet-700 group-hover:bg-violet-600 group-hover:text-white dark:bg-violet-500/15 dark:text-violet-300 dark:group-hover:bg-violet-500 dark:group-hover:text-white',
    borderHover: 'hover:border-violet-300/90 dark:hover:border-violet-400/40',
  },
  'uiux-code': {
    halo: 'bg-rose-50 ring-1 ring-rose-100/90 dark:bg-rose-500/10 dark:ring-rose-400/20',
    iconBg: 'bg-gradient-to-br from-rose-500 via-pink-500 to-orange-400 text-white shadow-[0_8px_20px_-6px_rgba(244,63,94,0.5)]',
    check: 'bg-rose-100 text-rose-600 dark:bg-rose-500/20 dark:text-rose-300',
    numHover: 'group-hover:text-rose-500/40',
    btn: 'bg-rose-50 text-rose-700 group-hover:bg-rose-600 group-hover:text-white dark:bg-rose-500/15 dark:text-rose-300 dark:group-hover:bg-rose-500 dark:group-hover:text-white',
    borderHover: 'hover:border-rose-300/90 dark:hover:border-rose-400/40',
  },
  'opt-fixes': {
    halo: 'bg-amber-50 ring-1 ring-amber-100/90 dark:bg-amber-500/10 dark:ring-amber-400/20',
    iconBg: 'bg-gradient-to-br from-amber-500 via-orange-500 to-yellow-400 text-white shadow-[0_8px_20px_-6px_rgba(245,158,11,0.55)]',
    check: 'bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-300',
    numHover: 'group-hover:text-amber-500/40',
    btn: 'bg-amber-50 text-amber-800 group-hover:bg-amber-500 group-hover:text-white dark:bg-amber-500/15 dark:text-amber-300 dark:group-hover:bg-amber-500 dark:group-hover:text-slate-950',
    borderHover: 'hover:border-amber-300/90 dark:hover:border-amber-400/40',
  },
  'deploy-support': {
    halo: 'bg-emerald-50 ring-1 ring-emerald-100/90 dark:bg-emerald-500/10 dark:ring-emerald-400/20',
    iconBg: 'bg-gradient-to-br from-emerald-500 via-teal-500 to-cyan-500 text-white shadow-[0_8px_20px_-6px_rgba(16,185,129,0.55)]',
    check: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300',
    numHover: 'group-hover:text-emerald-500/40',
    btn: 'bg-emerald-50 text-emerald-700 group-hover:bg-emerald-600 group-hover:text-white dark:bg-emerald-500/15 dark:text-emerald-300 dark:group-hover:bg-emerald-500 dark:group-hover:text-slate-950',
    borderHover: 'hover:border-emerald-300/90 dark:hover:border-emerald-400/40',
  },
};

const FOCUS_LABELS = {
  'web-dev': 'Responsive & SEO-ready',
  'react-next': 'App Router & State',
  'mobile-dev': 'iOS & Android UI',
  'uiux-code': 'Pixel-accurate Build',
  'opt-fixes': 'Core Web Vitals',
  'deploy-support': 'CI/CD & Hosting',
};

export default function EngineeringCapabilities({ dark }) {
  const [activeFilter, setActiveFilter] = useState('all');
  const railRef = useRef(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const matches = (service, tabId) => {
    if (tabId === 'all') return true;
    if (tabId === 'optimization') {
      return service.category === 'optimization' || service.category === 'devops';
    }
    return service.category === tabId;
  };

  const filtered = SERVICES_DATA.filter((s) => matches(s, activeFilter));

  const updateScrollButtons = () => {
    const el = railRef.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > 8);
    setCanNext(el.scrollLeft < el.scrollWidth - el.clientWidth - 8);
  };

  useEffect(() => {
    const el = railRef.current;
    if (el) {
      el.scrollTo({ left: 0, behavior: 'auto' });
    }
    const id = requestAnimationFrame(updateScrollButtons);
    return () => cancelAnimationFrame(id);
  }, [activeFilter]);

  const scrollRail = (direction) => {
    const el = railRef.current;
    if (!el) return;
    const firstCard = el.querySelector('article');
    const step = firstCard ? firstCard.offsetWidth + 16 : el.clientWidth * 0.85;
    el.scrollBy({ left: direction * step, behavior: 'smooth' });
  };

  const heading = dark ? 'text-[#D3E4FE]' : 'text-[#0B1C30]';
  const muted = dark ? 'text-[#9FB2CC]' : 'text-[#434655]';

  return (
    <div>
      {/* Clean Job-Focused Header */}
      <header className="mx-auto mb-8 max-w-2xl text-center">
        <h2 className={`text-3xl sm:text-[40px] font-bold tracking-tight leading-tight ${heading}`}>
          What I <span className="gradient-text-cyan-purple">Build</span>
        </h2>
        <p className={`mt-3 text-sm sm:text-[15px] leading-relaxed ${muted}`}>
          Hands-on frontend and full-stack capabilities — from responsive React &amp; Next.js interfaces to mobile UI, performance tuning, and CI/CD delivery.
        </p>
      </header>

      {/* Filter Pills */}
      <div className="mb-10 flex justify-center">
        <div
          role="tablist"
          aria-label="Filter capabilities"
          className={`inline-flex max-w-full items-center gap-1.5 overflow-x-auto rounded-full border p-1.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${
            dark
              ? 'border-white/10 bg-[#05182F]'
              : 'border-slate-200/85 bg-[#EFF3FA]'
          }`}
        >
          {FILTER_TABS.map((tab) => {
            const active = activeFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveFilter(tab.id)}
                className={`shrink-0 rounded-full px-4 py-1.5 text-xs font-semibold whitespace-nowrap transition-all duration-150 cursor-pointer ${
                  active
                    ? 'bg-gradient-to-r from-[#1E3A8A] via-[#2563EB] to-[#EA580C] text-white shadow-[0_6px_16px_-4px_rgba(30,58,138,0.42)]'
                    : dark
                      ? 'text-[#C4C5D7] hover:bg-white/[0.08] hover:text-white'
                      : 'text-[#434655] hover:bg-white hover:text-[#0B1C30]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Responsive Grid / Mobile Peek Carousel */}
      <div
        ref={railRef}
        onScroll={updateScrollButtons}
        className="flex overflow-x-auto snap-x snap-mandatory gap-3 -mx-4 px-3 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:mx-0 md:px-0 md:pb-0 md:overflow-visible md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-5 items-stretch"
      >
        <AnimatePresence mode="popLayout">
          {filtered.map((service) => {
            const Icon = service.icon;
            const accent = CARD_ACCENTS[service.id] || CARD_ACCENTS['web-dev'];
            const focusLabel = FOCUS_LABELS[service.id] || 'Production UI';

            return (
              <motion.article
                layout
                key={service.id}
                initial={{ opacity: 0.9, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className={`group shrink-0 w-[94%] sm:w-[82%] snap-center md:w-auto flex flex-col rounded-3xl border p-5 sm:p-6 transition-all duration-200 hover:-translate-y-1 ${
                  dark
                    ? `border-white/[0.09] bg-[#06182F] shadow-[0_12px_30px_-18px_rgba(0,0,0,0.7)] ${accent.borderHover}`
                    : `border-slate-200/85 bg-white shadow-[0_10px_30px_-18px_rgba(11,28,48,0.14)] hover:shadow-[0_22px_44px_-20px_rgba(29,78,216,0.18)] ${accent.borderHover}`
                }`}
              >
                {/* Top Row: Icon Medallion + Number */}
                <div className="mb-5 flex items-center justify-between gap-3">
                  <div className={`inline-flex shrink-0 rounded-[18px] p-1 transition-transform duration-300 group-hover:scale-105 ${accent.halo}`}>
                    <div
                      className={`relative flex h-12 w-12 items-center justify-center overflow-hidden rounded-[14px] ring-1 ring-inset ring-white/30 ${accent.iconBg}`}
                    >
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/30 via-transparent to-black/15"
                      />
                      <Icon className="relative z-10 h-6 w-6 drop-shadow-[0_1px_2px_rgba(0,0,0,0.2)]" strokeWidth={2} aria-hidden="true" />
                    </div>
                  </div>
                  <span
                    className={`font-mono text-2xl font-extrabold tracking-tight transition-colors duration-200 ${
                      dark ? 'text-white/[0.1]' : 'text-slate-900/[0.08]'
                    } ${accent.numHover}`}
                    aria-hidden="true"
                  >
                    {service.number}
                  </span>
                </div>

                {/* Title & Summary */}
                <h3 className={`text-[17px] font-bold leading-snug tracking-[-0.02em] ${heading}`}>
                  {service.title}
                </h3>
                <p className={`mt-2 mb-5 text-[13.5px] leading-relaxed ${muted}`}>
                  {service.description}
                </p>

                {/* Key Deliverables Well */}
                <div
                  className={`mb-5 flex-1 rounded-2xl p-4 ${
                    dark ? 'bg-white/[0.035]' : 'bg-[#F5F7FC]'
                  }`}
                >
                  <ul className="flex flex-col gap-2.5">
                    {service.deliverables.slice(0, 3).map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span
                          className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full ${accent.check}`}
                        >
                          <FaCheck className="text-[7.5px]" aria-hidden="true" />
                        </span>
                        <span className={`text-[12.5px] font-medium leading-snug ${heading}`}>
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech Stack Chips */}
                <div className="mb-5 flex flex-wrap items-center gap-1.5">
                  {service.tech.slice(0, 4).map((t) => (
                    <span
                      key={t}
                      className={`rounded-lg px-2.5 py-1 text-[11px] font-medium ${
                        dark
                          ? 'bg-white/[0.06] text-slate-300'
                          : 'bg-slate-100/90 text-slate-600'
                      }`}
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {/* Job-Focused Footer (NO pricing / quotes) */}
                <div
                  className={`mt-auto flex items-center justify-between gap-3 border-t pt-4 ${
                    dark ? 'border-white/[0.08]' : 'border-slate-100'
                  }`}
                >
                  <div>
                    <span className={`block text-[10.5px] font-medium ${muted}`}>
                      Focus Area
                    </span>
                    <span className={`block font-inter text-[13.5px] font-bold tracking-tight ${heading}`}>
                      {focusLabel}
                    </span>
                  </div>

                  <a
                    href="#projects"
                    className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl px-4 py-2 text-[12.5px] font-bold transition-all duration-200 ${accent.btn}`}
                  >
                    <span>See work</span>
                    <FaArrowRight
                      className="text-[9.5px] transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </motion.article>
            );
          })}
        </AnimatePresence>
      </div>

      {/* Mobile Carousel Controls */}
      {filtered.length > 1 && (
        <div className="mt-5 flex items-center justify-center gap-3 md:hidden">
          <button
            type="button"
            onClick={() => scrollRail(-1)}
            disabled={!canPrev}
            aria-label="Previous capability"
            className={`flex h-10 w-10 items-center justify-center rounded-full border shadow-sm transition-all cursor-pointer ${
              dark
                ? 'border-white/15 bg-[#06182F] text-white hover:border-[#B7C4FF]/50'
                : 'border-slate-200 bg-white text-slate-700 hover:border-[#1D4ED8]'
            } ${!canPrev ? 'opacity-40 cursor-not-allowed' : ''}`}
          >
            <FaChevronLeft className="text-xs" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => scrollRail(1)}
            disabled={!canNext}
            aria-label="Next capability"
            className={`flex h-10 w-10 items-center justify-center rounded-full border shadow-sm transition-all cursor-pointer ${
              dark
                ? 'border-white/15 bg-[#06182F] text-white hover:border-[#B7C4FF]/50'
                : 'border-slate-200 bg-white text-slate-700 hover:border-[#1D4ED8]'
            } ${!canNext ? 'opacity-40 cursor-not-allowed' : ''}`}
          >
            <FaChevronRight className="text-xs" aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}
