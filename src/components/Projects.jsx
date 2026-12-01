import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';
import { FaEye, FaGithub, FaChevronLeft, FaChevronRight, FaCheckCircle, FaLock, FaExternalLinkAlt, FaArrowRight } from 'react-icons/fa';
import { useTheme } from '../ThemeContext';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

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
  const { dark } = useTheme();

  const shellBg = dark ? 'bg-[#111727]/95 border-white/10' : 'bg-white border-slate-200/90';
  const frameBg = dark ? 'bg-[#090D18] border-white/12' : 'bg-slate-50 border-slate-200';
  const subtext = dark ? 'text-slate-400' : 'text-slate-600';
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
    <section id="projects" className={`py-24 px-4 section-spotlight transition-colors duration-300 ${dark ? 'bg-[#0E131F]' : 'bg-[#F4F6FB]'}`}>
      <div className="max-w-[1260px] 2xl:max-w-[1440px] mx-auto px-2 sm:px-4 md:px-6 2xl:px-12">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="text-center mb-10">
          <span className={`text-xs tracking-[3px] uppercase font-semibold ${dark ? 'text-[#00D4FF]' : 'text-[#0284C7]'}`}>Portfolio</span>
          <h2 className="text-4xl md:text-5xl 2xl:text-6xl font-bold mt-2 font-syne">
            <span className={heading}>Featured </span>
            <span className="gradient-text-cyan-purple">Projects</span>
          </h2>
          <p className={`mt-3 max-w-xl 2xl:max-w-2xl mx-auto text-sm 2xl:text-base ${subtext}`}>Explore recent engineering projects highlighting full-stack development, modern UI design, and interactive features.</p>
        </motion.div>

        {/* Project Switcher Tabs + Prev/Next Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <div className="flex flex-wrap items-center gap-2">
            {projects.map((proj, idx) => {
              const isActive = activeIndex === idx;
              const tabAccent = dark ? proj.color : proj.lightColor;
              return (
                <button
                  key={proj.title}
                  type="button"
                  onClick={() => swiperRef.current?.slideTo(idx)}
                  className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-full border text-xs font-semibold transition-all duration-300 ${isActive
                    ? dark
                      ? 'bg-[#172036] text-white border-white/25'
                      : 'bg-white text-slate-900 border-slate-300'
                    : dark
                      ? 'bg-[#111727]/60 text-slate-400 border-white/8 hover:text-slate-200 hover:border-white/20'
                      : 'bg-white/60 text-slate-600 border-slate-200/80 hover:text-slate-900 hover:bg-white'
                    }`}
                  style={isActive ? { borderColor: `${tabAccent}80` } : undefined}
                >
                  <span
                    className={`w-2 h-2 rounded-full transition-transform duration-300 ${isActive ? 'scale-110' : 'opacity-60'}`}
                    style={{ backgroundColor: tabAccent }}
                  />
                  <span className="font-fira text-[11px] opacity-70">{String(idx + 1).padStart(2, '0')}</span>
                  <span>{proj.title}</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2 ml-auto">
            <button
              type="button"
              onClick={handlePrev}
              className={`w-9 h-9 rounded-full border flex items-center justify-center transition-all hover:scale-105 active:scale-95 ${dark
                ? 'bg-[#111727] border-white/15 text-slate-200 hover:border-[#00D4FF] hover:text-[#00D4FF]'
                : 'bg-white border-slate-300 text-slate-700 hover:border-[#0284C7] hover:text-[#0284C7]'
                }`}
              aria-label="Previous Project"
            >
              <FaChevronLeft size={12} />
            </button>
            <button
              type="button"
              onClick={handleNext}
              className={`w-9 h-9 rounded-full border flex items-center justify-center transition-all hover:scale-105 active:scale-95 ${dark
                ? 'bg-[#111727] border-white/15 text-slate-200 hover:border-[#00D4FF] hover:text-[#00D4FF]'
                : 'bg-white border-slate-300 text-slate-700 hover:border-[#0284C7] hover:text-[#0284C7]'
                }`}
              aria-label="Next Project"
            >
              <FaChevronRight size={12} />
            </button>
          </div>
        </div>

        <Swiper
          modules={[Navigation, Pagination]}
          spaceBetween={28}
          slidesPerView={1}
          pagination={{ clickable: true, dynamicBullets: true }}
          onSwiper={(s) => { swiperRef.current = s; }}
          onSlideChange={(s) => setActiveIndex(s.activeIndex)}
          className="pb-11"
        >
          {projects.map((p, i) => {
            const activeAccent = dark ? p.color : p.lightColor;
            const isLive = Boolean(p.live && p.live !== '#');
            const slideNum = String(i + 1).padStart(2, '0');
            const totalNum = String(projects.length).padStart(2, '0');

            return (
              <SwiperSlide key={i}>
                {/* Unified Showcase Container - Clean Border, Zero External Shadow */}
                <div className={`relative rounded-[24px] border p-4 sm:p-6 lg:p-7 overflow-hidden transition-colors duration-300 ${shellBg}`}>
                  {/* Subtle Top Accent Hairline */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute top-0 left-0 right-0 h-[2px] opacity-75"
                    style={{ background: `linear-gradient(90deg, transparent, ${activeAccent}, transparent)` }}
                  />

                  {/* Subtle Contained Interior Glow (never overflows outside card) */}
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute -top-24 -left-24 w-72 h-72 rounded-full blur-3xl ${dark ? 'opacity-15' : 'opacity-10'}`}
                    style={{ backgroundColor: activeAccent }}
                  />

                  <div className="relative z-10 grid lg:grid-cols-[1.28fr_1fr] xl:grid-cols-[1.32fr_1fr] gap-6 lg:gap-8 2xl:gap-10 items-center">
                    {/* Project Preview Browser Window */}
                    <div
                      className={`relative w-full rounded-2xl overflow-hidden border group transition-colors duration-300 ${frameBg} ${dark ? 'hover:border-cyan-400/45' : 'hover:border-sky-400/70'}`}
                    >
                      {/* Browser Title Bar */}
                      <div
                        className={`flex items-center justify-between gap-3 px-4 py-2.5 sm:py-3 border-b ${dark ? 'border-white/10 bg-[#0D1221]' : 'border-slate-200/80 bg-white'
                          }`}
                      >
                        {/* Traffic light dots */}
                        <div className="flex items-center gap-1.5 shrink-0">
                          <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-[#FF5F56] inline-block" />
                          <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-[#FFBD2E] inline-block" />
                          <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-[#27C93F] inline-block" />
                        </div>

                        {/* Centered Address Bar */}
                        <div
                          className={`flex-1 max-w-[260px] sm:max-w-[340px] flex items-center justify-center gap-1.5 px-3 py-1 rounded-md border text-[11px] font-fira select-none ${dark
                            ? 'bg-black/35 border-white/10 text-slate-300'
                            : 'bg-slate-50 border-slate-200 text-slate-600'
                            }`}
                        >
                          <FaLock className="text-[9px] text-emerald-500 shrink-0" />
                          <span className="truncate">
                            {isLive
                              ? p.live.replace('https://', '').replace(/\/$/, '')
                              : `${p.title.toLowerCase()}.dev`}
                          </span>
                        </div>

                        {/* External link icon indicator */}
                        <div className={`shrink-0 ${dark ? 'text-slate-400' : 'text-slate-500'}`}>
                          <FaExternalLinkAlt className="text-[11px] opacity-70 group-hover:opacity-100 transition-opacity" />
                        </div>
                      </div>

                      {/* Project Image Viewport */}
                      <a
                        href={isLive ? p.live : p.github}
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

                        {/* Subtle Hover Action Overlay */}
                        <div className="absolute inset-0 bg-slate-950/35 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center pointer-events-none">
                          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-950/90 text-cyan-300 text-xs font-bold border border-cyan-400/40 backdrop-blur-md transform scale-95 group-hover:scale-100 transition-transform">
                            <FaEye className="text-sm" />
                            {isLive ? 'Open Live Preview' : 'View Source Code'}
                          </span>
                        </div>
                      </a>
                    </div>

                    {/* Project Details */}
                    <div className="w-full">
                      <div className="flex items-center justify-between gap-3 mb-3">
                        <span
                          className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border text-xs font-semibold ${dark
                            ? 'bg-white/[0.04] border-white/10 text-slate-200'
                            : 'bg-slate-50 border-slate-200 text-slate-700'
                            }`}
                        >
                          <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: activeAccent }} />
                          <span>{p.category}</span>
                        </span>
                        <span className={`text-xs font-fira font-semibold ${subtext}`}>
                          {slideNum} / {totalNum}
                        </span>
                      </div>

                      <h3 className={`text-2xl sm:text-3xl font-bold font-syne mb-2 ${heading}`}>{p.title}</h3>
                      <div
                        className="w-12 h-[3px] rounded-full mb-3.5"
                        style={{ background: `linear-gradient(90deg, ${activeAccent}, transparent)` }}
                      />

                      <p className={`text-sm leading-relaxed mb-4 ${subtext}`}>{p.desc}</p>

                      {/* Key Features */}
                      <p className={`text-[11px] font-bold tracking-[2px] uppercase mb-2 ${subtext}`}>Key Features</p>
                      <ul className="space-y-1.5 mb-4">
                        {p.features.map((f) => (
                          <li key={f} className={`flex items-start gap-2.5 text-[13px] sm:text-sm font-medium ${heading}`}>
                            <FaCheckCircle className="mt-1 text-xs shrink-0" style={{ color: activeAccent }} />
                            <span className="leading-snug">{f}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Tech Stack Pills */}
                      <p className={`text-[11px] font-bold tracking-[2px] uppercase mb-2 ${subtext}`}>Tech Stack</p>
                      <div className="flex flex-wrap gap-1.5 mb-5">
                        {p.stack.map((s) => (
                          <span
                            key={s}
                            className={`px-3 py-1 rounded-lg border text-xs font-fira font-medium transition-colors ${dark
                              ? 'bg-[#0B0F1D] border-white/10 text-slate-200 hover:border-white/25'
                              : 'bg-slate-50 border-slate-200 text-slate-800 hover:border-slate-300'
                              }`}
                          >
                            {s}
                          </span>
                        ))}
                      </div>

                      {/* External Action Links */}
                      <div className="flex flex-wrap items-center gap-3">
                        {isLive ? (
                          <a
                            href={p.live}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`group/btn relative overflow-hidden inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-semibold text-sm transition-all duration-300 hover:-translate-y-0.5 ${dark
                              ? 'bg-gradient-to-r from-[#00D4FF] to-[#00B8E0] text-slate-950 font-bold'
                              : 'bg-gradient-to-r from-[#0284C7] to-[#7C3AED] text-white hover:opacity-95'
                              }`}
                          >
                            <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/35 to-transparent -translate-x-[120%] group-hover/btn:translate-x-[120%] transition-transform duration-700 ease-out pointer-events-none" />
                            <FaEye className="relative z-10 text-xs" />
                            <span className="relative z-10">Live Demo</span>
                            <FaArrowRight className="relative z-10 text-[11px] transition-transform duration-300 group-hover/btn:translate-x-0.5" />
                          </a>
                        ) : null}
                        <a
                          href={p.github && p.github !== '#' ? p.github : 'https://github.com/ErAbhishekNamdev'}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full border text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5 ${dark
                            ? 'border-white/15 bg-[#0B0F1D] text-slate-200 hover:border-white/40 hover:bg-white/10'
                            : 'border-slate-300 text-slate-800 bg-slate-50 hover:border-slate-400 hover:bg-slate-100'
                            }`}
                        >
                          <FaGithub /> Source Code
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            );
          })}
        </Swiper>
      </div>
    </section>
  );
}
