import { useRef, useState } from 'react';
import { Accordion, AccordionItem } from '@heroui/react';
import { FaArrowRight, FaCheck, FaChevronLeft, FaChevronRight, FaCopy, FaPhoneAlt, FaWhatsapp } from 'react-icons/fa';
import { LuShieldCheck, LuSparkles } from 'react-icons/lu';
import { PACKAGES, FAQS } from './servicesData';

const PACKAGE_BONUS = {
  p1: { label: '7-day free launch support & fixes', tag: 'INCLUDED' },
  p2: { label: '95+ Lighthouse audit & 1:1 reviews', tag: 'POPULAR' },
  p3: { label: 'Shared web + mobile design tokens', tag: 'NEW' },
  p4: { label: 'Dedicated maintenance & SLA care', tag: 'PRO' },
};

export default function ServicePackages({ dark }) {
  const [copied, setCopied] = useState(false);
  const railRef = useRef(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const updateScrollButtons = () => {
    const el = railRef.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > 8);
    setCanNext(el.scrollLeft < el.scrollWidth - el.clientWidth - 8);
  };

  const scrollRail = (direction) => {
    const el = railRef.current;
    if (!el) return;
    const firstCard = el.querySelector('article');
    const step = firstCard ? firstCard.offsetWidth + 16 : el.clientWidth * 0.85;
    el.scrollBy({ left: direction * step, behavior: 'smooth' });
  };

  const heading = dark ? 'text-[#E6F4F0]' : 'text-[#0F172A]';
  const muted = dark ? 'text-[#A3BDB6]' : 'text-[#475569]';

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText('abhisheknamdev9171@gmail.com');
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = 'mailto:abhisheknamdev9171@gmail.com';
    }
  };

  return (
    <div className="mt-16 space-y-16 md:mt-24 md:space-y-20">
      {/* Fresh Soft-Mint Pricing Cards (Comfortable Full Width, Never Thin) */}
      <div>
        <header className="mx-auto mb-10 max-w-xl text-center">
          <h3 className={`text-2xl sm:text-3xl font-bold tracking-tight ${heading}`}>
            Simple <span className="text-[#059669] dark:text-[#6EE7B7]">Packages</span>
          </h3>
          <p className={`mt-2 text-sm sm:text-[15px] ${muted}`}>
            Clear scope, fixed milestones, and post-launch support included.
          </p>
        </header>

        <div
          ref={railRef}
          onScroll={updateScrollButtons}
          className="flex overflow-x-auto snap-x snap-mandatory gap-4 -mx-4 px-4 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:mx-0 md:px-0 md:pb-0 md:overflow-visible md:grid md:grid-cols-2 xl:grid-cols-4 md:gap-5 items-stretch"
        >
          {PACKAGES.map((pkg) => {
            const isPopular = Boolean(pkg.popular);
            const bonus = PACKAGE_BONUS[pkg.id] || { label: 'Post-launch support included', tag: 'NEW' };

            return (
              <article
                key={pkg.id}
                className={`group shrink-0 w-[84%] sm:w-[70%] snap-center md:w-auto flex flex-col rounded-[28px] border p-5 sm:p-6 xl:p-5 2xl:p-6 transition-all duration-200 hover:-translate-y-1 ${
                  isPopular
                    ? dark
                      ? 'border-2 border-emerald-400/60 bg-[#071D20] shadow-[0_18px_40px_-20px_rgba(16,185,129,0.32)]'
                      : 'border-2 border-[#34D399] bg-white shadow-[0_18px_40px_-20px_rgba(16,185,129,0.22)]'
                    : dark
                      ? 'border-white/10 bg-[#071A24] shadow-[0_12px_30px_-18px_rgba(0,0,0,0.65)] hover:border-emerald-400/35'
                      : 'border-slate-200/85 bg-white shadow-[0_10px_30px_-18px_rgba(15,23,42,0.12)] hover:border-emerald-300'
                }`}
              >
                {/* Centered Title & Tier Subtitle */}
                <div className="text-center">
                  <span
                    className={`block text-[10.5px] font-bold uppercase tracking-[0.14em] ${
                      isPopular
                        ? 'text-[#059669] dark:text-[#6EE7B7]'
                        : dark
                          ? 'text-[#86A8A0]'
                          : 'text-slate-400'
                    }`}
                  >
                    {pkg.badge}
                  </span>
                  <h4 className={`mt-1 text-[20px] font-bold tracking-[-0.02em] ${heading}`}>
                    {pkg.name}
                  </h4>
                </div>

                {/* Signature Soft-Mint Rounded Price Box */}
                <div
                  className={`mt-5 rounded-2xl px-4 py-5 text-center ${
                    dark
                      ? 'bg-[#0E312B] text-[#ECFDF5]'
                      : 'bg-[#E9F8F1] text-[#0F172A]'
                  }`}
                >
                  <p className="font-inter text-[19px] xl:text-[18px] 2xl:text-[21px] font-extrabold leading-tight tracking-tight whitespace-nowrap">
                    {pkg.price}
                  </p>
                  <p
                    className={`mt-1 text-[11.5px] font-medium ${
                      dark ? 'text-emerald-200/80' : 'text-[#3B6B5A]'
                    }`}
                  >
                    Fixed milestone · 50% start / 50% launch
                  </p>
                </div>

                {/* Primary Feature Checklist with Soft Mint Check Circles */}
                <ul className="mt-6 flex flex-col gap-3">
                  {pkg.features.slice(0, 3).map((feat) => (
                    <li key={feat} className="flex items-center gap-3">
                      <span
                        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${
                          dark
                            ? 'bg-emerald-500/20 text-emerald-300'
                            : 'bg-[#D6F3E6] text-[#047857]'
                        }`}
                      >
                        <FaCheck className="text-[9.5px]" aria-hidden="true" />
                      </span>
                      <span className={`text-[13.5px] font-medium leading-snug ${heading}`}>
                        {feat}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* Highlighted Soft-Mint Bonus Pill with Amber Tag (Matches Reference) */}
                <div
                  className={`relative mt-5 rounded-2xl px-3.5 py-3 flex items-center gap-3 ${
                    dark
                      ? 'bg-[#0E2E29] text-[#E6F4F0]'
                      : 'bg-[#EBF9F3] text-[#0F172A]'
                  }`}
                >
                  <span className="absolute -top-2.5 right-3 rounded-full bg-[#FBBF24] px-2.5 py-0.5 text-[9px] font-extrabold uppercase tracking-wider text-slate-950 shadow-sm">
                    {bonus.tag}
                  </span>
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
                      dark
                        ? 'bg-emerald-400/20 text-emerald-300'
                        : 'bg-white text-[#059669] shadow-sm'
                    }`}
                  >
                    {isPopular ? (
                      <LuSparkles className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <LuShieldCheck className="h-4 w-4" aria-hidden="true" />
                    )}
                  </span>
                  <span className="text-[12.5px] font-semibold leading-snug pr-4">
                    {bonus.label}
                  </span>
                </div>

                {/* Remaining Features */}
                <ul className="mt-4 mb-7 flex flex-1 flex-col gap-3">
                  {pkg.features.slice(3).map((feat) => (
                    <li key={feat} className="flex items-center gap-3">
                      <span
                        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${
                          dark
                            ? 'bg-emerald-500/20 text-emerald-300'
                            : 'bg-[#D6F3E6] text-[#047857]'
                        }`}
                      >
                        <FaCheck className="text-[9.5px]" aria-hidden="true" />
                      </span>
                      <span className={`text-[13.5px] font-medium leading-snug ${heading}`}>
                        {feat}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* Clean Rounded-Full Select Plan Pill Button */}
                <a
                  href="#contact"
                  className={`mt-auto inline-flex w-full items-center justify-center gap-2 rounded-full py-3 text-[13.5px] font-bold transition-all duration-200 ${
                    isPopular
                      ? 'bg-[#059669] text-white shadow-[0_8px_20px_-6px_rgba(5,150,105,0.45)] hover:bg-[#047857] dark:bg-emerald-400 dark:text-slate-950 dark:hover:bg-emerald-300'
                      : dark
                        ? 'border border-white/20 bg-transparent text-white hover:border-emerald-400 hover:bg-emerald-400 hover:text-slate-950'
                        : 'border border-slate-300 bg-white text-[#0F172A] hover:border-[#059669] hover:bg-[#059669] hover:text-white'
                  }`}
                >
                  <span>Select Plan</span>
                </a>
              </article>
            );
          })}
        </div>

        {/* Mobile Carousel Arrow Controls */}
        <div className="mt-5 flex items-center justify-center gap-3 md:hidden">
          <button
            type="button"
            onClick={() => scrollRail(-1)}
            disabled={!canPrev}
            aria-label="Previous package"
            className={`flex h-10 w-10 items-center justify-center rounded-full border shadow-sm transition-all cursor-pointer ${
              dark
                ? 'border-white/15 bg-[#071A24] text-white hover:border-emerald-400/50'
                : 'border-slate-200 bg-white text-slate-700 hover:border-emerald-400'
            } ${!canPrev ? 'opacity-40 cursor-not-allowed' : ''}`}
          >
            <FaChevronLeft className="text-xs" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => scrollRail(1)}
            disabled={!canNext}
            aria-label="Next package"
            className={`flex h-10 w-10 items-center justify-center rounded-full border shadow-sm transition-all cursor-pointer ${
              dark
                ? 'border-white/15 bg-[#071A24] text-white hover:border-emerald-400/50'
                : 'border-slate-200 bg-white text-slate-700 hover:border-emerald-400'
            } ${!canNext ? 'opacity-40 cursor-not-allowed' : ''}`}
          >
            <FaChevronRight className="text-xs" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Simple Centered FAQ */}
      <div className="mx-auto max-w-3xl">
        <header className="mb-7 text-center">
          <h3 className={`text-2xl sm:text-3xl font-bold tracking-tight ${heading}`}>
            Frequently Asked <span className="text-[#059669] dark:text-[#6EE7B7]">Questions</span>
          </h3>
        </header>

        <Accordion
          variant="splitted"
          selectionMode="single"
          defaultExpandedKeys={['0']}
          itemClasses={{
            base: [
              'rounded-2xl! shadow-none!',
              dark
                ? 'border border-white/[0.08] bg-[#071A24] data-[open=true]:border-emerald-400/40'
                : 'border border-slate-200/80 bg-white data-[open=true]:border-emerald-400/60',
            ].join(' '),
            title: `text-sm sm:text-[15px] font-semibold ${heading}`,
            trigger: 'px-5 py-4',
            content: `px-5 pb-4 pt-0 text-[13.5px] leading-relaxed ${muted}`,
            indicator: 'text-[#059669] dark:text-[#6EE7B7]',
          }}
          className="gap-2.5 px-0"
        >
          {FAQS.map((faq, idx) => (
            <AccordionItem key={String(idx)} aria-label={faq.q} title={faq.q}>
              {faq.a}
            </AccordionItem>
          ))}
        </Accordion>
      </div>

      {/* Integrated Soft-Mint Contact Strip */}
      <div
        className={`flex flex-col items-center justify-between gap-5 rounded-3xl border px-6 py-7 text-center lg:flex-row lg:text-left sm:px-8 ${
          dark
            ? 'border-emerald-400/20 bg-[#0A2422]'
            : 'border-emerald-200/90 bg-[#E9F8F1]'
        }`}
      >
        <div>
          <h3 className={`text-xl font-bold ${heading}`}>
            Ready to start your project?
          </h3>
          <p className={`mt-1 text-sm ${muted}`}>
            Drop a message or call directly — quick reply within 24 hours.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2.5">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full bg-[#059669] px-5 py-2.5 text-[13px] font-bold text-white shadow-sm transition hover:bg-[#047857] dark:bg-emerald-400 dark:text-slate-950"
          >
            <span>Contact me</span>
            <FaArrowRight className="text-[10px]" aria-hidden="true" />
          </a>
          <a
            href="tel:+917024073871"
            className={`inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-[13px] font-semibold transition ${
              dark
                ? 'border-white/15 bg-white/[0.05] text-white hover:bg-white/[0.1]'
                : 'border-slate-200 bg-white text-[#0F172A] hover:bg-slate-50'
            }`}
          >
            <FaPhoneAlt className="text-xs text-[#059669] dark:text-[#6EE7B7]" aria-hidden="true" />
            <span>+91 7024073871</span>
          </a>
          <a
            href="https://wa.me/917024073871"
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-[13px] font-semibold transition ${
              dark
                ? 'border-white/15 bg-white/[0.05] text-white hover:bg-white/[0.1]'
                : 'border-slate-200 bg-white text-[#0F172A] hover:bg-slate-50'
            }`}
          >
            <FaWhatsapp className="text-emerald-500" aria-hidden="true" />
            <span>WhatsApp</span>
          </a>
          <button
            type="button"
            onClick={copyEmail}
            className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2.5 text-[13px] font-semibold transition cursor-pointer ${
              dark
                ? 'border-white/15 bg-white/[0.05] text-slate-200 hover:text-white'
                : 'border-slate-200 bg-white text-[#475569] hover:text-[#0F172A]'
            }`}
          >
            {copied ? (
              <>
                <FaCheck className="text-xs text-emerald-500" aria-hidden="true" />
                <span>Copied!</span>
              </>
            ) : (
              <>
                <FaCopy className="text-xs opacity-75" aria-hidden="true" />
                <span>Copy email</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
