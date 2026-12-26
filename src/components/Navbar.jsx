import { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, LayoutGroup } from 'framer-motion';
import { FaSun, FaMoon, FaArrowRight } from 'react-icons/fa';
import { Home, Users, Briefcase, LayoutGrid, Box, Phone } from 'lucide-react';
import { useTheme } from '../ThemeContext';

import logoicons from '../assets/logo.jpeg';

const navLinks = ['About', 'Projects', 'Experience', 'Skills', 'Services'];

const BOTTOM_NAV_ITEMS = [
  { id: 'home', label: 'Home', href: '/#hero', targetId: 'hero', icon: Home },
  { id: 'about', label: 'About', href: '/#about', targetId: 'about', icon: Users },
  { id: 'projects', label: 'Projects', href: '/#projects', targetId: 'projects', icon: Briefcase },
  { id: 'skills', label: 'Skills', href: '/#skills', targetId: 'skills', icon: LayoutGrid },
  { id: 'services', label: 'Services', href: '/services', isRoute: true, icon: Box },
  { id: 'contact', label: 'Contact', href: '/#contact', targetId: 'contact', icon: Phone },
];

const TAGLINES = [
  'From Concept to Creation',
  'From Design to deployment',
  'Turn ideas into reality',
  'Frontend is my passion',
];

function useNavTyping(lines) {
  const [text, setText] = useState('');
  const [index, setIndex] = useState(0);
  const [stage, setStage] = useState('typing');

  useEffect(() => {
    let id;
    const current = lines[index];
    if (stage === 'typing') {
      if (text.length < current.length)
        id = setTimeout(() => setText(current.slice(0, text.length + 1)), 70);
      else id = setTimeout(() => setStage('pause'), 1800);
    } else if (stage === 'pause') {
      id = setTimeout(() => setStage('deleting'), 800);
    } else {
      if (text.length > 0)
        id = setTimeout(() => setText(current.slice(0, text.length - 1)), 35);
      else {
        setIndex((i) => (i + 1) % lines.length);
        setStage('typing');
      }
    }
    return () => clearTimeout(id);
  }, [text, index, stage, lines]);

  return text;
}

// Custom hook to dynamically crop empty transparent padding around PNG image
function useCroppedLogo(imageSrc) {
  const [croppedSrc, setCroppedSrc] = useState(imageSrc);

  useEffect(() => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = imageSrc;
    img.onload = () => {
      try {
        const canvas = document.createElement('canvas');
        canvas.width = img.width;
        canvas.height = img.height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0);

        const imgData = ctx.getImageData(0, 0, img.width, img.height);
        const data = imgData.data;

        let minX = img.width, minY = img.height, maxX = 0, maxY = 0;
        let found = false;

        for (let y = 0; y < img.height; y++) {
          for (let x = 0; x < img.width; x++) {
            const alpha = data[(y * img.width + x) * 4 + 3];
            if (alpha > 15) { // Non-transparent pixel threshold
              if (x < minX) minX = x;
              if (x > maxX) maxX = x;
              if (y < minY) minY = y;
              if (y > maxY) maxY = y;
              found = true;
            }
          }
        }

        if (found && maxX > minX && maxY > minY) {
          const cropW = maxX - minX + 1;
          const cropH = maxY - minY + 1;
          const cropCanvas = document.createElement('canvas');
          cropCanvas.width = cropW;
          cropCanvas.height = cropH;
          const cropCtx = cropCanvas.getContext('2d');
          cropCtx.drawImage(canvas, minX, minY, cropW, cropH, 0, 0, cropW, cropH);

          setCroppedSrc(cropCanvas.toDataURL('image/png'));
        }
      } catch (e) {
        setCroppedSrc(imageSrc);
      }
    };
  }, [imageSrc]);

  return croppedSrc;
}

function NavTagline() {
  const taglineText = useNavTyping(TAGLINES);
  const { dark } = useTheme();
  return (
    <span className="inline-flex items-center gap-[2px]">
      <span className={`font-semibold tracking-wide transition-colors ${dark ? 'text-slate-200/90' : 'text-slate-700'
        }`}>
        {taglineText}
      </span>
      <span className={`inline-block w-[1.5px] h-[0.85em] rounded-full animate-pulse ml-[1px] ${dark ? 'bg-sky-400' : 'bg-slate-700'
        }`} />
    </span>
  );
}

function WhatsAppIconButton({ className = '' }) {
  return (
    <a
      href="https://wa.me/917024073871"
      target="_blank"
      rel="noopener noreferrer"
      title="Chat on WhatsApp"
      aria-label="Chat on WhatsApp"
      className={`inline-flex items-center justify-center shrink-0 transition-transform duration-300 hover:scale-110 ${className}`}
    >
      <svg className="w-8 h-8 sm:w-9 sm:h-9 2xl:w-11 2xl:h-11 rounded-xl shadow-md hover:shadow-emerald-500/30" viewBox="0 0 48 48" fill="none">
        <rect width="48" height="48" rx="12" fill="#25D366" />
        <path fillRule="evenodd" clipRule="evenodd" d="M24 10C16.268 10 10 16.268 10 24C10 26.832 10.842 29.467 12.294 31.67L10.748 37.314L16.541 35.795C18.667 37.086 21.246 37.842 24 37.842C31.732 37.842 38 31.574 38 23.842C38 16.11 31.732 10 24 10ZM24 35.263C21.656 35.263 19.467 34.582 17.618 33.407L13.791 34.41L14.814 30.672C13.504 28.755 12.737 26.46 12.737 23.99C12.737 17.776 17.786 12.727 24 12.727C30.214 12.727 35.263 17.776 35.263 23.99C35.263 30.204 30.214 35.263 24 35.263ZM30.932 27.272C30.552 27.082 28.686 26.164 28.339 26.037C27.992 25.91 27.739 25.847 27.486 26.227C27.233 26.607 26.505 27.462 26.284 27.715C26.063 27.968 25.842 27.999 25.462 27.809C25.082 27.619 23.856 27.217 22.404 25.922C21.272 24.913 20.507 23.668 20.286 23.288C20.065 22.908 20.263 22.702 20.453 22.513C20.624 22.343 20.833 22.07 21.023 21.849C21.213 21.628 21.276 21.469 21.403 21.216C21.53 20.963 21.467 20.742 21.372 20.552C21.277 20.362 20.517 18.495 20.201 17.735C19.893 16.995 19.58 17.095 19.349 17.083C19.127 17.072 18.874 17.072 18.621 17.072C18.368 17.072 17.957 17.167 17.609 17.547C17.261 17.927 16.28 18.845 16.28 20.712C16.28 22.579 17.64 24.383 17.83 24.636C18.02 24.889 20.504 28.71 24.307 30.35C25.211 30.741 25.918 30.975 26.469 31.15C27.377 31.439 28.204 31.398 28.86 31.3C29.592 31.191 31.111 30.381 31.427 29.495C31.743 28.609 31.743 27.849 31.648 27.691C31.553 27.533 31.312 27.462 30.932 27.272Z" fill="white" />
      </svg>
    </a>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeTab, setActiveTab] = useState('home');
  const [showIntroPopup, setShowIntroPopup] = useState(false);
  const { dark, toggle, setIntroPopupOpen } = useTheme();
  const { pathname, hash } = useLocation();
  const navigate = useNavigate();
  const scrollLockUntilRef = useRef(0);

  const scrollToSectionById = (sectionId) => {
    if (!sectionId || sectionId === 'hero') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return true;
    }
    const el = document.getElementById(sectionId);
    if (!el) return false;
    const top = Math.max(0, el.getBoundingClientRect().top + window.scrollY - 68);
    window.scrollTo({ top, behavior: 'smooth' });
    return true;
  };

  // Get auto-cropped logo with 0 whitespace padding
  const autoCroppedLogo = useCroppedLogo(logoicons);

  useEffect(() => {
    let wasScrolled = window.scrollY > 40;
    setScrolled(wasScrolled);
    const onScroll = () => {
      const next = window.scrollY > 40;
      if (next !== wasScrolled) {
        wasScrolled = next;
        setScrolled(next);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Route & hash synchronization for smooth cross-route scrolling
  useEffect(() => {
    if (pathname === '/services') {
      setActiveTab('services');
      window.scrollTo({ top: 0, behavior: 'auto' });
      return undefined;
    }

    if (pathname === '/' && hash) {
      const targetId = hash.slice(1);
      let attempts = 0;
      let frameId = 0;
      const tryScroll = () => {
        if (scrollToSectionById(targetId) || attempts >= 12) return;
        attempts += 1;
        frameId = window.requestAnimationFrame(tryScroll);
      };
      frameId = window.requestAnimationFrame(tryScroll);
      return () => window.cancelAnimationFrame(frameId);
    }

    return undefined;
  }, [pathname, hash]);

  useEffect(() => {
    if (pathname === '/services') {
      setActiveTab('services');
      return undefined;
    }

    const trackedSections = [
      { id: 'contact', tab: 'contact' },
      { id: 'skills', tab: 'skills' },
      { id: 'projects', tab: 'projects' },
      { id: 'about', tab: 'about' },
      { id: 'hero', tab: 'home' },
    ];

    const computeActiveTab = () => {
      if (window.innerWidth >= 1024) return;
      if (performance.now() < scrollLockUntilRef.current) return;

      if (window.scrollY < 160) {
        setActiveTab((prev) => (prev === 'home' ? prev : 'home'));
        return;
      }

      const triggerY = window.innerHeight * 0.45;
      for (const section of trackedSections) {
        const el = document.getElementById(section.id);
        if (el && el.getBoundingClientRect().top <= triggerY) {
          setActiveTab((prev) => (prev === section.tab ? prev : section.tab));
          return;
        }
      }
      setActiveTab((prev) => (prev === 'home' ? prev : 'home'));
    };

    let rafId = 0;
    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        computeActiveTab();
      });
    };

    const releaseScrollLock = () => {
      scrollLockUntilRef.current = 0;
    };

    computeActiveTab();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('wheel', releaseScrollLock, { passive: true });
    window.addEventListener('touchstart', releaseScrollLock, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('wheel', releaseScrollLock);
      window.removeEventListener('touchstart', releaseScrollLock);
    };
  }, [pathname]);

  const handleHashNavigation = (e, sectionId, tabId) => {
    e.preventDefault();
    if (tabId) {
      setActiveTab(tabId);
      scrollLockUntilRef.current = performance.now() + 750;
    }

    if (pathname === '/') {
      scrollToSectionById(sectionId);
    } else {
      navigate(sectionId === 'hero' ? '/' : `/#${sectionId}`);
    }
  };

  // Show popup on every page load to track all visits
  useEffect(() => {
    setShowIntroPopup(true);
    setIntroPopupOpen(true);
  }, [setIntroPopupOpen]);

  // Silently log visitor data to Netlify Function (production only)
  const logVisitorEvent = async (action) => {
    // Skip on localhost — function only works on Netlify
    if (window.location.hostname === 'localhost') return;
    try {
      await fetch('/.netlify/functions/log-visit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action,
          page: window.location.pathname,
          time: new Date().toISOString(),
          referrer: document.referrer || 'direct',
        }),
      });
    } catch (_) { /* silently fail */ }
  };

  const closeIntroPopup = (action = 'closed') => {
    logVisitorEvent(action);
    setShowIntroPopup(false);
    setIntroPopupOpen(false);
    // new message part 
  };

  return (
    <>
      <motion.nav
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${scrolled
          ? dark
            ? 'bg-[#131A2B]/96 backdrop-blur-sm border-b border-[#00D4FF]/25 shadow-[0_8px_32px_rgba(0,0,0,0.6)]'
            : 'bg-white/95 backdrop-blur-sm border-b border-slate-200/80 shadow-[0_8px_30px_rgba(148,163,184,0.15)]'
          : dark
            ? 'bg-[#0F131F]/90 backdrop-blur-md border-b border-white/10 shadow-[0_4px_24px_rgba(0,0,0,0.45)]'
            : 'bg-transparent border-b border-transparent'
          }`}
      >
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 py-2 flex items-center justify-between min-h-[64px]">
          {/* Brand Logo Container with World-Class 3D Animation */}
          <a
            href="/#hero"
            onClick={(e) => handleHashNavigation(e, 'hero', 'home')}
            className="flex items-center gap-3 group py-1 min-w-0 shrink-0 perspective-[1000px]"
          >
            {/* 3D Floating & Rotating Logo Badge */}
            <motion.div
              whileHover={{ rotateY: 18, rotateX: -12, scale: 1.12, y: -2 }}
              whileTap={{ scale: 0.92 }}
              animate={{ y: [0, -4, 0] }}
              transition={{
                y: { duration: 3.5, repeat: Infinity, ease: "easeInOut" },
                rotateY: { type: "spring", stiffness: 300, damping: 15 },
                rotateX: { type: "spring", stiffness: 300, damping: 15 },
              }}
              className="relative w-10 h-10 md:w-11 md:h-11 2xl:w-13 2xl:h-13 flex items-center justify-center shrink-0 rounded-xl 2xl:rounded-2xl p-[2px] transform-gpu shadow-[0_4px_20px_rgba(37,99,235,0.4)] group-hover:shadow-[0_0_28px_rgba(234,88,12,0.5)] transition-shadow duration-300"
              style={{
                background: "linear-gradient(135deg, #1E3A8A 0%, #2563EB 54%, #EA580C 100%)",
              }}
            >
              {/* 3D Rotating Glowing Ring Effect */}
              <span className="absolute -inset-[3px] rounded-2xl bg-gradient-to-r from-[#1E3A8A] via-[#2563EB] to-[#EA580C] opacity-55 group-hover:opacity-95 blur-sm transition-opacity duration-300 animate-pulse" />

              {/* Inner Logo Image Wrapper */}
              <div className="relative z-10 w-full h-full rounded-[10px] 2xl:rounded-[12px] overflow-hidden bg-[#0A0D14] flex items-center justify-center">
                <img
                  src={autoCroppedLogo}
                  alt="Code Craft Journey Logo"
                  className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 ${dark ? 'brightness-110' : 'brightness-105'
                    }`}
                />
                {/* 3D Glass Light Beam Shimmer */}
                <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent translate-x-[-120%] group-hover:translate-x-[120%] transition-transform duration-700 ease-out pointer-events-none" />
              </div>
            </motion.div>

            {/* Logo Text Block */}
            <div className="flex flex-col gap-0.5 text-left shrink-0">
              <span className={`text-[16px] sm:text-[18px] 2xl:text-[22px] font-bold leading-tight whitespace-nowrap ${dark ? 'text-white' : 'text-slate-900'
                }`}>
                Code Craft Journey
              </span>
              <span className="text-[11px] sm:text-[11px] 2xl:text-[13px] font-semibold leading-tight whitespace-nowrap flex items-center gap-[2px]">
                <NavTagline />
              </span>
            </div>
          </a>

          {/* Desktop Nav Links (shown on lg and up to keep tablet uncluttered) */}
          <div className="hidden lg:flex items-center gap-6 xl:gap-8 2xl:gap-11">
            {navLinks.map((link) => {
              const isServices = link.toLowerCase() === 'services';
              return isServices ? (
                <Link
                  key={link}
                  to="/services"
                  className={`text-[15px] 2xl:text-[17px] font-inter font-medium tracking-[0.3px] transition-colors relative py-1 group ${dark
                    ? 'text-slate-300 hover:text-[#60A5FA]'
                    : 'text-slate-700 hover:text-[#2563EB]'
                    }`}
                >
                  {link}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 transition-all duration-300 group-hover:w-full bg-gradient-to-r from-[#1E3A8A] via-[#2563EB] to-[#EA580C]" />
                </Link>
              ) : (
                <a
                  key={link}
                  href={`/#${link.toLowerCase()}`}
                  onClick={(e) => handleHashNavigation(e, link.toLowerCase())}
                  className={`text-[15px] 2xl:text-[17px] font-inter font-medium tracking-[0.3px] transition-colors relative py-1 group ${dark
                    ? 'text-slate-300 hover:text-[#60A5FA]'
                    : 'text-slate-700 hover:text-[#2563EB]'
                    }`}
                >
                  {link}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 transition-all duration-300 group-hover:w-full bg-gradient-to-r from-[#1E3A8A] via-[#2563EB] to-[#EA580C]" />
                </a>
              );
            })}
          </div>

          {/* Action Controls (Desktop & Tablet) */}
          <div className="hidden md:flex items-center gap-3 2xl:gap-5">
            {/* Theme Toggle Button */}
            <button
              onClick={toggle}
              className={`p-2 2xl:p-2.5 rounded-full border transition-all duration-300 flex items-center justify-center ${dark
                ? 'bg-white/10 border-white/20 text-amber-400 hover:border-amber-400/60 hover:scale-110 shadow-[0_0_15px_rgba(251,191,36,0.3)]'
                : 'bg-slate-100 border-slate-300 text-indigo-600 hover:border-indigo-400 hover:scale-110 shadow-sm'
                }`}
              title={dark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              aria-label="Toggle Theme"
            >
              <motion.div
                key={dark ? 'dark' : 'light'}
                initial={{ rotate: -90, scale: 0 }}
                animate={{ rotate: 0, scale: 1 }}
                transition={{ duration: 0.3 }}
              >
                {dark ? <FaSun size={18} /> : <FaMoon size={16} />}
              </motion.div>
            </button>

            {/* Let's Talk CTA & WhatsApp */}
            <div className="flex items-center gap-2.5 sm:gap-3 2xl:gap-3.5">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-5 py-2 sm:px-6 sm:py-2.5 2xl:px-8 2xl:py-3.5 rounded-full text-xs sm:text-sm 2xl:text-[16px] font-semibold text-white bg-gradient-to-r from-[#1E3A8A] via-[#2563EB] to-[#EA580C] shadow-[0_8px_22px_-4px_rgba(30,58,138,0.45)] hover:shadow-[0_12px_28px_-4px_rgba(234,88,12,0.4)] hover:scale-105 transition-all duration-300"
              >
                Let's Talk <span className="text-base 2xl:text-lg">→</span>
              </a>

              <WhatsAppIconButton className="hidden md:inline-flex" />
            </div>
          </div>

          {/* Mobile theme & WhatsApp controls (under md) */}
          <div className="flex items-center gap-2.5 md:hidden">
            <button
              onClick={toggle}
              className={`p-2 rounded-full border transition-all duration-300 flex items-center justify-center ${dark
                ? 'bg-white/10 border-white/20 text-amber-400'
                : 'bg-white/90 border-slate-200 text-indigo-600 shadow-sm'
                }`}
              aria-label="Toggle Theme"
            >
              {dark ? <FaSun size={16} /> : <FaMoon size={15} />}
            </button>
            <WhatsAppIconButton />
          </div>
        </div>
      </motion.nav>

      {/* Fixed Bottom Navigation Dock (Mobile & Tablet) */}
      <nav
        aria-label="Mobile Navigation"
        className={`fixed inset-x-0 bottom-0 z-50 lg:hidden border-t backdrop-blur-xl transition-colors duration-300 ${dark
          ? 'bg-[#0D1322]/92 border-white/10 shadow-[0_-8px_28px_rgba(0,0,0,0.5)]'
          : 'bg-white/92 border-slate-200/90 shadow-[0_-6px_24px_rgba(15,23,42,0.08)]'
          }`}
      >
        <LayoutGroup id="mobile-bottom-nav">
          <div className="mx-auto grid max-w-lg grid-cols-6 items-center px-1 pt-2 pb-[max(8px,env(safe-area-inset-bottom))]">
            {BOTTOM_NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive =
                pathname === '/services' ? item.id === 'services' : activeTab === item.id;

              const innerContent = (
                <>
                  <span className="relative flex h-9 w-9 items-center justify-center rounded-[12px] transition-transform duration-150 group-active:scale-90">
                    {isActive && (
                      <motion.span
                        layoutId="mobileBottomActivePill"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-[12px] bg-gradient-to-br from-[#1E3A8A] via-[#2563EB] to-[#EA580C] shadow-[0_6px_16px_-2px_rgba(37,99,235,0.5)] ring-1 ring-white/25"
                      />
                    )}
                    <Icon
                      size={18}
                      strokeWidth={isActive ? 2.3 : 2}
                      aria-hidden="true"
                      className={`relative z-10 transition-colors duration-200 ${isActive
                        ? 'text-white'
                        : dark
                          ? 'text-slate-400 group-hover:text-slate-200'
                          : 'text-slate-600 group-hover:text-slate-900'
                        }`}
                    />
                  </span>
                  <span
                    className={`text-[11px] leading-none tracking-tight transition-colors duration-200 ${isActive
                      ? dark
                        ? 'font-semibold text-[#60A5FA]'
                        : 'font-semibold text-[#2563EB]'
                      : dark
                        ? 'font-medium text-slate-400'
                        : 'font-medium text-slate-600'
                      }`}
                  >
                    {item.label}
                  </span>
                </>
              );

              if (item.isRoute) {
                return (
                  <Link
                    key={item.id}
                    to={item.href}
                    onClick={() => {
                      setActiveTab(item.id);
                      if (pathname === '/services') {
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }
                    }}
                    className="group flex flex-col items-center justify-center gap-1 py-0.5 touch-manipulation select-none [-webkit-tap-highlight-color:transparent]"
                  >
                    {innerContent}
                  </Link>
                );
              }

              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => handleHashNavigation(e, item.targetId, item.id)}
                  className="group flex flex-col items-center justify-center gap-1 py-0.5 touch-manipulation select-none [-webkit-tap-highlight-color:transparent]"
                >
                  {innerContent}
                </a>
              );
            })}
          </div>
        </LayoutGroup>
      </nav>

      {showIntroPopup && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center backdrop-blur-[5px] bg-black/40 px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className={`relative w-full max-w-[350px] overflow-hidden rounded-[24px] border p-5 transition-all duration-300 ${dark
              ? 'border-white/10 bg-[#1E1E2E] text-white'
              : 'border-slate-200 bg-white text-slate-950'
              }`}
            style={{
              boxShadow: dark
                ? '0 20px 60px rgba(0,0,0,0.55)'
                : '0 20px 60px rgba(15,23,42,0.15)',
            }}
          >
            <button
              type="button"
              onClick={() => closeIntroPopup('dismissed_x')}
              aria-label="Close"
              className={`absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full text-base transition-colors ${dark
                ? 'text-slate-400 hover:text-white hover:bg-white/10'
                : 'text-slate-500 hover:text-slate-900 hover:bg-slate-100'
                }`}
            >
              ✕
            </button>

            <div className="flex flex-col items-center gap-3.5 text-center">
              <div className="relative perspective-[1000px]">
                <motion.div
                  whileHover={{ rotateY: 20, rotateX: -12, scale: 1.15, y: -2 }}
                  whileTap={{ scale: 0.92 }}
                  animate={{ y: [0, -5, 0] }}
                  transition={{
                    y: { duration: 3.5, repeat: Infinity, ease: "easeInOut" },
                    rotateY: { type: "spring", stiffness: 300, damping: 15 },
                    rotateX: { type: "spring", stiffness: 300, damping: 15 },
                  }}
                  className="relative w-14 h-14 flex items-center justify-center shrink-0 rounded-2xl p-[2.5px] transform-gpu shadow-[0_6px_24px_rgba(30,58,138,0.42)] hover:shadow-[0_0_32px_rgba(234,88,12,0.55)] transition-shadow duration-300"
                  style={{ background: "linear-gradient(135deg, #1E3A8A 0%, #2563EB 54%, #EA580C 100%)" }}
                >
                  <span className="absolute -inset-[3px] rounded-2xl bg-gradient-to-r from-[#1E3A8A] via-[#2563EB] to-[#EA580C] opacity-55 blur-md animate-pulse" />
                  <div className="relative z-10 w-full h-full rounded-xl overflow-hidden bg-[#0A0D14] flex items-center justify-center">
                    <img
                      src={autoCroppedLogo}
                      alt="Code Craft Journey Logo"
                      className={`w-full h-full object-cover transition-transform duration-500 hover:scale-110 ${dark ? 'brightness-110' : 'brightness-105'}`}
                    />
                    <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/35 to-transparent translate-x-[-120%] hover:translate-x-[120%] transition-transform duration-700 ease-out pointer-events-none" />
                  </div>
                </motion.div>
              </div>

              <div className="space-y-1.5">
                <motion.h2
                  initial={{ opacity: 0, y: 10, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                  className={`text-[19px] font-semibold tracking-tight ${dark ? 'text-white' : 'text-slate-950'}`}
                >
                  Open to Software Engineer Roles
                </motion.h2>
                <motion.p
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: 0.25 }}
                  className={`mx-auto max-w-[92%] text-xs leading-5 ${dark ? 'text-slate-400' : 'text-slate-600'}`}
                >
                  Frontend &amp; Full-Stack Developer building responsive React &amp; Next.js products. Let&apos;s connect for hiring or interview opportunities.
                </motion.p>
              </div>
            </div>

            <div className="mt-5">
              <a
                href="#contact"
                onClick={() => closeIntroPopup('book_appointment')}
                className="group relative inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-[#1E3A8A] via-[#2563EB] to-[#EA580C] px-5 py-2.5 text-xs font-semibold text-white shadow-[0_12px_28px_rgba(30,58,138,0.34)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_32px_rgba(234,88,12,0.4)] active:scale-[0.98]"
              >
                {/* Left-to-right scrolling color wipe + continuous brand gradient animation */}
                <span
                  aria-hidden="true"
                  className="book-btn-color-layer absolute inset-0 -translate-x-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0 group-focus-visible:translate-x-0"
                />

                {/* Delayed left-to-right glossy light sweep */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-0 w-1/2 -translate-x-[160%] skew-x-[-20deg] bg-gradient-to-r from-transparent via-white/35 to-transparent transition-transform duration-700 delay-150 ease-out group-hover:translate-x-[280%] group-focus-visible:translate-x-[280%]"
                />

                <span className="relative z-10 grid w-full place-items-center overflow-hidden">
                  {/* Default Label (slides right & fades out on hover) */}
                  <span className="col-start-1 row-start-1 inline-flex items-center gap-2 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-10 group-hover:opacity-0 group-focus-visible:translate-x-10 group-focus-visible:opacity-0">
                    <span>Hire Me / Let&apos;s Connect</span>
                    <FaArrowRight className="text-[11px]" />
                  </span>

                  {/* Hover Label (scrolls in from left-to-right with color sweep) */}
                  <span
                    aria-hidden="true"
                    className="col-start-1 row-start-1 inline-flex items-center gap-2 -translate-x-10 opacity-0 transition-all duration-500 delay-75 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100"
                  >
                    <span>Get in Touch</span>
                    <FaArrowRight className="text-[11px] transition-transform duration-300 delay-150 group-hover:translate-x-1 group-focus-visible:translate-x-1" />
                  </span>
                </span>
              </a>
            </div>
          </motion.div>
        </div>
      )}
    </>
  );
}
