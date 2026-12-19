import { useRef, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import {
  FaEye,
  FaGithub,
  FaChevronLeft,
  FaChevronRight,
  FaCheckCircle,
  FaLock,
  FaExternalLinkAlt,
  FaArrowRight,
  FaExpand,
  FaTimes,
} from 'react-icons/fa';
import { useTheme } from '../ThemeContext';
import 'swiper/css';

const projects = [
  {
    category: 'Healthcare & Telemedicine',
    title: 'MediBook',
    desc: 'A complete doctor appointment booking and digital prescription management platform with doctor search, specialty filters, verified profiles, and instant consultation scheduling.',
    features: [
      'Doctor search & specialty filtering',
      'Real-time appointment slot booking',
      'Digital prescription management',
      'Verified doctor profiles & rating system',
      'Patient consultation dashboard',
    ],
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'Tailwind CSS'],
    color: '#00D4FF',
    lightColor: '#0284C7',
    image: '/project/projectimage1.png',
    live: 'https://docter-prescriptions.netlify.app/',
    github: 'https://github.com/BookDocter/frontend',
  },
  {
    category: 'Doctor Appointment Portal',
    title: 'Prescripto',
    desc: 'A modern medical consultation portal that connects patients with trusted healthcare specialists, offering seamless doctor discovery, slot booking, and profile management.',
    features: [
      'Browse trusted doctors by specialty',
      'Interactive appointment booking flow',
      'Responsive mobile & desktop UI',
      'Doctor profile & availability management',
      'Hassle-free consultation scheduling',
    ],
    stack: ['React', 'JavaScript', 'Tailwind CSS', 'REST API', 'Vite'],
    color: '#4F46E5',
    lightColor: '#4338CA',
    image: '/project/projectImage2.png',
    live: 'https://docter-prescriptions.netlify.app/',
    github: 'https://github.com/BookDocter/frontend',
  },
  {
    category: 'Food Delivery Platform',
    title: 'Tomato',
    desc: 'A vibrant online food ordering platform featuring interactive cuisine menus, dynamic food cart calculation, real-time checkout, and responsive restaurant dish exploration.',
    features: [
      'Interactive multi-cuisine menu with category filters',
      'Real-time cart calculation & state management',
      'User authentication & order placement flow',
      'Responsive restaurant interface optimized for mobile',
      'Visual dish showcase & culinary menu explorer',
    ],
    stack: ['React', 'Node.js', 'MongoDB', 'Express', 'Tailwind CSS'],
    color: '#FF6347',
    lightColor: '#E11D48',
    image: '/project/projectimage3.png',
    live: '#',
    github: 'https://github.com/ErAbhishekNamdev',
  },
  {
    category: 'Mental Wellness & Health',
    title: 'MindLeap',
    desc: 'A holistic mental wellness web application providing guided mindfulness exercises, stress management pathways, therapy consultation scheduling, and wellness progress tracking.',
    features: [
      'Mindful meditation & stress reduction guides',
      'Therapist consultation & service booking',
      'Interactive client testimonials & wellness tracking',
      'Calming aesthetic with accessibility-first design',
      'Responsive modern layout with interactive animations',
    ],
    stack: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    color: '#10B981',
    lightColor: '#059669',
    image: '/project/projectimage4.png',
    live: '#',
    github: 'https://github.com/ErAbhishekNamdev',
  },
  {
    category: 'EdTech & AI Learning Platform',
    title: 'Astra Academy',
    desc: 'An interactive tech learning platform combining project-based masterclasses with curated pattern-wise DSA sheets, coding arena practice, AI engineering hubs, and verified certifications.',
    features: [
      '50+ interactive courses & project-based masterclasses',
      'Curated pattern-wise DSA Sheet & coding Arena',
      'Course Domains & Interactive Learning Hubs',
      'Autonomous AI & Engineering tracks with certifications',
      'Responsive modern interface with live support widget',
    ],
    stack: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Node.js'],
    color: '#3B82F6',
    lightColor: '#2563EB',
    image: '/project/projectimage5.png',
    live: 'https://astra-learning-platform.netlify.app/',
    github: 'https://github.com/ErAbhishekNamdev',
  },
];

export default function Projects() {
  const swiperRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [zoomProject, setZoomProject] = useState(null);
  const [detailProject, setDetailProject] = useState(null);
  const { dark } = useTheme();

  useEffect(() => {
    if (!zoomProject && !detailProject) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setZoomProject(null);
        setDetailProject(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [zoomProject, detailProject]);

  const frameBg = dark ? 'bg-[#12192B] border-white/15' : 'bg-white border-slate-200/90';
  const subtext = dark ? 'text-slate-300' : 'text-slate-600';
  const mutedSubtext = dark ? 'text-slate-400' : 'text-slate-500';
  const heading = dark ? 'text-white' : 'text-slate-900';

  const handlePrev = () => {
    if (!swiperRef.current) return;
    const prevIdx = activeIndex === 0 ? projects.length - 1 : activeIndex - 1;
    swiperRef.current.slideTo(prevIdx);
  };

  const handleNext = () => {
    if (!swiperRef.current) return;
    const nextIdx = activeIndex === projects.length - 1 ? 0 : activeIndex + 1;
    swiperRef.current.slideTo(nextIdx);
  };

  return (
    <section id="projects" className={`relative overflow-hidden py-24 section-spotlight transition-colors duration-300 ${dark ? 'bg-[#0E131F]' : 'bg-[#F4F6FB]'}`}>
      {dark && (
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <div className="absolute -top-32 left-1/4 h-[420px] w-[420px] rounded-full" style={{ background: 'radial-gradient(circle, rgba(0,212,255,0.10) 0%, transparent 68%)' }} />
          <div className="absolute -bottom-32 right-1/4 h-[420px] w-[420px] rounded-full" style={{ background: 'radial-gradient(circle, rgba(124,58,237,0.12) 0%, transparent 68%)' }} />
        </div>
      )}

      <div className="relative z-10 max-w-container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0.92, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '180px 0px' }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] 2xl:text-5xl font-bold mt-3 font-inter tracking-tight leading-[1.15]">
            <span className={heading}>Selected </span>
            <span className="gradient-text-cyan-purple">Projects</span>
          </h2>
          <p className={`mt-3 max-w-2xl mx-auto text-sm sm:text-base 2xl:text-lg font-inter font-medium leading-relaxed ${mutedSubtext}`}>
            Production-ready web applications engineered with clean architecture, responsive interfaces, and high performance.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0.94, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '180px 0px' }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <Swiper
            spaceBetween={32}
            slidesPerView={1}
            onSwiper={(s) => { swiperRef.current = s; }}
            onSlideChange={(s) => setActiveIndex(s.activeIndex)}
          >
            {projects.map((p, i) => {
              const activeAccent = dark ? p.color : p.lightColor;
              const isLive = Boolean(p.live && p.live !== '#');
              const slideNum = String(i + 1).padStart(2, '0');
              const totalNum = String(projects.length).padStart(2, '0');
              const githubUrl = p.github && p.github !== '#' ? p.github : 'https://github.com/ErAbhishekNamdev';

              return (
                <SwiperSlide key={p.title}>
                  <div className="grid lg:grid-cols-[1.32fr_1fr] xl:grid-cols-[1.36fr_1fr] gap-7 lg:gap-10 2xl:gap-12 items-center">
                    {/* Left Column — Full-Width Crisp Browser Preview Window */}
                    <div
                      className={`relative w-full rounded-2xl overflow-hidden border group transition-colors duration-300 ${frameBg} ${dark ? 'hover:border-[#00D4FF]/45' : 'hover:border-sky-400/70'}`}
                    >
                      {/* Browser Chrome Header */}
                      <div
                        className={`flex items-center justify-between gap-2.5 px-3.5 sm:px-4 py-2.5 sm:py-3 border-b ${dark
                          ? 'border-white/10 bg-[#182238]'
                          : 'border-slate-200/80 bg-slate-50/95'
                          }`}
                      >
                        {/* Traffic lights */}
                        <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
                          <span className="w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-[#FF5F56] inline-block" />
                          <span className="w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-[#FFBD2E] inline-block" />
                          <span className="w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-[#27C93F] inline-block" />
                        </div>

                        {/* Address Bar with Live Pill */}
                        <div
                          className={`min-w-0 flex-1 max-w-[190px] sm:max-w-[360px] flex items-center justify-between gap-1.5 sm:gap-2 px-2 sm:px-3 py-0.5 sm:py-1 rounded-md sm:rounded-lg border text-[9.5px] sm:text-[11px] font-fira select-none ${dark
                            ? 'bg-[#0B1120] border-white/15 text-slate-200'
                            : 'bg-white border-slate-200 text-slate-600'
                            }`}
                        >
                          <span className="flex items-center gap-1 sm:gap-1.5 min-w-0">
                            <FaLock className="text-[8px] sm:text-[9px] text-emerald-400 shrink-0" />
                            <span className="truncate">
                              {isLive
                                ? p.live.replace('https://', '').replace(/\/$/, '')
                                : `${p.title.toLowerCase()}.dev`}
                            </span>
                          </span>
                          {isLive ? (
                            <span className={`inline-flex items-center gap-1 shrink-0 rounded px-1 sm:px-1.5 py-0.5 text-[8px] sm:text-[9px] font-bold tracking-wider uppercase ${dark
                              ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/30'
                              : 'bg-emerald-500/15 text-emerald-600'
                              }`}>
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                              Live
                            </span>
                          ) : (
                            <span className={`shrink-0 text-[8px] sm:text-[9px] font-bold tracking-wider uppercase opacity-70 ${mutedSubtext}`}>
                              UI
                            </span>
                          )}
                        </div>

                        {/* Header Actions: Fullscreen Preview + External Link */}
                        <div className="flex items-center gap-0.5 sm:gap-1.5 shrink-0">
                          <button
                            type="button"
                            onClick={() => setZoomProject(p)}
                            title="Expand Screenshot"
                            aria-label={`Expand ${p.title} preview`}
                            className={`p-1 sm:p-1.5 rounded-md transition-colors ${dark
                              ? 'text-slate-300 hover:text-white hover:bg-white/10'
                              : 'text-slate-500 hover:text-slate-900 hover:bg-slate-200/70'
                              }`}
                          >
                            <FaExpand className="text-[10px] sm:text-[11px]" />
                          </button>
                          <a
                            href={isLive ? p.live : githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            title={isLive ? 'Open Live Site' : 'Open GitHub Repository'}
                            aria-label={isLive ? `Open ${p.title} live site` : `Open ${p.title} repository`}
                            className={`p-1 sm:p-1.5 rounded-md transition-colors ${dark
                              ? 'text-slate-300 hover:text-[#00D4FF] hover:bg-white/10'
                              : 'text-slate-500 hover:text-[#0284C7] hover:bg-slate-200/70'
                              }`}
                          >
                            <FaExternalLinkAlt className="text-[10px] sm:text-[11px]" />
                          </a>
                        </div>
                      </div>

                      {/* Edge-to-Edge Screenshot Viewport */}
                      <a
                        href={isLive ? p.live : githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`block w-full relative overflow-hidden ${dark ? 'bg-[#090D18]' : 'bg-slate-100'}`}
                      >
                        <img
                          src={p.image}
                          alt={p.title}
                          className="w-full h-auto block select-none transition-transform duration-500 ease-out group-hover:scale-[1.015]"
                          decoding="async"
                        />

                        {/* Refined Hover Action Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/15 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-between p-4 pointer-events-none">
                          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-950/85 text-white text-xs font-semibold border border-white/15 backdrop-blur-md">
                            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: activeAccent }} />
                            {p.title}
                          </span>
                          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-950/90 text-cyan-300 text-xs font-bold border border-cyan-400/40 backdrop-blur-md transform translate-y-1 group-hover:translate-y-0 transition-transform duration-300">
                            <FaEye className="text-xs" />
                            {isLive ? 'Open Live Preview' : 'View Source Code'}
                          </span>
                        </div>
                      </a>
                    </div>

                    {/* Right Column — Open Editorial Project Details */}
                    <div className="w-full">
                      <div className="flex items-center justify-between gap-3 mb-3">
                        <span
                          className="inline-flex items-center gap-2 px-3 py-1 rounded-full border text-xs font-semibold"
                          style={{
                            backgroundColor: `${activeAccent}18`,
                            borderColor: `${activeAccent}45`,
                            color: activeAccent,
                          }}
                        >
                          <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: activeAccent }} />
                          <span>{p.category}</span>
                        </span>
                        <span className={`text-xs font-fira font-semibold ${mutedSubtext}`}>
                          {slideNum} / {totalNum}
                        </span>
                      </div>

                      <h3 className={`text-2xl sm:text-3xl font-bold font-inter tracking-tight mb-2 ${heading}`}>
                        {p.title}
                      </h3>
                      <div
                        className="w-14 h-[3px] rounded-full mb-3.5"
                        style={{ background: `linear-gradient(90deg, ${activeAccent}, #9B59FF, transparent)` }}
                      />

                      <p className={`text-[13.5px] sm:text-sm leading-relaxed mb-2.5 ${subtext}`}>{p.desc}</p>
                      <button
                        type="button"
                        onClick={() => setDetailProject(p)}
                        className={`inline-flex items-center gap-1.5 text-xs font-bold px-3.5 py-1.5 rounded-full border mb-4 transition-all cursor-pointer ${dark
                          ? 'bg-cyan-500/10 text-cyan-300 border-cyan-500/30 hover:bg-cyan-500/20'
                          : 'bg-sky-50 text-sky-700 border-sky-200 hover:bg-sky-100'
                          }`}
                      >
                        <span>Read More</span>
                        <span aria-hidden="true">→</span>
                      </button>

                      {/* Key Highlights (Open List) */}
                      <p className={`text-[11px] font-bold tracking-[2px] uppercase mb-2.5 ${mutedSubtext}`}>
                        Key Highlights
                      </p>
                      <ul className="space-y-2 mb-5">
                        {p.features.map((f) => (
                          <li key={f} className={`flex items-start gap-2.5 text-[13.5px] font-medium ${dark ? 'text-slate-100' : 'text-slate-800'}`}>
                            <FaCheckCircle className="mt-1 text-xs shrink-0" style={{ color: activeAccent }} />
                            <span className="leading-snug">{f}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Tech Stack Pills */}
                      <p className={`text-[11px] font-bold tracking-[2px] uppercase mb-2.5 ${mutedSubtext}`}>
                        Tech Stack
                      </p>
                      <div className="flex flex-wrap gap-1.5 mb-6">
                        {p.stack.map((s) => (
                          <span
                            key={s}
                            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-[11px] sm:text-xs font-fira font-medium transition-colors ${dark
                              ? 'bg-[#162038] border-white/15 text-slate-200 hover:border-white/30'
                              : 'bg-white border-slate-200 text-slate-800 hover:border-slate-300'
                              }`}
                          >
                            <span className="w-1.5 h-1.5 rounded-full opacity-85" style={{ backgroundColor: activeAccent }} />
                            {s}
                          </span>
                        ))}
                      </div>

                      {/* Action Buttons */}
                      <div className="flex flex-wrap items-center gap-3">
                        {isLive ? (
                          <a
                            href={p.live}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`group/btn relative overflow-hidden inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-semibold text-sm transition-all duration-300 hover:-translate-y-0.5 ${dark
                              ? 'bg-gradient-to-r from-[#00D4FF] via-[#38BDF8] to-[#818CF8] text-slate-950 font-bold'
                              : 'bg-gradient-to-r from-[#0284C7] to-[#7C3AED] text-white hover:opacity-95'
                              }`}
                          >
                            <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-[120%] group-hover/btn:translate-x-[120%] transition-transform duration-700 ease-out pointer-events-none" />
                            <FaEye className="relative z-10 text-xs" />
                            <span className="relative z-10">Live Demo</span>
                            <FaArrowRight className="relative z-10 text-[11px] transition-transform duration-300 group-hover/btn:translate-x-0.5" />
                          </a>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setZoomProject(p)}
                            className={`group/btn relative overflow-hidden inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-semibold text-sm transition-all duration-300 hover:-translate-y-0.5 ${dark
                              ? 'bg-gradient-to-r from-[#00D4FF] via-[#38BDF8] to-[#818CF8] text-slate-950 font-bold'
                              : 'bg-gradient-to-r from-[#0284C7] to-[#7C3AED] text-white hover:opacity-95'
                              }`}
                          >
                            <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-[120%] group-hover/btn:translate-x-[120%] transition-transform duration-700 ease-out pointer-events-none" />
                            <FaExpand className="relative z-10 text-xs" />
                            <span className="relative z-10">Full Preview</span>
                            <FaArrowRight className="relative z-10 text-[11px] transition-transform duration-300 group-hover/btn:translate-x-0.5" />
                          </button>
                        )}

                        <a
                          href={githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full border text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5 ${dark
                            ? 'border-white/15 bg-[#162038] text-slate-200 hover:border-white/40 hover:bg-white/10'
                            : 'border-slate-300 text-slate-800 bg-white hover:border-slate-400 hover:bg-slate-50'
                            }`}
                        >
                          <FaGithub /> Source Code
                        </a>
                      </div>
                    </div>
                  </div>
                </SwiperSlide>
              );
            })}
          </Swiper>

          {/* Centered Bottom Carousel Controls (Arrows at Bottom) */}
          <div className="mt-8 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous Project"
              className={`w-10 h-10 rounded-full border flex items-center justify-center transition-all hover:scale-105 active:scale-95 outline-none focus-visible:ring-2 ${dark
                ? 'bg-[#162038] border-white/15 text-slate-200 hover:border-[#00D4FF] hover:text-[#00D4FF] focus-visible:ring-[#00D4FF]/50'
                : 'bg-white border-slate-300 text-slate-700 hover:border-[#0284C7] hover:text-[#0284C7] focus-visible:ring-[#0284C7]/50'
                }`}
            >
              <FaChevronLeft size={12} />
            </button>

            <div className="flex items-center gap-2">
              {projects.map((proj, idx) => {
                const isActive = activeIndex === idx;
                const dotColor = dark ? proj.color : proj.lightColor;
                return (
                  <button
                    key={proj.title}
                    type="button"
                    onClick={() => swiperRef.current?.slideTo(idx)}
                    aria-label={`Go to ${proj.title}`}
                    className={`h-2 rounded-full transition-all duration-300 outline-none ${isActive ? 'w-8' : 'w-2 opacity-40 hover:opacity-75'}`}
                    style={{
                      backgroundColor: isActive ? dotColor : dark ? '#94A3B8' : '#64748B',
                    }}
                  />
                );
              })}
            </div>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next Project"
              className={`w-10 h-10 rounded-full border flex items-center justify-center transition-all hover:scale-105 active:scale-95 outline-none focus-visible:ring-2 ${dark
                ? 'bg-[#162038] border-white/15 text-slate-200 hover:border-[#00D4FF] hover:text-[#00D4FF] focus-visible:ring-[#00D4FF]/50'
                : 'bg-white border-slate-300 text-slate-700 hover:border-[#0284C7] hover:text-[#0284C7] focus-visible:ring-[#0284C7]/50'
                }`}
            >
              <FaChevronRight size={12} />
            </button>
          </div>
        </motion.div>
      </div>

      {/* Fullscreen Screenshot Lightbox Modal */}
      <AnimatePresence>
        {zoomProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setZoomProject(null)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/80 backdrop-blur-md p-4 sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              onClick={(e) => e.stopPropagation()}
              className={`relative w-full max-w-5xl rounded-2xl border overflow-hidden ${dark
                ? 'bg-[#0D1322] border-white/15'
                : 'bg-white border-slate-200'
                }`}
            >
              <div className={`flex items-center justify-between gap-3 px-4 py-3 border-b ${dark ? 'border-white/10 bg-[#090D18]' : 'border-slate-200 bg-slate-50'}`}>
                <div className="flex items-center gap-2.5 min-w-0">
                  <span
                    className="w-2.5 h-2.5 rounded-full shrink-0"
                    style={{ backgroundColor: dark ? zoomProject.color : zoomProject.lightColor }}
                  />
                  <span className={`font-inter font-bold text-sm sm:text-base truncate ${heading}`}>
                    {zoomProject.title}
                  </span>
                  <span className={`hidden sm:inline text-xs ${subtext}`}>— {zoomProject.category}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setZoomProject(null)}
                  aria-label="Close Preview"
                  className={`flex h-8 w-8 items-center justify-center rounded-full border transition-colors ${dark
                    ? 'border-white/15 text-slate-300 hover:text-white hover:bg-white/10'
                    : 'border-slate-200 text-slate-600 hover:text-slate-950 hover:bg-slate-200/70'
                    }`}
                >
                  <FaTimes size={13} />
                </button>
              </div>
              <div className="max-h-[82vh] overflow-auto">
                <img
                  src={zoomProject.image}
                  alt={zoomProject.title}
                  className="w-full h-auto block select-none"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Project Details Modal */}
      <AnimatePresence>
        {detailProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setDetailProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 backdrop-blur-md p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-detail-title"
              className={`w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-2xl border p-6 sm:p-7 shadow-2xl ${dark
                ? 'bg-[#111827] border-white/15 text-white'
                : 'bg-white border-slate-200 text-slate-900'
                }`}
            >
              <div className="flex items-start justify-between gap-4 mb-4">
                <div>
                  <span
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border mb-2.5 ${dark
                      ? 'bg-cyan-500/15 text-cyan-300 border-cyan-500/30'
                      : 'bg-sky-50 text-sky-700 border-sky-200'
                      }`}
                  >
                    {detailProject.category}
                  </span>
                  <h3 id="project-detail-title" className="text-2xl font-bold tracking-tight">
                    {detailProject.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setDetailProject(null)}
                  aria-label="Close project details"
                  className={`w-9 h-9 rounded-full border flex items-center justify-center text-sm font-bold cursor-pointer transition-colors ${dark
                    ? 'bg-white/5 border-white/15 text-slate-300 hover:bg-white/10'
                    : 'bg-slate-100 border-slate-200 text-slate-600 hover:bg-slate-200'
                    }`}
                >
                  ✕
                </button>
              </div>

              <p className={`text-sm leading-relaxed mb-6 ${subtext}`}>
                {detailProject.longDesc || detailProject.desc}
              </p>

              <div className="mb-6">
                <p className={`text-[11px] font-bold tracking-[2px] uppercase mb-3 ${mutedSubtext}`}>
                  Key Highlights
                </p>
                <ul className="space-y-2.5">
                  {(detailProject.features || []).map((f) => (
                    <li
                      key={f}
                      className={`flex items-start gap-2.5 text-sm font-medium ${dark ? 'text-slate-200' : 'text-slate-800'}`}
                    >
                      <FaCheckCircle className="mt-1 text-xs shrink-0 text-sky-500" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mb-6">
                <p className={`text-[11px] font-bold tracking-[2px] uppercase mb-3 ${mutedSubtext}`}>
                  Tech Stack
                </p>
                <div className="flex flex-wrap gap-2">
                  {(detailProject.stack || []).map((s) => (
                    <span
                      key={s}
                      className={`px-3 py-1 rounded-lg border text-xs font-medium ${dark
                        ? 'bg-[#162038] border-white/15 text-slate-200'
                        : 'bg-slate-50 border-slate-200 text-slate-800'
                        }`}
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              <div className={`flex flex-wrap items-center justify-end gap-3 pt-4 border-t ${dark ? 'border-white/10' : 'border-slate-200'}`}>
                {detailProject.github && (
                  <a
                    href={detailProject.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`px-4 py-2 rounded-full border text-xs font-bold transition-colors ${dark
                      ? 'border-white/15 text-slate-200 hover:bg-white/10'
                      : 'border-slate-200 text-slate-800 hover:bg-slate-100'
                      }`}
                  >
                    Source Code
                  </a>
                )}
                {detailProject.live && (
                  <a
                    href={detailProject.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 rounded-full bg-gradient-to-r from-sky-500 to-indigo-600 text-white text-xs font-bold hover:opacity-90 transition-opacity"
                  >
                    Live Demo →
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
