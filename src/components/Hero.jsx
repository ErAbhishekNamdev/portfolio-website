import { useState, useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  FaArrowRight,
  FaArrowUp,
  FaDownload,
  FaPhoneAlt,
  FaWhatsapp,
  FaCommentDots,
  FaTimes,
  FaRobot,
  FaEnvelope,
} from "react-icons/fa";
import { useTheme } from "../ThemeContext";
import LaptopScreen from "./LaptopScreen";
import FireworksCelebration from "./FireworksCelebration";

// ─────────────────────────────────────────────────────────────────────────────

const BADGE_MESSAGES = [
  "Available for Frontend Collaborations",
  "Available for Freelance Projects",
  "Ready for React & Next.js Work",
  "Building High-Performance Web Apps",
  "Open to New Opportunities",
  "Ready for React & Next.js Work",
];

const ROLE_LINES = [
  "Frontend Developer",
  "React & Next.js Expert",
  "Website Designer",
  "Web App Builder",
  "Freelance Developer",
];

const LONGEST_ROLE = ROLE_LINES.reduce((a, b) => (a.length > b.length ? a : b));

const WELCOME_LINE1 = "Welcome to my Creative Space";
const WELCOME_LINE2 = "Where ideas come alive through design & code.";
const WELCOME_SPEECH =
  "Welcome to my Creative Space. Where ideas come alive through design and code.";

let welcomeSpokenThisLoad = false;

function speakWelcomeText(onEnd) {
  let finished = false;
  const triggerEnd = () => {
    if (!finished) {
      finished = true;
      if (onEnd) onEnd();
    }
  };

  if (welcomeSpokenThisLoad) { triggerEnd(); return; }

  const synth = window.speechSynthesis;
  if (!synth) { triggerEnd(); return; }

  const speakNow = () => {
    if (welcomeSpokenThisLoad) { triggerEnd(); return; }
    const voices = synth.getVoices();
    if (!voices.length) { triggerEnd(); return; }
    welcomeSpokenThisLoad = true;
    if (synth.speaking || synth.pending) synth.cancel();
    const utter = new SpeechSynthesisUtterance(WELCOME_SPEECH);
    utter.rate = 0.78; utter.pitch = 1.02; utter.volume = 1; utter.lang = "en-US";
    const voice =
      voices.find((v) => v.lang.startsWith("en") && /google|natural|samantha|zira|david|neural/i.test(v.name)) ||
      voices.find((v) => v.lang.startsWith("en"));
    if (voice) utter.voice = voice;
    let resumeTimer;
    utter.onstart = () => {
      synth.resume();
      resumeTimer = window.setInterval(() => {
        if (!synth.speaking) { clearInterval(resumeTimer); return; }
        synth.resume();
      }, 140);
    };
    const cleanup = () => { if (resumeTimer) clearInterval(resumeTimer); triggerEnd(); };
    utter.onend = cleanup; utter.onerror = cleanup;
    window.setTimeout(triggerEnd, 7000);
    synth.speak(utter); synth.resume();
  };

  if (synth.getVoices().length) { speakNow(); return; }
  let handled = false;
  const trySpeak = () => {
    if (handled || welcomeSpokenThisLoad) { triggerEnd(); return; }
    if (!synth.getVoices().length) return;
    handled = true;
    synth.removeEventListener("voiceschanged", trySpeak);
    speakNow();
  };
  synth.addEventListener("voiceschanged", trySpeak);
  window.setTimeout(() => {
    if (!handled && !welcomeSpokenThisLoad) { trySpeak(); triggerEnd(); }
  }, 400);
}

function useWelcomeIntro(enabled = true) {
  const [line1Count, setLine1Count] = useState(0);
  const [line2Count, setLine2Count] = useState(0);
  const [phase, setPhase] = useState("line1");
  const [speechFinished, setSpeechFinished] = useState(false);

  useEffect(() => { window.speechSynthesis?.getVoices(); }, []);

  useEffect(() => {
    if (!enabled) {
      if (typeof window !== "undefined" && window.speechSynthesis) window.speechSynthesis.cancel();
      return undefined;
    }
    if (phase !== "line1" && phase !== "line2") return undefined;
    let id;
    if (phase === "line1") {
      if (line1Count < WELCOME_LINE1.length) {
        id = window.setTimeout(() => {
          if (line1Count === 0) speakWelcomeText(() => setSpeechFinished(true));
          setLine1Count((c) => c + 1);
        }, line1Count === 0 ? 80 : 52);
      } else {
        id = window.setTimeout(() => setPhase("line2"), 320);
      }
    } else if (line2Count < WELCOME_LINE2.length) {
      id = window.setTimeout(() => setLine2Count((c) => c + 1), 36);
    } else {
      setPhase("done");
    }
    return () => clearTimeout(id);
  }, [phase, line1Count, line2Count, enabled]);

  const isComplete = phase === "done";
  const isTyping = phase === "line1" || phase === "line2";
  return { line1Count, line2Count, isComplete, isTyping, speechFinished };
}

function WelcomeLine1({ count, dark, showCaret }) {
  const welcomePart = WELCOME_LINE1.slice(0, Math.min(count, 7));
  const middlePart = count > 7 ? WELCOME_LINE1.slice(7, Math.min(count, 13)) : "";
  const creativePart = count > 13 ? WELCOME_LINE1.slice(13, count) : "";
  return (
    <>
      {welcomePart ? (
        <span
          className={`bg-clip-text text-transparent ${dark
            ? "bg-gradient-to-r from-[#60A5FA] via-[#3B82F6] to-[#FB923C]"
            : "bg-gradient-to-r from-[#1E3A8A] via-[#2563EB] to-[#EA580C]"
            }`}
          style={{ WebkitBackgroundClip: "text" }}
        >
          {welcomePart}
        </span>
      ) : null}
      {middlePart ? <span className={dark ? "text-white" : "text-slate-900"}>{middlePart}</span> : null}
      {creativePart ? (
        <span
          className={`bg-clip-text text-transparent ${dark
            ? "bg-gradient-to-r from-[#60A5FA] via-[#3B82F6] to-[#FB923C]"
            : "bg-gradient-to-r from-[#1E3A8A] via-[#2563EB] to-[#EA580C]"
            }`}
          style={{ WebkitBackgroundClip: "text" }}
        >
          {creativePart}
        </span>
      ) : null}
      {showCaret ? (
        <span className={`caret-blink ml-0.5 inline-block h-[1em] w-[2px] shrink-0 rounded-sm align-[-0.05em] ${dark ? "bg-[#60A5FA]" : "bg-[#2563EB]"}`} aria-hidden="true" />
      ) : null}
    </>
  );
}

function useTyping(lines, enabled = true) {
  const [text, setText] = useState("");
  const [index, setIndex] = useState(0);
  const [stage, setStage] = useState("typing");

  useEffect(() => {
    if (!enabled) return undefined;
    let id;
    const current = lines[index];
    if (stage === "typing") {
      if (text.length < current.length) id = setTimeout(() => setText(current.slice(0, text.length + 1)), 80);
      else id = setTimeout(() => setStage("pause"), 1100);
    } else if (stage === "pause") {
      id = setTimeout(() => setStage("deleting"), 1000);
    } else {
      if (text.length > 0) id = setTimeout(() => setText(current.slice(0, text.length - 1)), 45);
      else { setIndex((i) => (i + 1) % lines.length); setStage("typing"); }
    }
    return () => clearTimeout(id);
  }, [text, index, stage, lines, enabled]);

  return text;
}

function StatusBadge({ dark, badgeText }) {
  return (
    <div className="fixed top-[72px] md:top-[74px] lg:top-20 2xl:top-[82px] left-1/2 -translate-x-1/2 z-40 flex justify-center pointer-events-none max-md:px-4 max-md:w-full md:w-auto">
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55 }}
        className={`pointer-events-auto inline-flex items-center justify-center gap-2 px-4 py-2 2xl:px-6 2xl:py-3 rounded-full text-[13px] xl:text-[14px] 2xl:text-[16px] font-semibold tracking-wide border transition-all duration-150 max-md:max-w-[calc(100vw-2rem)] max-md:px-3 max-md:py-1.5 max-md:text-[11px] ${dark
          ? "bg-[#111118]/95 border-emerald-500/35 text-emerald-400 shadow-[0_0_18px_rgba(16,185,129,0.18)]"
          : "bg-white border-emerald-500/45 text-emerald-700 shadow-sm"
          }`}
      >
        <span className="relative flex h-2 w-2 shrink-0">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
        </span>
        <span className="flex items-center gap-0.5 whitespace-nowrap max-md:truncate">
          {badgeText}
          <span className="animate-pulse max-md:shrink-0">|</span>
        </span>
      </motion.div>
    </div>
  );
}

function Hero3DCanvas({ dark }) {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext("2d");
    let animId = null;
    let inView = true;
    let width = (canvas.width = canvas.parentElement?.offsetWidth || window.innerWidth);
    let height = (canvas.height = canvas.parentElement?.offsetHeight || window.innerHeight);

    const handleResize = () => {
      if (!canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.offsetWidth;
      height = canvas.height = canvas.parentElement.offsetHeight;
    };
    window.addEventListener("resize", handleResize, { passive: true });

    const count = width >= 768 ? 50 : 28;
    const particles = [];
    const colors = dark
      ? ["rgba(0,212,255,0.7)", "rgba(124,58,237,0.7)", "rgba(244,114,182,0.7)", "rgba(56,189,248,0.7)"]
      : ["rgba(2,132,199,0.55)", "rgba(124,58,237,0.55)", "rgba(192,38,211,0.55)", "rgba(14,165,233,0.55)"];
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 3.5 + 1.5,
        color: colors[i % colors.length],
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        pulseSpeed: Math.random() * 0.02 + 0.008,
        pulse: Math.random() * Math.PI,
      });
    }

    let mouseX = -9999;
    let mouseY = -9999;
    const handleMouseMove = (e) => {
      if (!inView) return;
      mouseX = e.clientX;
      mouseY = e.clientY + window.scrollY;
    };
    window.addEventListener("mousemove", handleMouseMove, { passive: true });

    const render = () => {
      if (!inView) {
        animId = null;
        return;
      }
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.pulse += p.pulseSpeed;
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;
        const dx = p.x - mouseX;
        const dy = p.y - mouseY;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120) {
          const f = (120 - dist) / 120;
          p.x += (dx / (dist || 1)) * f * 1.5;
          p.y += (dy / (dist || 1)) * f * 1.5;
        }
        const r = Math.max(0.5, p.radius + Math.sin(p.pulse) * 1.2);
        // Fast layered halo instead of expensive CPU/GPU shadowBlur
        ctx.globalAlpha = dark ? 0.22 : 0.14;
        ctx.beginPath();
        ctx.arc(p.x, p.y, r * 2.1, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();
        ctx.globalAlpha = 1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();
      }
      animId = requestAnimationFrame(render);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        if (inView && animId === null) {
          animId = requestAnimationFrame(render);
        } else if (!inView && animId !== null) {
          cancelAnimationFrame(animId);
          animId = null;
        }
      },
      { threshold: 0.01 },
    );
    observer.observe(canvas);

    return () => {
      if (animId !== null) cancelAnimationFrame(animId);
      observer.disconnect();
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, [dark]);
  return <canvas ref={canvasRef} className={`absolute inset-0 w-full h-full pointer-events-none z-0 ${dark ? "opacity-70" : "opacity-45"}`} />;
}

export default function Hero() {
  const { dark, introPopupOpen } = useTheme();
  const [welcomeBoom, setWelcomeBoom] = useState(false);
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const lidRotateX = useTransform(scrollYProgress, [0, 0.7], [0, -86]);
  const lidDimOpacity = useTransform(scrollYProgress, [0.08, 0.65], [0, 0.85]);
  const lidScale = useTransform(scrollYProgress, [0, 0.7], [1, 0.97]);
  const shadowScaleX = useTransform(scrollYProgress, [0, 0.7], [1, 0.9]);

  const wasIntroOpenRef = useRef(introPopupOpen);
  const hasPlayedWelcomeBoomRef = useRef(false);

  useEffect(() => {
    const prevOpen = wasIntroOpenRef.current;
    wasIntroOpenRef.current = introPopupOpen;
    if (prevOpen && !introPopupOpen && !hasPlayedWelcomeBoomRef.current) {
      hasPlayedWelcomeBoomRef.current = true;
      setWelcomeBoom(true);
      const timer = window.setTimeout(() => setWelcomeBoom(false), 1750);
      return () => window.clearTimeout(timer);
    }
  }, [introPopupOpen]);

  const badgeText = useTyping(BADGE_MESSAGES, !introPopupOpen);
  const roleText = useTyping(ROLE_LINES, !introPopupOpen);
  const { line1Count, line2Count, isComplete: welcomeComplete, isTyping: welcomeTyping, speechFinished } = useWelcomeIntro(!introPopupOpen);
  const [contactOpen, setContactOpen] = useState(false);
  const [callbackOpen, setCallbackOpen] = useState(false);
  const [cbLoading, setCbLoading] = useState(false);
  const [cbSuccess, setCbSuccess] = useState(false);
  const [cbError, setCbError] = useState("");
  const whatsappUrl = "https://wa.me/917024073871";
  const callUrl = "tel:7024073871";

  const [tiltStyle, setTiltStyle] = useState({ transform: "perspective(1000px) rotateX(0deg) rotateY(0deg)" });
  const handleMouseMove = (e) => {
    const box = e.currentTarget.getBoundingClientRect();
    const rX = -((e.clientY - box.top - box.height / 2) / (box.height / 2)) * 7;
    const rY = ((e.clientX - box.left - box.width / 2) / (box.width / 2)) * 7;
    setTiltStyle({ transform: `perspective(1000px) rotateX(${rX}deg) rotateY(${rY}deg)`, transition: "transform 0.1s ease" });
  };
  const handleMouseLeave = () => setTiltStyle({ transform: "perspective(1000px) rotateX(0deg) rotateY(0deg)", transition: "transform 0.5s ease" });

  async function handleCallbackSubmit(e) {
    e.preventDefault(); setCbLoading(true); setCbError("");
    const formData = new FormData(e.target);
    formData.append("access_key", "ab110ab7-2adf-4524-8baa-91916758c32c");
    formData.append("subject", "📞 Callback Request — Portfolio");
    formData.append("from_name", "Portfolio Contact Form");
    try {
      const res = await fetch("https://api.web3forms.com/submit", { method: "POST", body: formData });
      const data = await res.json();
      if (data.success) { setCbSuccess(true); e.target.reset(); setTimeout(() => { setCbSuccess(false); setCallbackOpen(false); }, 3000); }
      else setCbError(data.message || "Something went wrong. Please try again.");
    } catch { setCbError("Network error. Please try again."); }
    finally { setCbLoading(false); }
  }

  return (
    <section
      id="hero"
      ref={heroRef}
      className={`relative min-h-0 flex flex-col justify-start overflow-hidden transition-colors duration-300 ${dark ? "bg-[#0A0D14]" : "bg-[#F8FAFC]"}`}
    >
      <Hero3DCanvas dark={dark} />

      {/* Welcome Fireworks Celebration Once When Intro Popup Closes */}
      <FireworksCelebration dark={dark} active={welcomeBoom} loop={false} zIndexClass="z-30" />

      {/* Grid */}
      <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: dark ? `linear-gradient(rgba(99,102,241,0.06) 1px,transparent 1px),linear-gradient(90deg,rgba(99,102,241,0.06) 1px,transparent 1px)` : "none", backgroundSize: "44px 44px" }} />

      {/* Ambient blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute rounded-full pointer-events-none" style={{ width: 640, height: 640, top: -180, left: -160, background: dark ? "radial-gradient(circle,rgba(99,102,241,0.22) 0%,rgba(124,58,237,0.09) 42%,transparent 70%)" : "radial-gradient(circle,rgba(2,132,199,0.09) 0%,rgba(99,102,241,0.04) 42%,transparent 70%)" }} />
        <div className="absolute rounded-full pointer-events-none" style={{ width: 560, height: 560, bottom: -120, right: -100, background: dark ? "radial-gradient(circle,rgba(192,38,211,0.18) 0%,rgba(244,114,182,0.06) 42%,transparent 70%)" : "radial-gradient(circle,rgba(192,38,211,0.07) 0%,rgba(244,114,182,0.03) 42%,transparent 70%)" }} />
      </div>

      {!introPopupOpen && <StatusBadge dark={dark} badgeText={badgeText} />}

      {/* ── Main content ── */}
      <div className="relative z-10 w-full flex flex-col justify-start pt-4 max-md:pt-[94px] max-md:pb-6 md:pt-[118px] lg:pt-[114px] xl:pt-[118px] pb-8 md:pb-10">
        <div className="w-full max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 xl:gap-12 items-center">

            {/* LEFT column */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.15 }}
              style={tiltStyle}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              className="min-w-0 flex flex-col items-start md:items-center lg:items-start text-left md:text-center lg:text-left w-full gap-3 md:gap-3.5 relative group perspective-[1000px] transform-gpu md:max-w-2xl lg:max-w-none md:mx-auto lg:mx-0"
            >
              <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.15 }} className="max-md:mt-2 w-full">
                <h1 className="text-[24px] sm:text-[30px] md:text-[32px] lg:text-[34px] xl:text-[38px] font-bold font-inter leading-[1.2] tracking-tight min-h-[1.2em] whitespace-normal">
                  <WelcomeLine1 count={line1Count} dark={dark} showCaret={welcomeTyping && line1Count < WELCOME_LINE1.length} />
                </h1>
                {(line1Count >= WELCOME_LINE1.length || line2Count > 0) && (
                  <p className={`mt-1.5 text-[13px] md:text-[15px] xl:text-[17px] font-semibold font-inter leading-[1.5] min-h-[1.5em] ${dark ? "text-white" : "text-slate-700"}`}>
                    {WELCOME_LINE2.slice(0, line2Count)}
                    {welcomeTyping && line1Count >= WELCOME_LINE1.length && line2Count < WELCOME_LINE2.length && (
                      <span className={`caret-blink ml-0.5 inline-block h-[1em] w-[2px] shrink-0 rounded-sm align-[-0.05em] ${dark ? "bg-white" : "bg-slate-700"}`} aria-hidden="true" />
                    )}
                  </p>
                )}
                {welcomeComplete && (
                  <span className="mt-2 2xl:mt-3 block h-[3px] 2xl:h-[4px] w-12 2xl:w-16 rounded-full shadow-[0_0_12px_rgba(37,99,235,0.65)] animate-pulse md:mx-auto lg:mx-0" style={{ background: "linear-gradient(95deg,#1E3A8A,#2563EB,#EA580C)" }} aria-hidden="true" />
                )}
              </motion.div>

              <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7, delay: 0.32 }} className="flex flex-wrap items-baseline md:justify-center lg:justify-start gap-x-1.5 gap-y-0.5 text-lg md:text-xl xl:text-2xl 2xl:text-[28px] font-bold font-inter tracking-tight max-md:text-sm w-full 2xl:my-2">
                <span className={`shrink-0 ${dark ? "text-slate-400" : "text-slate-600"}`}>I am a</span>
                <span className="relative hidden md:inline-grid [grid-template-areas:'stack'] font-bold">
                  <span className="[grid-area:stack] invisible whitespace-nowrap pointer-events-none select-none" aria-hidden="true">{LONGEST_ROLE}</span>
                  <span className="[grid-area:stack] inline-flex items-baseline whitespace-nowrap">
                    <span className={`bg-clip-text text-transparent font-bold ${dark ? "bg-gradient-to-r from-[#60A5FA] via-[#3B82F6] to-[#FB923C]" : "bg-gradient-to-r from-[#1E3A8A] via-[#2563EB] to-[#EA580C]"}`}>{roleText}</span>
                    <span className="caret-blink ml-0.5 inline-block h-[1.05em] w-[2px] shrink-0 rounded-sm bg-[#2563EB]" aria-hidden="true" />
                  </span>
                </span>
                <span className="inline-flex items-baseline md:hidden font-bold">
                  <span className={`bg-clip-text text-transparent font-bold ${dark ? "bg-gradient-to-r from-[#60A5FA] via-[#3B82F6] to-[#FB923C]" : "bg-gradient-to-r from-[#1E3A8A] via-[#2563EB] to-[#EA580C]"}`}>{roleText}</span>
                  <span className="caret-blink ml-0.5 inline-block h-[1.05em] w-[2px] shrink-0 rounded-sm bg-[#2563EB]" aria-hidden="true" />
                </span>
              </motion.div>

              {/* Animated Hero Value Statement — Preserving Exact Copy with Smooth Blur Reveal & Flowing Gradients */}
              {/* Mobile View */}
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.38, ease: [0.22, 1, 0.36, 1] }}
                className={`md:hidden w-full text-left text-[13.5px] sm:text-[15px] leading-[1.7] tracking-normal text-pretty ${dark ? "text-slate-300" : "text-slate-600"}`}
              >
                I transform ideas into{" "}
                <span
                  className={`font-semibold bg-clip-text text-transparent ${dark
                    ? "bg-gradient-to-r from-[#60A5FA] via-[#3B82F6] to-[#FB923C]"
                    : "bg-gradient-to-r from-[#1E3A8A] via-[#2563EB] to-[#EA580C]"
                    }`}
                >
                  high-performing digital experiences
                </span>{" "}
                that help{" "}
                <span className={`font-semibold ${dark ? "text-white" : "text-slate-900"}`}>
                  startups, businesses, and entrepreneurs grow
                </span>
                . I build{" "}
                <span
                  className={`font-semibold bg-clip-text text-transparent ${dark
                    ? "bg-gradient-to-r from-[#60A5FA] via-[#3B82F6] to-[#FB923C]"
                    : "bg-gradient-to-r from-[#1E3A8A] via-[#2563EB] to-[#EA580C]"
                    }`}
                >
                  fast, scalable, and SEO-friendly
                </span>{" "}
                websites and web apps — from{" "}
                <span className={`font-semibold ${dark ? "text-white" : "text-slate-900"}`}>
                  landing pages
                </span>{" "}
                to{" "}
                <span className={`font-semibold ${dark ? "text-white" : "text-slate-900"}`}>
                  full-featured applications
                </span>{" "}
                — with clean code, modern design, and{" "}
                <span
                  className={`font-semibold bg-clip-text text-transparent ${dark
                    ? "bg-gradient-to-r from-[#60A5FA] via-[#3B82F6] to-[#FB923C]"
                    : "bg-gradient-to-r from-[#1E3A8A] via-[#2563EB] to-[#EA580C]"
                    }`}
                >
                  long-term business growth
                </span>{" "}
                in mind.
              </motion.p>

              {/* Desktop / Tablet View */}
              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.72, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className={`hidden md:block w-full md:text-center lg:text-left text-[15px] xl:text-[16.5px] leading-[1.75] tracking-normal text-pretty ${dark ? "text-slate-300" : "text-slate-600"}`}
              >
                I transform ideas into{" "}
                <span
                  className={`font-semibold bg-clip-text text-transparent ${dark
                    ? "bg-gradient-to-r from-[#60A5FA] via-[#3B82F6] to-[#FB923C]"
                    : "bg-gradient-to-r from-[#1E3A8A] via-[#2563EB] to-[#EA580C]"
                    }`}
                >
                  high-performing digital experiences
                </span>{" "}
                that help{" "}
                <span className={`font-semibold ${dark ? "text-white" : "text-slate-900"}`}>
                  startups, businesses, and entrepreneurs grow
                </span>
                . Whether you&apos;re{" "}
                <span className={`font-semibold ${dark ? "text-slate-100" : "text-slate-800"}`}>
                  launching a new business, designing a brand-new website, or redesigning an existing one
                </span>
                , I build{" "}
                <span
                  className={`font-semibold bg-clip-text text-transparent ${dark
                    ? "bg-gradient-to-r from-[#60A5FA] via-[#3B82F6] to-[#FB923C]"
                    : "bg-gradient-to-r from-[#1E3A8A] via-[#2563EB] to-[#EA580C]"
                    }`}
                >
                  fast, scalable, and SEO-friendly
                </span>{" "}
                websites and web apps with clean code, modern design, and a seamless user experience. From{" "}
                <span className={`font-semibold ${dark ? "text-slate-100" : "text-slate-900"}`}>
                  high-converting landing pages
                </span>{" "}
                to{" "}
                <span className={`font-semibold ${dark ? "text-slate-100" : "text-slate-900"}`}>
                  full-featured web applications
                </span>{" "}
                — with{" "}
                <span
                  className={`font-semibold bg-clip-text text-transparent ${dark
                    ? "bg-gradient-to-r from-[#60A5FA] via-[#3B82F6] to-[#FB923C]"
                    : "bg-gradient-to-r from-[#1E3A8A] via-[#2563EB] to-[#EA580C]"
                    }`}
                >
                  long-term business growth
                </span>{" "}
                in mind.
              </motion.p>

              {/* Buttons */}
              <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.62 }} className="flex flex-wrap items-center md:justify-center lg:justify-start gap-3.5 mt-2 max-md:w-full max-md:flex-row max-md:flex-nowrap max-md:gap-2 relative z-20 perspective-[1000px]">
                <motion.a href="#contact" whileHover={{ y: -5, scale: 1.05, rotateX: -5, rotateY: 5 }} whileTap={{ y: 1, scale: 0.96 }} transition={{ type: "spring", stiffness: 350, damping: 15 }} className={`group relative inline-flex items-center gap-2.5 px-6 py-3 rounded-full font-bold text-sm xl:text-base text-white transition-all duration-300 max-md:flex-1 max-md:justify-center max-md:gap-1.5 max-md:px-3.5 max-md:py-2.5 max-md:text-xs overflow-hidden border ${dark ? "border-white/20 shadow-[0_10px_28px_rgba(30,58,138,0.5)] hover:shadow-[0_14px_36px_rgba(234,88,12,0.42)]" : "border-transparent shadow-[0_8px_24px_rgba(30,58,138,0.38)] hover:shadow-[0_12px_32px_rgba(234,88,12,0.35)]"}`} style={{ background: "linear-gradient(135deg,#1E3A8A 0%,#2563EB 54%,#EA580C 100%)" }}>
                  <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent translate-x-[-120%] group-hover:translate-x-[120%] transition-transform duration-1000 ease-out pointer-events-none" />
                  <span className="relative z-10 flex items-center gap-2">Get In Touch <FaArrowRight className="text-xs transition-transform duration-300 group-hover:translate-x-1.5 group-hover:scale-110" /></span>
                </motion.a>
                <motion.a href="#" whileHover={{ y: -5, scale: 1.05, rotateX: -5, rotateY: -5 }} whileTap={{ y: 1, scale: 0.96 }} transition={{ type: "spring", stiffness: 350, damping: 15 }} className={`group relative inline-flex items-center gap-2.5 px-6 py-3 rounded-full font-bold text-sm xl:text-base transition-all duration-300 border max-md:flex-1 max-md:justify-center max-md:gap-1.5 max-md:px-3.5 max-md:py-2.5 max-md:text-xs max-md:whitespace-nowrap overflow-hidden ${dark ? "border-cyan-400/40 text-cyan-300 bg-[#141B2D]/90 hover:border-cyan-400 hover:bg-cyan-500/20 shadow-[0_8px_25px_rgba(0,0,0,0.5)] hover:shadow-[0_12px_32px_rgba(0,212,255,0.35)]" : "border-slate-300 text-slate-800 bg-white hover:border-blue-600 hover:bg-blue-50/90 shadow-md hover:shadow-xl font-bold"}`}>
                  <span className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-400/20 to-transparent translate-x-[-120%] group-hover:translate-x-[120%] transition-transform duration-1000 ease-out pointer-events-none" />
                  <span className="relative z-10 flex items-center gap-2"><FaDownload className="text-xs transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-110" /> Download Resume</span>
                </motion.a>
              </motion.div>
            </motion.div>

            {/* RIGHT column — Laptop only */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.85, delay: 0.3 }}
              className="min-w-0 flex flex-col w-full items-center justify-center max-md:mt-6 max-md:pt-2 md:mt-6 lg:mt-0"
            >
              {/* Laptop mockup */}
              <div className="relative w-full max-w-[600px] lg:max-w-full mx-auto">
                {/* Glow */}
                <div className="absolute pointer-events-none" style={{ inset: dark ? "-36px" : "-28px", background: dark ? "radial-gradient(ellipse at 50% 55%,rgba(99,102,241,0.45) 0%,rgba(124,58,237,0.22) 42%,transparent 72%)" : "radial-gradient(ellipse at 50% 55%,rgba(99,102,241,0.32) 0%,rgba(124,58,237,0.14) 40%,transparent 70%)" }} />
                <div className="absolute pointer-events-none" style={{ bottom: -26, left: "8%", right: "8%", height: 56, background: dark ? "radial-gradient(ellipse at 50% 50%,rgba(124,58,237,0.42) 0%,transparent 72%)" : "radial-gradient(ellipse at 50% 50%,rgba(192,38,211,0.28) 0%,transparent 72%)" }} />

                {/* Floating 3D Laptop Mockup — Closes smoothly on scroll down */}
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }}
                  style={{ perspective: 1400, transformStyle: "preserve-3d" }}
                  className="w-full"
                >
                  {/* Display Lid — Folds forward/down around bottom hinge when scrolling down */}
                  <motion.div
                    style={{
                      rotateX: lidRotateX,
                      scale: lidScale,
                      transformOrigin: "bottom center",
                      transformStyle: "preserve-3d",
                      backfaceVisibility: "hidden",
                    }}
                    className={`relative mx-auto w-[96%] sm:w-[94%] rounded-t-[14px] sm:rounded-t-[18px] p-[3px] sm:p-[4px] pb-[2px] will-change-transform ${dark
                      ? "bg-gradient-to-b from-[#5B6476] via-[#374151] to-[#1F2937] shadow-[0_24px_60px_rgba(0,0,0,0.6),0_0_45px_rgba(99,102,241,0.18)]"
                      : "bg-gradient-to-b from-[#B6C2D2] via-[#8F9DB2] to-[#64748B] shadow-[0_24px_56px_rgba(15,23,42,0.18)]"
                      }`}
                  >
                    {/* Screen Viewport (Clean edge-to-edge 16:10 display — zero thick top/side stripe) */}
                    <div
                      className={`relative w-full aspect-[16/10] rounded-[11px] sm:rounded-[14px] overflow-hidden ${dark ? "bg-[#0B0F19]" : "bg-white"
                        }`}
                    >
                      <div className="absolute inset-0 w-full h-full">
                        <LaptopScreen speechFinished={speechFinished} />
                      </div>

                      {/* Ultra-subtle glass reflection diagonal sheen */}
                      <div
                        className="absolute inset-0 z-10 pointer-events-none"
                        style={{
                          background:
                            "linear-gradient(125deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.01) 34%, transparent 55%)",
                        }}
                      />

                      {/* Screen-sleep dim overlay as laptop lid folds closed */}
                      <motion.div
                        style={{ opacity: lidDimOpacity }}
                        className="pointer-events-none absolute inset-0 z-30 bg-[#0B0F19]"
                        aria-hidden="true"
                      />
                    </div>
                  </motion.div>

                  {/* MacBook Hinge Seam */}
                  <div
                    className={`relative mx-auto w-[96%] sm:w-[94%] h-[3px] sm:h-[4px] ${dark
                      ? "bg-gradient-to-b from-[#090B0F] via-[#1C212C] to-[#2B313F]"
                      : "bg-gradient-to-b from-[#334155] via-[#64748B] to-[#94A3B8]"
                      }`}
                    aria-hidden="true"
                  />

                  {/* Aluminum Lower Deck / Base Chassis with Signature Thumb Notch */}
                  <div className="relative mx-auto w-full">
                    <div
                      className={`relative h-[10px] sm:h-[13px] w-full rounded-b-[14px] sm:rounded-b-[18px] rounded-t-[2px] overflow-hidden border-t ${dark
                        ? "border-white/25 bg-gradient-to-b from-[#4B5563] via-[#2F3642] to-[#111827] shadow-[0_14px_30px_rgba(0,0,0,0.65)]"
                        : "border-white/60 bg-gradient-to-b from-[#CBD5E1] via-[#94A3B8] to-[#64748B] shadow-[0_18px_36px_rgba(15,23,42,0.20)]"
                        }`}
                    >
                      {/* Center Thumb-Lift Notch Cutout */}
                      <div
                        className={`mx-auto h-[4px] sm:h-[5px] w-[14%] min-w-[44px] max-w-[82px] rounded-b-full border-x border-b ${dark
                          ? "bg-[#181C24] border-white/10 shadow-inner"
                          : "bg-[#64748B]/75 border-slate-600/30 shadow-inner"
                          }`}
                        aria-hidden="true"
                      />
                      {/* Horizontal brushed aluminum specular sheen */}
                      <div
                        className="pointer-events-none absolute inset-x-4 top-[1px] h-[1px]"
                        style={{
                          background: dark
                            ? "linear-gradient(90deg, transparent, rgba(255,255,255,0.28), transparent)"
                            : "linear-gradient(90deg, transparent, rgba(255,255,255,0.85), transparent)",
                        }}
                      />
                    </div>

                    {/* Subtle Grounding Contact Shadow */}
                    <motion.div
                      style={{ scaleX: shadowScaleX }}
                      className="mx-auto mt-[1px] h-[8px] sm:h-[10px] w-[88%] rounded-full pointer-events-none origin-center"
                      aria-hidden="true"
                    >
                      <div
                        className="w-full h-full rounded-full"
                        style={{
                          background: dark
                            ? "radial-gradient(ellipse at 50% 0%, rgba(0,0,0,0.65) 0%, transparent 75%)"
                            : "radial-gradient(ellipse at 50% 0%, rgba(15,23,42,0.28) 0%, transparent 75%)",
                        }}
                      />
                    </motion.div>
                  </div>
                </motion.div>
              </div>
            </motion.div>

          </div>
        </div>
      </div>

      {/* ── Chat widget — fixed bottom-right (clears mobile/tablet bottom nav dock) ── */}
      <div className="fixed right-4 bottom-[84px] z-[10000] flex flex-col items-end gap-3 sm:right-6 sm:bottom-[86px] lg:bottom-6">
        {contactOpen && (
          <div className={`w-[300px] rounded-[32px] border p-3 shadow-2xl ${dark ? "border-white/10 bg-[#2A2A3C] text-white shadow-[0_12px_48px_rgba(0,0,0,0.55)]" : "border-slate-200 bg-white text-slate-900"}`}>
            <div className="flex flex-col gap-3">
              <button type="button" onClick={() => window.open(callUrl, "_self")} className={`flex w-full items-center gap-3 rounded-2xl border px-4 py-3 text-left text-sm font-semibold transition ${dark ? "border-white/10 bg-white/[0.05] text-white hover:border-[#00D4FF]/50 hover:bg-[#00D4FF]/10" : "border-slate-200 bg-white text-slate-900 hover:border-[#00D4FF] hover:bg-[#EFF8FF]"}`}>
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#00D4FF]/15 text-[#00D4FF]"><FaPhoneAlt /></span>
                <div><div className="text-sm font-semibold">Call Us</div><div className={`text-xs ${dark ? "text-slate-400" : "text-slate-500"}`}>7024073871</div></div>
              </button>
              <button type="button" onClick={() => window.open(whatsappUrl, "_blank")} className={`flex w-full items-center gap-3 rounded-2xl border px-4 py-3 text-left text-sm font-semibold transition ${dark ? "border-white/10 bg-white/[0.05] text-white hover:border-[#25D366]/50 hover:bg-[#25D366]/10" : "border-slate-200 bg-white text-slate-900 hover:border-[#25D366] hover:bg-[#ECFFF2]"}`}>
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#25D366]/15 text-[#25D366]"><FaWhatsapp /></span>
                <div><div className="text-sm font-semibold">WhatsApp</div><div className={`text-xs ${dark ? "text-slate-400" : "text-slate-500"}`}>7024073871</div></div>
              </button>
              <button type="button" onClick={() => { setCallbackOpen(true); setContactOpen(false); }} className={`flex w-full items-center gap-3 rounded-2xl border px-4 py-3 text-left text-sm font-semibold transition ${dark ? "border-white/10 bg-white/[0.05] text-white hover:border-[#F6B93B]/50 hover:bg-[#F6B93B]/10" : "border-slate-200 bg-white text-slate-900 hover:border-[#F6B93B] hover:bg-[#FFF4E2]"}`}>
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#F6B93B]/15 text-[#F6B93B]"><FaCommentDots /></span>
                <div><div className="text-sm font-semibold">Request a Callback</div><div className={`text-xs ${dark ? "text-slate-400" : "text-slate-500"}`}>Quick response guaranteed</div></div>
              </button>
              <button
                type="button"
                onClick={() => { window.scrollTo({ top: 0, behavior: "smooth" }); setContactOpen(false); }}
                className={`flex w-full items-center gap-3 rounded-2xl border px-4 py-3 text-left text-sm font-semibold transition ${dark ? "border-white/10 bg-white/[0.05] text-white hover:border-[#2563EB]/60 hover:bg-[#2563EB]/15" : "border-slate-200 bg-white text-slate-900 hover:border-[#2563EB] hover:bg-[#EFF6FF]"}`}
              >
                <span
                  className="flex h-11 w-11 items-center justify-center rounded-2xl text-white shadow-sm"
                  style={{ background: "linear-gradient(135deg, #1E3A8A 0%, #2563EB 54%, #EA580C 100%)" }}
                >
                  <FaArrowUp />
                </span>
                <div>
                  <div className="text-sm font-semibold">Back to Top</div>
                  <div className={`text-xs ${dark ? "text-slate-400" : "text-slate-500"}`}>Scroll smoothly to top</div>
                </div>
              </button>
            </div>
          </div>
        )}
        <div className="relative">
          {!contactOpen && <span className="absolute inset-0 rounded-full bg-[#2563EB]/40 animate-ping" />}
          <button
            type="button"
            onClick={() => setContactOpen((p) => !p)}
            aria-label={contactOpen ? "Close chat" : "Open chat"}
            className="relative flex h-20 w-20 items-center justify-center rounded-full text-3xl transition-all duration-300 hover:scale-110 active:scale-95 text-white ring-1 ring-white/25"
            style={{
              background: "linear-gradient(135deg, #1E3A8A 0%, #2563EB 54%, #EA580C 100%)",
              boxShadow: dark ? "0 10px 36px rgba(30, 58, 138, 0.58)" : "0 10px 32px rgba(30, 58, 138, 0.42)",
            }}
          >
            <FaRobot style={{ fontSize: 34 }} />
          </button>
          {!contactOpen && (
            <span className="absolute bottom-1 right-1 flex h-5 w-5">
              <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 animate-ping" />
              <span className={`relative inline-flex h-5 w-5 rounded-full bg-emerald-500 border-2 ${dark ? "border-[#2A2A3C]" : "border-white"}`} />
            </span>
          )}
        </div>
      </div>

      {callbackOpen && (
        <div className="fixed right-4 bottom-[168px] z-[10000] sm:right-6 sm:bottom-[170px] lg:bottom-24">
          <div className={`w-[300px] rounded-[28px] border p-3 shadow-xl ${dark ? "border-white/10 bg-[#2A2A3C] text-white shadow-[0_12px_48px_rgba(0,0,0,0.55)]" : "border-slate-200 bg-white text-slate-900"}`}>
            <div className={`rounded-[10px] p-3.5 ${dark ? "border border-[#F7C948]/20 bg-[#F7C948]/10" : "bg-[#F7C948]/10"}`}>
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-sm font-semibold">Request a Callback</p>
                  <p className={`mt-1 text-[11px] ${dark ? "text-slate-400" : "text-slate-600"}`}>Enter details and we'll call you shortly.</p>
                </div>
                <button type="button" onClick={() => { setCallbackOpen(false); setCbSuccess(false); setCbError(""); }} className={`flex h-9 w-9 items-center justify-center rounded-full border transition ${dark ? "border-white/10 bg-white/[0.06] text-slate-300 hover:bg-white/10" : "border-slate-200 bg-white text-slate-700 hover:bg-slate-100"}`}>
                  <FaTimes />
                </button>
              </div>
            </div>
            {cbSuccess ? (
              <div className="mt-4 flex flex-col items-center gap-2 py-4 text-center">
                <span className="text-3xl">✅</span>
                <p className="text-sm font-semibold text-emerald-500">Request Sent!</p>
                <p className={`text-[11px] ${dark ? "text-slate-400" : "text-slate-500"}`}>We'll call you back shortly.</p>
              </div>
            ) : (
              <form onSubmit={handleCallbackSubmit} className="mt-3 space-y-2.5">
                <input name="name" required placeholder="Name" className={`w-full rounded-lg border px-3.5 py-2 text-sm outline-none transition focus:ring-2 ${dark ? "border-white/10 bg-white/[0.04] text-white placeholder:text-slate-500 focus:border-[#F7C948] focus:ring-[#F7C948]/25" : "border-slate-200 bg-white text-slate-900 placeholder:text-slate-400 focus:border-[#F7C948] focus:ring-[#F7C948]/20"}`} />
                <input name="phone" type="tel" required placeholder="Phone No" className={`w-full rounded-lg border px-3.5 py-2 text-sm outline-none transition focus:ring-2 ${dark ? "border-white/10 bg-white/[0.04] text-white placeholder:text-slate-500 focus:border-[#F7C948] focus:ring-[#F7C948]/25" : "border-slate-200 bg-white text-slate-900 placeholder:text-slate-400 focus:border-[#F7C948] focus:ring-[#F7C948]/20"}`} />
                <input name="email" type="email" required placeholder="Email" className={`w-full rounded-lg border px-3.5 py-2 text-sm outline-none transition focus:ring-2 ${dark ? "border-white/10 bg-white/[0.04] text-white placeholder:text-slate-500 focus:border-[#F7C948] focus:ring-[#F7C948]/25" : "border-slate-200 bg-white text-slate-900 placeholder:text-slate-400 focus:border-[#F7C948] focus:ring-[#F7C948]/20"}`} />
                <textarea name="message" rows={2} placeholder="Your Message (optional)" className={`w-full rounded-lg border px-3.5 py-2 text-sm outline-none transition focus:ring-2 ${dark ? "border-white/10 bg-white/[0.04] text-white placeholder:text-slate-500 focus:border-[#F7C948] focus:ring-[#F7C948]/25" : "border-slate-200 bg-white text-slate-900 placeholder:text-slate-400 focus:border-[#F7C948] focus:ring-[#F7C948]/20"}`} />
                {cbError && <p className="text-[11px] text-red-500 font-medium">{cbError}</p>}
                <button type="submit" disabled={cbLoading} className="w-full rounded-lg bg-[#F7C948] px-4 py-2 text-sm font-semibold text-slate-950 hover:bg-[#e8c23c] transition disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2">
                  {cbLoading ? (<><span className="inline-block h-3.5 w-3.5 animate-spin rounded-full border-2 border-slate-700 border-t-transparent" />Sending...</>) : "Submit Request"}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
