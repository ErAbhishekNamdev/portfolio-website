import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUp,
  Award,
  Bot,
  Briefcase,
  ChevronLeft,
  ChevronRight,
  Clock,
  Cloud,
  Code2,
  Compass,
  Cpu,
  FolderGit2,
  Gauge,
  Globe,
  GraduationCap,
  HeartPulse,
  Home,
  Layers,
  Mail,
  MapPin,
  Monitor,
  Package,
  Palette,
  Rocket,
  Server,
  ShieldCheck,
  ShoppingCart,
  Sparkles,
  Users,
  Zap,
} from 'lucide-react';
import logoImg from '../assets/logo.jpeg';
import { useAutoSnapCarousel } from '../hooks/useAutoSnapCarousel';
import { FooterBackground } from './FooterBackground';
import './Footer.css';

const EXPERTISE_ITEMS = [
  { name: 'React 18 & Next.js', href: '/#skills', icon: Monitor },
  { name: 'TypeScript & JavaScript', href: '/#skills', icon: Code2 },
  { name: 'WebSockets & Live UI', href: '/#experience', icon: Zap },
  { name: 'Design Systems & Tailwind', href: '/#skills', icon: Palette },
  { name: 'Redux & State Architecture', href: '/#experience', icon: Layers },
  { name: 'Node.js & REST APIs', href: '/#about', icon: Server },
  { name: 'System Design & DSA', href: '/#about', icon: Cpu },
  { name: 'Performance & Web Vitals', href: '/services', icon: Gauge },
  { name: 'AWS, Docker & CI/CD', href: '/#about', icon: Cloud },
];

const WORK_ITEMS = [
  { name: 'BroadChat AI Control Plane', href: '/#experience', icon: Layers },
  { name: 'Embeddable Chat SDK', href: '/#experience', icon: Bot },
  { name: 'AI Agent4 Recruiting ATS', href: '/#experience', icon: Briefcase },
  { name: 'MediBook & Prescripto', href: '/#projects', icon: HeartPulse },
  { name: 'Astra Academy EdTech', href: '/#projects', icon: GraduationCap },
  { name: 'Tomato Food Ordering', href: '/#projects', icon: ShoppingCart },
  { name: 'Patilkaki D2C Storefront', href: '/#experience', icon: Package },
];

const EXPLORE_ITEMS = [
  { name: 'Home', href: '/#hero', icon: Home },
  { name: 'About & Metrics', href: '/#about', icon: Users },
  { name: 'Work Experience', href: '/#experience', icon: Briefcase },
  { name: 'Featured Projects', href: '/#projects', icon: FolderGit2 },
  { name: 'Skills & Stack', href: '/#skills', icon: Zap },
  { name: 'Certifications', href: '/#certificates', icon: Award },
  { name: 'Contact & Hiring', href: '/#contact', icon: Mail },
];

const FOOTER_SLIDE_LABELS = ['Core Expertise', 'Shipped Work', 'Portfolio'];

function SocialIcon({ name }) {
  if (name === 'github') {
    return (
      <svg viewBox="0 0 24 24" className="h-[19px] w-[19px] fill-current" aria-hidden="true">
        <path d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49 0-.24-.01-.88-.01-1.72-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.37-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.27 2.75 1.05A9.3 9.3 0 0 1 12 6.84c.85 0 1.71.12 2.51.35 1.91-1.32 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.8-4.57 5.05.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .27.18.6.69.49A10.22 10.22 0 0 0 22 12.23C22 6.58 17.52 2 12 2Z" />
      </svg>
    );
  }
  if (name === 'linkedin') {
    return (
      <svg viewBox="0 0 24 24" className="h-[19px] w-[19px] fill-current" aria-hidden="true">
        <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5a1.96 1.96 0 1 0 0 3.92 1.96 1.96 0 0 0 0-3.92ZM20.44 13.02c0-3.27-1.74-4.79-4.07-4.79-1.88 0-2.72 1.03-3.19 1.76V8.5H9.81c.04.95 0 11 0 11h3.37v-6.14c0-.33.02-.66.12-.9.26-.66.86-1.34 1.86-1.34 1.31 0 1.84 1 1.84 2.46v5.92h3.44v-6.48Z" />
      </svg>
    );
  }
  if (name === 'twitter') {
    return (
      <svg viewBox="0 0 24 24" className="h-[19px] w-[19px] fill-current" aria-hidden="true">
        <path d="M18.24 2.25h3.31l-7.23 8.26L22.83 21.75h-6.66l-5.21-6.82-5.97 6.82H1.68l7.73-8.84L1.25 2.25h6.83l4.71 6.23 5.45-6.23Zm-1.16 17.52h1.83L7.08 4.13H5.12l11.96 15.64Z" />
      </svg>
    );
  }
  if (name === 'naukri') {
    return (
      <svg viewBox="0 0 24 24" className="h-[19px] w-[19px] fill-current" aria-hidden="true">
        <circle cx="9.6" cy="4.4" r="2.1" />
        <path d="M15.4 4.8 L9.3 8.6 C8.2 9.3 7.8 10.2 7.8 11.4 L7.8 14.5 C7.8 13.1 8.4 12.2 9.6 11.6 L15.4 9.6 Z" />
        <path
          d="M9.6 11.6 C8.4 12.2 7.8 13.1 7.8 14.5 C7.8 15.2 8.2 15.9 9.0 16.5 L15.4 21.6 L15.4 17.0 L9.8 11.8 Z"
          fillOpacity="0.6"
        />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" className="h-[19px] w-[19px] fill-current" aria-hidden="true">
      <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.15 1.59 5.95L0 24l6.33-1.66a11.84 11.84 0 0 0 5.73 1.46h.01c6.56 0 11.9-5.34 11.9-11.9 0-3.18-1.24-6.17-3.45-8.42ZM12.07 21.8h-.01a9.86 9.86 0 0 1-5.03-1.38l-.36-.21-3.76.99 1-3.66-.24-.38a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 0 1 2.9 6.99c0 5.46-4.44 9.9-9.88 9.9Zm5.43-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.08-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.72.23 1.37.2 1.88.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z" />
    </svg>
  );
}

function FooterNavLink({ item, onHashClick }) {
  const ItemIcon = item.icon;
  const content = (
    <>
      <span className="footer-link-icon" aria-hidden="true">
        <ItemIcon size={14} strokeWidth={2.1} />
      </span>
      <span>{item.name}</span>
    </>
  );

  if (item.href === '/services') {
    return <Link to={item.href}>{content}</Link>;
  }

  return (
    <a href={item.href} onClick={(e) => onHashClick(e, item.href)}>
      {content}
    </a>
  );
}

function FooterColumn({ title, icon, items, accent, onHashClick }) {
  const Icon = icon;
  return (
    <div className={`footer-column ${accent}`}>
      <div className="footer-column-heading">
        <span className="footer-heading-icon" aria-hidden="true">
          <Icon size={18} strokeWidth={2.2} />
        </span>
        <h3>{title}</h3>
      </div>

      <span className="footer-heading-line" aria-hidden="true" />

      <ul>
        {items.map((item) => (
          <li key={item.name}>
            <FooterNavLink item={item} onHashClick={onHashClick} />
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const footerCarousel = useAutoSnapCarousel(FOOTER_SLIDE_LABELS.length, {
    intervalMs: 3000,
    pauseAfterInteractionMs: 4500,
  });

  const handleHashClick = (e, href) => {
    if (!href || !href.startsWith('/#')) return;
    e.preventDefault();
    const targetId = href.slice(2);
    if (pathname === '/') {
      if (targetId === 'hero') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      const el = document.getElementById(targetId);
      if (el) {
        const top = Math.max(0, el.getBoundingClientRect().top + window.scrollY - 68);
        window.scrollTo({ top, behavior: 'smooth' });
      }
    } else {
      navigate(targetId === 'hero' ? '/' : href);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <footer className="main-footer" id="footer">
      {/* 60fps rolling ocean sea-wave backdrop */}
      <FooterBackground />

      <div className="footer-container">
        {/* Main footer (4 balanced columns spanning full width) */}
        <div className="footer-main">
          {/* Brand & Recruiter Intro section */}
          <div className="footer-brand">
            <a
              href="/#hero"
              onClick={(e) => handleHashClick(e, '/#hero')}
              className="footer-logo"
            >
              <div className="footer-logo-mark">
                <img
                  src={logoImg}
                  alt="Abhishek Namdev Logo"
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="footer-logo-text">
                <h2>
                  Abhishek{' '}
                  <span>Namdev</span>
                </h2>
                <p>Specialist Full Stack Developer</p>
              </div>
            </a>

            <div className="brand-gradient-line" aria-hidden="true" />

            <p className="footer-description">
              Specialist Full Stack Developer engineering production React, Next.js, TypeScript, and
              Node.js applications — from scalable SaaS platforms and real-time WebSocket systems to
              embeddable SDKs and modern design systems.
            </p>

            <div className="footer-contact">
              <a href="mailto:abhisheknamdev9171@gmail.com">
                <span className="contact-icon contact-icon-blue">
                  <Mail size={15} strokeWidth={2.1} aria-hidden="true" />
                </span>
                abhisheknamdev9171@gmail.com
              </a>

              <div className="contact-location">
                <span className="contact-icon contact-icon-green">
                  <Briefcase size={15} strokeWidth={2.1} aria-hidden="true" />
                </span>
                Open to Full-Time SDE Roles
              </div>

              <div className="contact-location">
                <span className="contact-icon contact-icon-orange">
                  <MapPin size={15} strokeWidth={2.1} aria-hidden="true" />
                </span>
                Bhopal, India · Open to Remote &amp; Relocation
              </div>
            </div>

            {/* CTA and recruiter/developer profile links */}
            <div className="footer-social-area">
              <a
                href="/#contact"
                onClick={(e) => handleHashClick(e, '/#contact')}
                className="footer-cta"
              >
                Hire Me
                <ArrowRight size={17} strokeWidth={2.2} aria-hidden="true" />
              </a>

              <div className="footer-socials">
                <a
                  href="https://www.linkedin.com/in/abhishek-namdev-software-engineer/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="social-linkedin"
                >
                  <SocialIcon name="linkedin" />
                </a>

                <a
                  href="https://github.com/ErAbhishekNamdev"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="social-github"
                >
                  <SocialIcon name="github" />
                </a>

                <a
                  href="https://www.naukri.com/mnjuser/profile"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Naukri Profile"
                  className="social-naukri"
                >
                  <SocialIcon name="naukri" />
                </a>

                <a
                  href="https://x.com/Abhishekna78501"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="X"
                  className="social-x"
                >
                  <SocialIcon name="twitter" />
                </a>

                <a
                  href="https://wa.me/917024073871"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="WhatsApp"
                  className="social-whatsapp"
                >
                  <SocialIcon name="whatsapp" />
                </a>
              </div>
            </div>
          </div>

          {/* 3-Column Carousel on Mobile / 3 Grid Columns on Desktop */}
          <div
            ref={footerCarousel.railRef}
            onScroll={footerCarousel.handleScroll}
            {...footerCarousel.pauseHandlers}
            className="footer-columns-carousel"
          >
            {/* Core Engineering Skills */}
            <FooterColumn
              title="Core Expertise"
              icon={Code2}
              items={EXPERTISE_ITEMS}
              accent="blue"
              onHashClick={handleHashClick}
            />

            {/* Production Work */}
            <FooterColumn
              title="Shipped Work"
              icon={Rocket}
              items={WORK_ITEMS}
              accent="purple"
              onHashClick={handleHashClick}
            />

            {/* Portfolio Sections */}
            <FooterColumn
              title="Portfolio"
              icon={Compass}
              items={EXPLORE_ITEMS}
              accent="orange"
              onHashClick={handleHashClick}
            />
          </div>

          <div
            className="footer-carousel-controls"
            aria-label="Footer sections navigation"
            {...footerCarousel.pauseHandlers}
          >
            <button
              type="button"
              onClick={() =>
                footerCarousel.scrollToIndex(footerCarousel.activeIndex - 1, {
                  userTriggered: true,
                  wrap: true,
                })
              }
              aria-label="Previous footer section"
              className="footer-carousel-arrow"
            >
              <ChevronLeft size={15} strokeWidth={2.2} aria-hidden="true" />
            </button>

            <div
              className="footer-carousel-dots"
              role="tablist"
              aria-label="Footer section slides"
            >
              {FOOTER_SLIDE_LABELS.map((label, idx) => (
                <button
                  key={label}
                  type="button"
                  role="tab"
                  aria-selected={footerCarousel.activeIndex === idx}
                  aria-label={`Show ${label}`}
                  onClick={() =>
                    footerCarousel.scrollToIndex(idx, { userTriggered: true })
                  }
                  className={`footer-carousel-dot ${footerCarousel.activeIndex === idx ? 'is-active' : ''}`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() =>
                footerCarousel.scrollToIndex(footerCarousel.activeIndex + 1, {
                  userTriggered: true,
                  wrap: true,
                })
              }
              aria-label="Next footer section"
              className="footer-carousel-arrow"
            >
              <ChevronRight size={15} strokeWidth={2.2} aria-hidden="true" />
            </button>
          </div>

          {/* Engineering Motto */}
          <div className="footer-motto" aria-label="Code Smarter, Scale Faster!">
            <span className="footer-motto-stars" aria-hidden="true">
              <Sparkles className="footer-motto-sparkle" size={26} strokeWidth={2.2} />
              <span className="footer-motto-dot" />
            </span>
            <p className="footer-motto-line-one">Code Smarter,</p>
            <p className="footer-motto-line-two">Scale Faster!</p>
            <svg
              className="footer-motto-swoosh"
              viewBox="0 0 210 14"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <defs>
                <linearGradient
                  id="portfolioMottoGrad"
                  x1="0"
                  y1="0"
                  x2="210"
                  y2="0"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop offset="0%" stopColor="#1E3A8A" />
                  <stop offset="48%" stopColor="#2563EB" />
                  <stop offset="100%" stopColor="#EA580C" />
                </linearGradient>
              </defs>
              <path
                d="M3 10.5 C64 4.5 142 3.2 206 5.5"
                stroke="url(#portfolioMottoGrad)"
                strokeWidth="4.2"
                strokeLinecap="round"
              />
            </svg>
          </div>
        </div>

        {/* Bottom footer */}
        <div className="footer-bottom">
          <div className="footer-bottom-left">
            <span>© {new Date().getFullYear()} Abhishek Namdev.</span>

            <span className="bottom-divider" aria-hidden="true" />

            <span className="trust-item">
              <ShieldCheck size={19} aria-hidden="true" />
              Full Stack Engineer
            </span>

            <span className="bottom-divider" aria-hidden="true" />

            <span className="trust-item">
              <Globe size={19} aria-hidden="true" />
              Remote &amp; Relocation Ready
            </span>
          </div>

          <div className="footer-bottom-right">
            <a href="/#experience" onClick={(e) => handleHashClick(e, '/#experience')}>
              Experience
            </a>
            <span aria-hidden="true" />
            <a href="/#projects" onClick={(e) => handleHashClick(e, '/#projects')}>
              Projects
            </a>
            <span aria-hidden="true" />
            <Link to="/services">Capabilities</Link>
            <span aria-hidden="true" />
            <div className="working-hours">
              <Clock size={14} aria-hidden="true" />
              Open to Opportunities
            </div>
          </div>
        </div>
      </div>

      {/* Floating back to top */}
      <button
        type="button"
        className="floating-top"
        onClick={scrollToTop}
        aria-label="Back to top"
      >
        <ArrowUp size={22} aria-hidden="true" />
      </button>
    </footer>
  );
}
