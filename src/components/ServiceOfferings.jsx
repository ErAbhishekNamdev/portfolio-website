import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaArrowRight, FaCheck } from 'react-icons/fa';
import { SERVICES_DATA, FILTER_TABS } from './servicesData';

export default function ServiceOfferings({ dark }) {
  const [activeFilter, setActiveFilter] = useState('all');

  const filteredServices =
    activeFilter === 'all'
      ? SERVICES_DATA
      : SERVICES_DATA.filter((s) => {
        if (activeFilter === 'optimization') {
          return s.category === 'optimization' || s.category === 'devops';
        }
        return s.category === activeFilter;
      });

  return (
    <div>
      {/* Intro */}
      <header className="mx-auto mb-10 max-w-2xl 2xl:max-w-3xl text-center">
        <h2
          className={`font-inter text-3xl sm:text-4xl lg:text-[42px] 2xl:text-5xl font-bold leading-[1.15] tracking-tight ${dark ? 'text-white' : 'text-slate-900'
            }`}
        >
          What I Can <span className="gradient-text-cyan-purple">Build For You</span>
        </h2>
        <p className={`mt-3 text-sm sm:text-base 2xl:text-lg font-inter font-medium leading-relaxed ${dark ? 'text-slate-400' : 'text-slate-600'}`}>
          Frontend & UI engineering — React, Next.js, and performance work for startups that need
          sharp, high-converting web products.
        </p>
      </header>

      {/* Filters — sleek segmented pills */}
      <div className="mb-10 flex justify-center">
        <div
          className={`inline-flex max-w-full items-center gap-1 overflow-x-auto rounded-2xl border p-1.5 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${dark
            ? 'border-white/10 bg-[#0D1422]/90'
            : 'border-slate-200/90 bg-white/90 shadow-sm'
            }`}
          role="tablist"
          aria-label="Service categories"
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
                className={`relative shrink-0 rounded-xl px-3.5 py-2 text-xs sm:text-[13px] font-semibold transition-colors sm:px-4 ${active
                  ? dark
                    ? 'text-slate-950'
                    : 'text-white'
                  : dark
                    ? 'text-slate-400 hover:text-white'
                    : 'text-slate-600 hover:text-slate-900'
                  }`}
              >
                {active && (
                  <motion.span
                    layoutId="services-filter-line"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className={`absolute inset-0 rounded-xl ${dark
                      ? 'bg-gradient-to-r from-sky-400 to-cyan-400 shadow-[0_0_16px_rgba(56,189,248,0.35)]'
                      : 'bg-gradient-to-r from-sky-600 to-indigo-600 shadow-sm'
                      }`}
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Service grid */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2 2xl:grid-cols-3 lg:gap-5 2xl:gap-6">
        <AnimatePresence mode="popLayout">
          {filteredServices.map((service, idx) => {
            const Icon = service.icon;
            return (
              <motion.article
                layout
                key={service.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22, delay: idx * 0.04 }}
                whileHover={{ y: -3 }}
                className={`group relative flex flex-col overflow-hidden rounded-2xl border p-5 sm:p-6 transition-all duration-300 ${dark
                  ? 'border-white/[0.1] bg-gradient-to-b from-[#131C30]/95 to-[#0B101B]/98 shadow-[0_12px_32px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.06)] hover:border-sky-400/40'
                  : 'border-slate-200/90 bg-white shadow-[0_6px_24px_rgba(15,23,42,0.05)] hover:border-sky-300 hover:shadow-[0_14px_32px_rgba(14,165,233,0.1)]'
                  }`}
              >
                {/* Top accent bar */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-sky-400/60 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />

                <div className="mb-4 flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3.5 min-w-0">
                    <div
                      className={`mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-base transition-transform duration-300 group-hover:scale-105 ${dark
                        ? 'bg-sky-500/15 text-sky-400 ring-1 ring-sky-400/25'
                        : 'bg-sky-50 text-sky-600 ring-1 ring-sky-200'
                        }`}
                    >
                      <Icon />
                    </div>
                    <div className="min-w-0">
                      <span
                        className={`font-mono text-[10px] font-semibold tracking-wider uppercase ${dark ? 'text-slate-400' : 'text-slate-400'
                          }`}
                      >
                        {service.number}
                      </span>
                      <h3
                        className={`mt-0.5 text-[15px] font-bold leading-snug sm:text-base ${dark ? 'text-white' : 'text-slate-900'
                          }`}
                      >
                        {service.title}
                      </h3>
                    </div>
                  </div>
                  <span
                    className={`shrink-0 rounded-full border px-2.5 py-1 font-mono text-[10.5px] font-semibold leading-none ${dark
                      ? 'border-sky-400/25 bg-sky-500/10 text-sky-300'
                      : 'border-sky-200 bg-sky-50 text-sky-700'
                      }`}
                  >
                    {service.price}
                  </span>
                </div>

                <p className={`mb-4 text-[13px] leading-relaxed ${dark ? 'text-slate-300' : 'text-slate-600'}`}>
                  {service.description}
                </p>

                <ul className="mb-5 flex flex-1 flex-col gap-2">
                  {service.deliverables.slice(0, 3).map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span
                        className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full ${dark
                          ? 'bg-sky-500/15 text-sky-400'
                          : 'bg-sky-100 text-sky-600'
                          }`}
                      >
                        <FaCheck className="text-[8px]" />
                      </span>
                      <span className={`text-[12.5px] leading-snug ${dark ? 'text-slate-300' : 'text-slate-700'}`}>
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>

                <div
                  className={`mt-auto flex items-center justify-between gap-2 border-t pt-3.5 ${dark ? 'border-white/[0.08]' : 'border-slate-100'
                    }`}
                >
                  <div className="flex flex-wrap items-center gap-1.5 min-w-0">
                    {service.tech.slice(0, 3).map((t) => (
                      <span
                        key={t}
                        className={`rounded-md border px-2 py-0.5 font-mono text-[10px] font-medium ${dark
                          ? 'border-white/10 bg-white/[0.04] text-slate-300'
                          : 'border-slate-200 bg-slate-50 text-slate-600'
                          }`}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <a
                    href="/#contact"
                    className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg px-2.5 py-1 text-[12px] font-semibold transition ${dark
                      ? 'text-sky-400 hover:bg-sky-500/10 hover:text-sky-300'
                      : 'text-sky-700 hover:bg-sky-50 hover:text-sky-900'
                      }`}
                  >
                    Get quote
                    <FaArrowRight className="text-[9px] transition-transform group-hover:translate-x-0.5" />
                  </a>
                </div>
              </motion.article>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
}
