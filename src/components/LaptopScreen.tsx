import { useState, useEffect, useRef, type ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaVolumeMute, FaVolumeUp, FaForward, FaPlay } from "react-icons/fa";
import {
  ArrowUpRight,
  Briefcase,
  Building2,
  CheckCircle2,
  Clock,
  Code2,
  Cpu,
  FileText,
  Flame,
  Globe,
  Headphones,
  Layers,
  Lock,
  Mail,
  Palette,
  Phone,
  Rocket,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Terminal,
  Users,
  Watch,
  Wrench,
  Zap,
} from "lucide-react";
import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiJavascript,
  SiTailwindcss,
  SiHtml5,
  SiCss,
  SiNodedotjs,
  SiFirebase,
  SiGit,
  SiGithub,
  SiFigma,
  SiRedux,
  SiVite,
  SiFramer,
  SiVercel,
} from "react-icons/si";
import type { IconType } from "react-icons";
import type { LucideIcon } from "lucide-react";
import { useTheme } from "../ThemeContext";

/* ─── Data ─── */

const INTRO_VIDEOS = [
  "/videos/good_generate_a_new_video_you.mp4",
  "/videos/generate_second_part_of_that_v.mp4",
  "/videos/good_but_in_bg_explane_using_w.mp4",
];

const CODE_LINES = [
  { text: "const ClientProject = ({ client, type }) => {", darkColor: "#7dd3fc", lightColor: "#0284c7" },
  { text: "  return (", darkColor: "#e2e8f0", lightColor: "#334155" },
  { text: "    <ProductDelivery", darkColor: "#fb7185", lightColor: "#e11d48" },
  { text: "      client={client}", darkColor: "#86efac", lightColor: "#059669" },
  { text: "      type={type}", darkColor: "#86efac", lightColor: "#059669" },
  { text: '      stack={["React","Next.js","TS"]}', darkColor: "#86efac", lightColor: "#059669" },
  { text: '      forStartups="MVP Launch"', darkColor: "#86efac", lightColor: "#059669" },
  { text: '      forCompanies="Web Apps"', darkColor: "#86efac", lightColor: "#059669" },
  { text: '      forHR="Production Ready"', darkColor: "#86efac", lightColor: "#059669" },
  { text: "      scalable={true}", darkColor: "#86efac", lightColor: "#059669" },
  { text: "    />", darkColor: "#fb7185", lightColor: "#e11d48" },
  { text: "  );", darkColor: "#e2e8f0", lightColor: "#334155" },
  { text: "};", darkColor: "#7dd3fc", lightColor: "#0284c7" },
];

const BUILD_BADGES: { icon: LucideIcon; text: string; darkColor: string; lightColor: string }[] = [
  { icon: Rocket, text: "Startup MVP Ready", darkColor: "#34d399", lightColor: "#059669" },
  { icon: Building2, text: "Enterprise Grade", darkColor: "#38bdf8", lightColor: "#0284c7" },
  { icon: ShieldCheck, text: "HR-Vetted Skills", darkColor: "#a78bfa", lightColor: "#7c3aed" },
];

const STATS: {
  icon: LucideIcon;
  value: number;
  suffix: string;
  label: string;
  darkAccent: string;
  lightAccent: string;
}[] = [
    { icon: Rocket, value: 50, suffix: "+", label: "Products for Startups", darkAccent: "#38bdf8", lightAccent: "#0284c7" },
    { icon: Building2, value: 30, suffix: "+", label: "Companies Served", darkAccent: "#818cf8", lightAccent: "#4f46e5" },
    { icon: Briefcase, value: 3, suffix: "+", label: "Years Industry Experience", darkAccent: "#a78bfa", lightAccent: "#7c3aed" },
    { icon: Zap, value: 98, suffix: "%", label: "On-Time Delivery Rate", darkAccent: "#34d399", lightAccent: "#059669" },
  ];

type StackTile = {
  name: string;
  darkColor: string;
  lightColor: string;
  icon: IconType;
  category: string;
};

const STACK_TILES: StackTile[] = [
  { name: "React", darkColor: "#61dafb", lightColor: "#0284c7", icon: SiReact, category: "Core" },
  { name: "Next.js", darkColor: "#f8fafc", lightColor: "#0f172a", icon: SiNextdotjs, category: "Core" },
  { name: "TypeScript", darkColor: "#60a5fa", lightColor: "#2563eb", icon: SiTypescript, category: "Core" },
  { name: "JavaScript", darkColor: "#facc15", lightColor: "#ca8a04", icon: SiJavascript, category: "Core" },
  { name: "Redux", darkColor: "#a78bfa", lightColor: "#7c3aed", icon: SiRedux, category: "Core" },
  { name: "Vite", darkColor: "#818cf8", lightColor: "#4f46e5", icon: SiVite, category: "Core" },
  { name: "HTML5", darkColor: "#fb7185", lightColor: "#e11d48", icon: SiHtml5, category: "UI" },
  { name: "CSS3", darkColor: "#38bdf8", lightColor: "#0284c7", icon: SiCss, category: "UI" },
  { name: "Tailwind", darkColor: "#38bdf8", lightColor: "#0ea5e9", icon: SiTailwindcss, category: "UI" },
  { name: "Framer", darkColor: "#60a5fa", lightColor: "#2563eb", icon: SiFramer, category: "UI" },
  { name: "Figma", darkColor: "#c084fc", lightColor: "#9333ea", icon: SiFigma, category: "UI" },
  { name: "Git", darkColor: "#f97316", lightColor: "#ea580c", icon: SiGit, category: "Tools" },
  { name: "GitHub", darkColor: "#e2e8f0", lightColor: "#1e293b", icon: SiGithub, category: "Tools" },
  { name: "Node.js", darkColor: "#4ade80", lightColor: "#16a34a", icon: SiNodedotjs, category: "Tools" },
  { name: "Firebase", darkColor: "#fbbf24", lightColor: "#d97706", icon: SiFirebase, category: "Tools" },
  { name: "Vercel", darkColor: "#f8fafc", lightColor: "#0f172a", icon: SiVercel, category: "Deploy" },
  { name: "REST API", darkColor: "#94a3b8", lightColor: "#475569", icon: SiNodedotjs, category: "Deploy" },
  { name: "Responsive", darkColor: "#22d3ee", lightColor: "#0891b2", icon: SiHtml5, category: "Deploy" },
];

const STACK_HIGHLIGHTS: { label: string; icon: LucideIcon }[] = [
  { label: "20+ Tools", icon: Zap },
  { label: "Production Ready", icon: CheckCircle2 },
  { label: "Modern Stack", icon: Flame },
];

const FRONTEND_DELIVERABLES = [
  "Landing Pages",
  "Company Sites",
  "SaaS UI",
  "E-Commerce",
  "Dashboards",
  "Portfolios",
];

const OFFERINGS: {
  icon: LucideIcon;
  title: string;
  desc: string;
  darkAccent: string;
  lightAccent: string;
  features: string[];
}[] = [
    { icon: Globe, title: "Website Design", desc: "Modern, responsive layouts", darkAccent: "#38bdf8", lightAccent: "#0284c7", features: ["UI Layout", "Responsive"] },
    { icon: Smartphone, title: "Mobile Apps", desc: "iOS, Android & PWA apps", darkAccent: "#34d399", lightAccent: "#059669", features: ["React Native", "Cross-platform"] },
    { icon: Code2, title: "Web Development", desc: "React & Next.js websites", darkAccent: "#818cf8", lightAccent: "#4f46e5", features: ["React", "Next.js"] },
    { icon: Rocket, title: "MVP Launch", desc: "Startup products fast", darkAccent: "#22d3ee", lightAccent: "#0891b2", features: ["Landing Page", "SaaS UI"] },
    { icon: Palette, title: "UI/UX Design", desc: "Figma, wireframes & prototypes", darkAccent: "#f472b6", lightAccent: "#db2777", features: ["Figma", "Prototypes"] },
    { icon: ShoppingBag, title: "E-Commerce", desc: "Online stores that sell", darkAccent: "#a78bfa", lightAccent: "#7c3aed", features: ["Store UI", "Checkout"] },
    { icon: Briefcase, title: "Full-Time Dev", desc: "Join your dev team", darkAccent: "#fb923c", lightAccent: "#ea580c", features: ["Remote", "3+ Yrs"] },
    { icon: Wrench, title: "Maintenance", desc: "Updates, fixes & support", darkAccent: "#fbbf24", lightAccent: "#d97706", features: ["Bug Fixes", "Updates"] },
  ];

const HIRE_STEPS: { step: string; title: string; desc: string; icon: LucideIcon }[] = [
  { step: "01", title: "Reach Out", desc: "Brief via form or email", icon: Mail },
  { step: "02", title: "Discovery", desc: "Free 30-min strategy call", icon: Phone },
  { step: "03", title: "Proposal", desc: "Timeline + transparent quote", icon: FileText },
  { step: "04", title: "Ship It", desc: "Build, review, deploy live", icon: Rocket },
];

const HIRE_PATHS: {
  icon: LucideIcon;
  label: string;
  tagline: string;
  perks: string[];
  darkAccent: string;
  lightAccent: string;
}[] = [
    { icon: Rocket, label: "Startup", tagline: "MVP & Launch", perks: ["Fast turnaround", "Investor-ready UI"], darkAccent: "#22d3ee", lightAccent: "#0284c7" },
    { icon: Building2, label: "Company", tagline: "Web Products", perks: ["Brand websites", "Client portals"], darkAccent: "#818cf8", lightAccent: "#4f46e5" },
    { icon: Briefcase, label: "Full-Time", tagline: "Join Your Team", perks: ["Remote ready", "Production code"], darkAccent: "#34d399", lightAccent: "#059669" },
  ];

const HIRE_TRUST: { icon: LucideIcon; label: string }[] = [
  { icon: Zap, label: "24hr Reply" },
  { icon: Globe, label: "Remote OK" },
  { icon: Clock, label: "Free Call" },
  { icon: CheckCircle2, label: "On-Time" },
];

function scrollToContact() {
  document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
}

const AUDIENCE_PILLS: { icon: LucideIcon; label: string }[] = [
  { icon: Rocket, label: "Startups" },
  { icon: Building2, label: "Companies" },
  { icon: Briefcase, label: "HR Teams" },
  { icon: Users, label: "Founders" },
];

const SCENES = ["code", "stats", "skills", "services", "cta"] as const;
type SceneKey = (typeof SCENES)[number];

const SCENE_LABELS: Record<SceneKey, string> = {
  code: "Demo",
  stats: "Proof",
  skills: "Stack",
  services: "Offer",
  cta: "Hire",
};

const DURATIONS: Record<SceneKey, number> = {
  code: 6500,
  stats: 4500,
  skills: 7500,
  services: 9000,
  cta: 7500,
};

/* ─── Hooks & utilities ─── */

function useIsMobile() {
  const [isMobile, setIsMobile] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(max-width: 767px)").matches
  );
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return isMobile;
}

function useCountUp(target: number, duration = 1400, active = true) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!active) {
      setCount(0);
      return;
    }
    let frame: number;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setCount(Math.round(eased * target));
      if (p < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [target, duration, active]);
  return count;
}

/* ─── Shared visuals ─── */

function BackgroundEffects({ dark }: { dark: boolean }) {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      <div
        className="absolute -top-16 -left-16 h-48 w-48 rounded-full blur-3xl"
        style={{
          background: dark
            ? "radial-gradient(circle, rgba(0,212,255,0.22) 0%, transparent 70%)"
            : "radial-gradient(circle, rgba(56,189,248,0.24) 0%, transparent 70%)",
        }}
      />
      <div
        className="absolute -bottom-16 -right-14 h-52 w-52 rounded-full blur-3xl"
        style={{
          background: dark
            ? "radial-gradient(circle, rgba(124,58,237,0.24) 0%, transparent 70%)"
            : "radial-gradient(circle, rgba(99,102,241,0.20) 0%, transparent 70%)",
        }}
      />
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-40 w-40 rounded-full blur-3xl"
        style={{
          background: dark
            ? "radial-gradient(circle, rgba(56,189,248,0.10) 0%, transparent 70%)"
            : "radial-gradient(circle, rgba(14,165,233,0.08) 0%, transparent 70%)",
        }}
      />
      <div
        className={dark ? "absolute inset-0 opacity-[0.07]" : "absolute inset-0 opacity-[0.08]"}
        style={{
          backgroundImage: dark
            ? "radial-gradient(rgba(148,163,184,0.65) 1px, transparent 1px)"
            : "radial-gradient(rgba(59,130,246,0.45) 1px, transparent 1px)",
          backgroundSize: "16px 16px",
        }}
      />
    </div>
  );
}

function SceneShell({
  dark,
  children,
  className = "",
}: {
  dark: boolean;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`relative h-full w-full min-h-0 flex flex-col overflow-hidden transition-colors duration-300 ${dark
        ? "bg-gradient-to-br from-[#090D18] via-[#0E1528] to-[#141B34] text-slate-100"
        : "bg-gradient-to-br from-[#F8FAFC] via-[#EFF6FF] to-[#EEF2FF] text-slate-900"
        } ${className}`}
    >
      <BackgroundEffects dark={dark} />
      <div className="relative z-10 h-full w-full min-h-0 flex flex-col overflow-hidden">
        {children}
      </div>
    </div>
  );
}

/* ─── Scenes ─── */

function LivePreview({ dark }: { dark: boolean }) {
  const cardSurface = dark
    ? "bg-gradient-to-b from-[#16213A]/90 to-[#0E1629]/95 border-white/[0.12] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
    : "bg-white border-slate-200/90 shadow-sm";
  const heroSurface = dark
    ? "bg-gradient-to-br from-[#1A2644]/95 via-[#131D36]/95 to-[#0D1426]/95 border-sky-400/20 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]"
    : "bg-gradient-to-br from-sky-50 via-white to-indigo-50 border-sky-200/80 shadow-sm";

  const previews = [
    {
      id: "startup",
      url: "https://startup-mvp.io/preview",
      badge: "Startup MVP",
      content: (
        <div className="w-full h-full flex flex-col justify-between gap-1 md:gap-1.5 p-1 md:p-2 text-left min-h-0">
          <div className={`flex items-center justify-between border-b pb-1 shrink-0 ${dark ? "border-white/10" : "border-slate-200"}`}>
            <span className={`text-[7px] sm:text-[8.5px] md:text-[10px] font-bold font-mono flex items-center gap-1 ${dark ? "text-sky-400" : "text-sky-600"}`}>
              <Zap className="w-2.5 h-2.5" />
              NexusAI
            </span>
            <div className={`flex items-center gap-1.5 text-[5.5px] sm:text-[7px] md:text-[8px] font-medium ${dark ? "text-slate-300" : "text-slate-500"}`}>
              <span>Features</span>
              <span>Pricing</span>
              <span className={`px-1.5 py-0.5 rounded font-semibold border ${dark ? "bg-sky-500/20 text-sky-300 border-sky-400/35" : "bg-sky-50 text-sky-700 border-sky-200"}`}>
                Demo
              </span>
            </div>
          </div>

          <div className={`rounded-lg p-1.5 md:p-2 border border-white/15 shrink-0 ${heroSurface}`}>
            <h4 className={`text-[8px] sm:text-[9.5px] md:text-[11px] font-bold leading-tight tracking-tight ${dark ? "text-white" : "text-slate-900"}`}>
              Next-Gen AI SaaS Platform
            </h4>
            <p className={`text-[5.5px] sm:text-[7px] md:text-[8px] mt-0.5 leading-tight line-clamp-1 ${dark ? "text-slate-300" : "text-slate-600"}`}>
              Build &amp; scale your startup product in record time with typed APIs.
            </p>
            <div className="flex items-center justify-between gap-1.5 mt-1.5">
              <span className={`inline-flex items-center gap-1 text-[5.5px] sm:text-[7px] md:text-[8px] font-bold px-2 py-0.5 rounded ${dark ? "bg-sky-400 text-slate-950" : "bg-sky-600 text-white"}`}>
                Launch App <ArrowUpRight className="w-2.5 h-2.5" />
              </span>
              <span className={`text-[5.5px] sm:text-[7px] md:text-[8px] font-mono font-semibold truncate ${dark ? "text-emerald-400" : "text-emerald-600"}`}>
                14.2k Active Users
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-1.5 shrink-0">
            <div className={`p-1 md:p-1.5 rounded-lg border flex flex-col justify-between ${cardSurface}`}>
              <span className={`text-[5.5px] sm:text-[6.5px] md:text-[7.5px] font-semibold uppercase tracking-wider truncate ${dark ? "text-slate-300" : "text-slate-500"}`}>
                Monthly Revenue
              </span>
              <span className={`text-[8.5px] sm:text-[10.5px] md:text-[12px] font-bold font-mono mt-0.5 ${dark ? "text-emerald-400" : "text-emerald-600"}`}>
                $48,250
              </span>
              <div className={`w-full h-1 rounded-full mt-1 overflow-hidden ${dark ? "bg-white/10" : "bg-slate-200"}`}>
                <div className={`h-full w-[82%] rounded-full ${dark ? "bg-emerald-400" : "bg-emerald-500"}`} />
              </div>
            </div>
            <div className={`p-1 md:p-1.5 rounded-lg border flex flex-col justify-between ${cardSurface}`}>
              <span className={`text-[5.5px] sm:text-[6.5px] md:text-[7.5px] font-semibold uppercase tracking-wider truncate ${dark ? "text-slate-300" : "text-slate-500"}`}>
                Conversion Rate
              </span>
              <span className={`text-[8.5px] sm:text-[10.5px] md:text-[12px] font-bold font-mono mt-0.5 ${dark ? "text-sky-400" : "text-sky-600"}`}>
                14.8%
              </span>
              <div className={`w-full h-1 rounded-full mt-1 overflow-hidden ${dark ? "bg-white/10" : "bg-slate-200"}`}>
                <div className={`h-full w-[88%] rounded-full ${dark ? "bg-sky-400" : "bg-sky-500"}`} />
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: "company",
      url: "https://company-brand.com/app",
      badge: "Company Site",
      content: (
        <div className="w-full h-full flex flex-col justify-between gap-1 md:gap-1.5 p-1 md:p-2 text-left min-h-0">
          <div className={`flex items-center justify-between border-b pb-1 shrink-0 ${dark ? "border-white/10" : "border-slate-200"}`}>
            <span className={`text-[7px] sm:text-[8.5px] md:text-[10px] font-bold font-mono flex items-center gap-1 ${dark ? "text-emerald-400" : "text-emerald-600"}`}>
              <ShoppingBag className="w-2.5 h-2.5" />
              StoreX Brand
            </span>
            <span className={`text-[5.5px] sm:text-[7px] md:text-[8px] font-semibold px-1.5 py-0.5 rounded border ${dark ? "text-emerald-300 bg-emerald-500/20 border-emerald-400/35" : "text-emerald-700 bg-emerald-50 border-emerald-200"}`}>
              Cart (3 items)
            </span>
          </div>

          <div className={`rounded-lg p-1.5 md:p-2 border shrink-0 ${heroSurface}`}>
            <div className="flex items-center justify-between">
              <div>
                <h4 className={`text-[8px] sm:text-[9.5px] md:text-[11px] font-bold leading-tight ${dark ? "text-white" : "text-slate-900"}`}>
                  Premium Tech Gear
                </h4>
                <span className={`text-[5.5px] sm:text-[7px] md:text-[8px] font-mono font-semibold ${dark ? "text-amber-400" : "text-amber-600"}`}>
                  4.9/5 Rating
                </span>
              </div>
              <span className={`text-[9px] sm:text-[11px] md:text-[12.5px] font-bold font-mono ${dark ? "text-emerald-400" : "text-emerald-600"}`}>
                $199
              </span>
            </div>
            <div className="grid grid-cols-2 gap-1.5 mt-1.5">
              <div className={`p-1 md:p-1.5 rounded border text-[5.5px] sm:text-[7px] md:text-[8px] font-medium flex items-center gap-1 truncate ${cardSurface} ${dark ? "text-slate-200" : "text-slate-700"}`}>
                <Headphones className="w-2.5 h-2.5 text-sky-500 shrink-0" />
                <span className="truncate">Headphones</span>
              </div>
              <div className={`p-1 md:p-1.5 rounded border text-[5.5px] sm:text-[7px] md:text-[8px] font-medium flex items-center gap-1 truncate ${cardSurface} ${dark ? "text-slate-200" : "text-slate-700"}`}>
                <Watch className="w-2.5 h-2.5 text-emerald-500 shrink-0" />
                <span className="truncate">Smart Watch</span>
              </div>
            </div>
          </div>

          <div className={`flex items-center justify-between text-[5.5px] sm:text-[7px] md:text-[8px] px-0.5 font-medium shrink-0 ${dark ? "text-slate-300" : "text-slate-600"}`}>
            <span className="inline-flex items-center gap-1"><Zap className="w-2.5 h-2.5 text-amber-500" /> Instant Checkout</span>
            <span className="inline-flex items-center gap-1"><ShieldCheck className="w-2.5 h-2.5 text-emerald-500" /> 2-Yr Warranty</span>
          </div>
        </div>
      ),
    },
    {
      id: "portfolio",
      url: "https://enterprise-app.dev/portal",
      badge: "Enterprise App",
      content: (
        <div className="w-full h-full flex flex-col justify-between gap-1 md:gap-1.5 p-1 md:p-2 text-left min-h-0">
          <div className={`flex items-center justify-between border-b pb-1 shrink-0 ${dark ? "border-white/10" : "border-slate-200"}`}>
            <span className={`text-[7px] sm:text-[8.5px] md:text-[10px] font-bold font-mono flex items-center gap-1 ${dark ? "text-indigo-400" : "text-indigo-600"}`}>
              <Layers className="w-2.5 h-2.5" />
              CodeCraft Portal
            </span>
            <span className={`text-[5.5px] sm:text-[7px] md:text-[8px] font-mono font-semibold px-1.5 py-0.5 rounded border ${dark ? "text-indigo-300 bg-indigo-500/20 border-indigo-400/35" : "text-indigo-700 bg-indigo-50 border-indigo-200"}`}>
              Production Ready
            </span>
          </div>

          <div className={`rounded-lg p-1.5 md:p-2 border shrink-0 ${heroSurface}`}>
            <h4 className={`text-[8px] sm:text-[9.5px] md:text-[11px] font-bold leading-tight ${dark ? "text-white" : "text-slate-900"}`}>
              Engineering Excellence
            </h4>
            <p className={`text-[5.5px] sm:text-[7px] md:text-[8px] mt-0.5 font-medium line-clamp-1 ${dark ? "text-slate-300" : "text-slate-600"}`}>
              High-performance web apps built for startup &amp; enterprise scale.
            </p>
            <div className="grid grid-cols-3 gap-1 mt-1.5 text-center">
              <div className={`p-1 rounded border ${cardSurface}`}>
                <span className={`text-[8px] sm:text-[10px] font-bold block font-mono ${dark ? "text-sky-400" : "text-sky-600"}`}>30+</span>
                <span className={`text-[5px] sm:text-[6.5px] ${dark ? "text-slate-300" : "text-slate-500"}`}>Shipped</span>
              </div>
              <div className={`p-1 rounded border ${cardSurface}`}>
                <span className={`text-[8px] sm:text-[10px] font-bold block font-mono ${dark ? "text-emerald-400" : "text-emerald-600"}`}>100%</span>
                <span className={`text-[5px] sm:text-[6.5px] ${dark ? "text-slate-300" : "text-slate-500"}`}>On-Time</span>
              </div>
              <div className={`p-1 rounded border ${cardSurface}`}>
                <span className={`text-[8px] sm:text-[10px] font-bold block font-mono ${dark ? "text-indigo-400" : "text-indigo-600"}`}>1000+</span>
                <span className={`text-[5px] sm:text-[6.5px] ${dark ? "text-slate-300" : "text-slate-500"}`}>DSA Solved</span>
              </div>
            </div>
          </div>
        </div>
      ),
    },
  ];

  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setIdx((i) => (i + 1) % previews.length), 3200);
    return () => clearInterval(id);
  }, [previews.length]);

  const current = previews[idx];

  return (
    <div
      className={`flex flex-col rounded-xl border overflow-hidden h-full m-1 md:m-2 md:ml-0 min-h-0 ${dark
        ? "bg-[#0B1120]/95 border-white/[0.14] shadow-[0_10px_28px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.08)]"
        : "bg-white border-slate-200/90 shadow-md"
        }`}
    >
      {/* Browser Chrome Bar */}
      <div
        className={`flex items-center gap-1.5 px-2.5 py-1.5 border-b shrink-0 ${dark ? "border-white/[0.08] bg-[#121B30]/95" : "border-slate-200 bg-slate-50"
          }`}
      >
        <div
          className={`flex-1 flex items-center gap-1.5 px-2 py-0.5 rounded-md text-[7px] sm:text-[8px] md:text-[9px] font-mono truncate border ${dark
            ? "bg-[#0F172A]/85 border-white/10 text-slate-200"
            : "bg-white border-slate-200 text-slate-700"
            }`}
        >
          <Lock className="w-2.5 h-2.5 text-emerald-500 shrink-0" />
          <span className="truncate">{current.url}</span>
        </div>
        <span className={`text-[7px] md:text-[8.5px] font-mono font-semibold shrink-0 flex items-center gap-1 ${dark ? "text-emerald-400" : "text-emerald-600"}`}>
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          Live
        </span>
      </div>

      {/* Dynamic Website UI Preview Card */}
      <div className="flex-1 p-1 md:p-1.5 flex flex-col justify-between min-h-0 relative overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.28 }}
            className="w-full h-full flex flex-col justify-between min-h-0"
          >
            {current.content}
          </motion.div>
        </AnimatePresence>

        {/* Carousel Pill Selector */}
        <div className={`flex items-center justify-between border-t pt-1 mt-0.5 px-1.5 shrink-0 ${dark ? "border-white/10" : "border-slate-200"}`}>
          <span className={`text-[6px] sm:text-[7.5px] md:text-[8.5px] font-mono font-medium ${dark ? "text-slate-300" : "text-slate-600"}`}>
            {current.badge}
          </span>
          <div className="flex gap-1">
            {previews.map((p, i) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setIdx(i)}
                aria-label={`Preview ${p.badge}`}
                className={`h-1 md:h-1.5 rounded-full transition-all ${i === idx
                  ? dark
                    ? "w-3.5 md:w-4 bg-sky-400"
                    : "w-3.5 md:w-4 bg-sky-600"
                  : dark
                    ? "w-1 md:w-1.5 bg-white/25 hover:bg-white/45"
                    : "w-1 md:w-1.5 bg-slate-300 hover:bg-slate-400"
                  }`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function CodeScene({ isMobile, active, dark }: { isMobile: boolean; active: boolean; dark: boolean }) {
  const lines = CODE_LINES;
  const [visibleLines, setVisibleLines] = useState(0);
  const [showBadges, setShowBadges] = useState(false);
  const bodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!active) return;
    setVisibleLines(0);
    setShowBadges(false);
    const interval = setInterval(() => {
      setVisibleLines((v) => {
        if (v >= lines.length) {
          clearInterval(interval);
          setTimeout(() => setShowBadges(true), 400);
          return v;
        }
        return v + 1;
      });
    }, isMobile ? 160 : 200);
    return () => clearInterval(interval);
  }, [lines.length, isMobile, active]);

  useEffect(() => {
    if (isMobile && bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
    }
  }, [visibleLines, isMobile]);

  return (
    <SceneShell dark={dark}>
      <div className="h-full w-full flex flex-col min-h-0 overflow-hidden">
        <div
          className={`flex items-center gap-2 px-3 py-1.5 border-b shrink-0 ${dark ? "border-white/[0.08] bg-[#0D1426]/95" : "border-slate-200 bg-white/95"
            }`}
        >
          <Terminal className={`w-3.5 h-3.5 shrink-0 ${dark ? "text-sky-400" : "text-sky-600"}`} />
          <span className={`text-[8px] md:text-[10.5px] font-mono font-semibold truncate flex-1 ${dark ? "text-slate-200" : "text-slate-700"}`}>
            ClientProject.tsx
          </span>
          <span
            className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full border text-[6.5px] md:text-[8.5px] font-semibold shrink-0 ${dark
              ? "bg-emerald-500/15 border-emerald-400/30 text-emerald-300"
              : "bg-emerald-50 border-emerald-200 text-emerald-700"
              }`}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            Client Ready
          </span>
        </div>

        <div className="flex-1 min-h-0 flex flex-row">
          <div
            ref={bodyRef}
            className={`min-h-0 flex-1 overflow-hidden border-r font-mono leading-[1.35] md:leading-[1.68] px-2 md:px-3.5 py-1.5 md:py-2 text-[5.8px] md:text-[10.5px] ${dark ? "border-white/[0.08] bg-[#090E1B]/85" : "border-slate-200 bg-white/85"
              }`}
          >
            <div className={`mb-0.5 md:mb-1 text-[5.5px] md:text-inherit ${dark ? "text-violet-400" : "text-purple-600"}`}>
              import React from &quot;react&quot;;
            </div>
            {lines.slice(0, visibleLines).map((line, i) =>
              isMobile ? (
                <div
                  key={i}
                  className="break-all whitespace-pre-wrap flex gap-1.5"
                  style={{ color: dark ? line.darkColor : line.lightColor }}
                >
                  <span className={`select-none w-3 text-right shrink-0 ${dark ? "text-slate-600" : "text-slate-400"}`}>{i + 1}</span>
                  <span>{line.text}</span>
                </div>
              ) : (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -4 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="break-normal whitespace-pre flex gap-2"
                  style={{ color: dark ? line.darkColor : line.lightColor }}
                >
                  <span className={`select-none w-3.5 text-right shrink-0 ${dark ? "text-slate-600" : "text-slate-400"}`}>{i + 1}</span>
                  <span>{line.text}</span>
                </motion.div>
              )
            )}
            {visibleLines < lines.length && (
              <span className={`inline-block w-[4px] h-[10px] md:w-[5px] md:h-[12px] animate-pulse ${dark ? "bg-sky-400" : "bg-sky-600"}`} />
            )}
          </div>
          <div className="flex-1 min-w-0">
            <LivePreview dark={dark} />
          </div>
        </div>

        <AnimatePresence>
          {showBadges && (
            <motion.div
              initial={isMobile ? false : { opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex flex-wrap gap-1 px-2 py-1 border-t shrink-0 overflow-x-auto max-md:[scrollbar-width:none] ${dark ? "border-white/10 bg-[#162038]/80" : "border-slate-200 bg-slate-50/90"
                }`}
            >
              {BUILD_BADGES.map((b) => {
                const BadgeIcon = b.icon;
                const color = dark ? b.darkColor : b.lightColor;
                return (
                  <span
                    key={b.text}
                    className={`inline-flex items-center gap-1 text-[5.5px] md:text-[7.5px] font-semibold px-1.5 py-0.5 rounded-full border whitespace-nowrap shrink-0 ${dark ? "bg-white/5 border-white/15" : "bg-white border-slate-200 shadow-sm"
                      }`}
                    style={{ color }}
                  >
                    <BadgeIcon className="w-2.5 h-2.5" />
                    {b.text}
                  </span>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>

        <div
          className={`flex items-center justify-between px-2.5 md:px-3 py-1 text-[5.5px] md:text-[8px] font-mono border-t shrink-0 ${dark
            ? "bg-[#162038] border-white/10 text-slate-300"
            : "bg-slate-100 border-slate-200 text-slate-600"
            }`}
        >
          <span className={`inline-flex items-center gap-1 font-semibold ${dark ? "text-sky-400" : "text-sky-600"}`}>
            <Code2 className="w-2.5 h-2.5" /> TypeScript React
          </span>
          <span>Ln {visibleLines}</span>
          <span>UTF-8</span>
        </div>
      </div>
    </SceneShell>
  );
}

function StatCard({
  stat,
  isMobile,
  active,
  index,
  dark,
}: {
  stat: (typeof STATS)[number];
  isMobile: boolean;
  active: boolean;
  index: number;
  dark: boolean;
}) {
  const count = useCountUp(stat.value, 1200 + index * 150, active);
  const display = `${count}${stat.suffix}`;
  const StatIcon = stat.icon;
  const accent = dark ? stat.darkAccent : stat.lightAccent;

  return (
    <motion.div
      initial={isMobile ? false : { opacity: 0, scale: 0.94 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.12 + index * 0.08 }}
      className={`h-full rounded-xl border backdrop-blur-md flex flex-col items-center justify-center text-center p-2 md:p-3 relative overflow-hidden ${dark
        ? "border-white/[0.12] bg-gradient-to-b from-[#16213B]/95 to-[#0D1426]/95 shadow-[0_8px_24px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.1)]"
        : "border-slate-200/90 bg-white/95 shadow-[0_4px_16px_rgba(15,23,42,0.06)]"
        }`}
    >
      <div
        className="absolute inset-x-0 top-0 h-[2px]"
        style={{ background: `linear-gradient(90deg, transparent, ${accent}, transparent)` }}
      />
      <div
        className="absolute -top-6 left-1/2 -translate-x-1/2 w-16 h-16 rounded-full blur-xl opacity-35 pointer-events-none"
        style={{ backgroundColor: accent }}
      />
      <div
        className="relative z-10 w-6 h-6 md:w-8 md:h-8 rounded-lg flex items-center justify-center mb-1 md:mb-1.5 border"
        style={{
          color: accent,
          background: `${accent}18`,
          borderColor: `${accent}45`,
          boxShadow: dark ? `0 0 14px ${accent}25` : undefined,
        }}
      >
        <StatIcon className="w-3 h-3 md:w-4 md:h-4" />
      </div>
      <div className={`relative z-10 text-sm md:text-[22px] font-extrabold leading-none tabular-nums ${dark ? "text-white" : "text-slate-900"}`}>
        {display}
      </div>
      <div className={`relative z-10 text-[5.5px] md:text-[9px] mt-1 font-medium leading-tight ${dark ? "text-slate-300" : "text-slate-600"}`}>
        {stat.label}
      </div>
    </motion.div>
  );
}

function StatsScene({ isMobile, active, dark }: { isMobile: boolean; active: boolean; dark: boolean }) {
  return (
    <SceneShell dark={dark}>
      <div className="h-full w-full flex flex-col items-center justify-between gap-1.5 md:gap-2.5 p-2 md:p-4 min-h-0 overflow-hidden">
        <div className="text-center shrink-0">
          <span
            className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full border text-[6px] md:text-[8.5px] font-semibold tracking-wider uppercase ${dark
              ? "bg-sky-500/15 border-sky-400/30 text-sky-300"
              : "bg-sky-50 border-sky-200 text-sky-700"
              }`}
          >
            <Sparkles className="w-2.5 h-2.5" /> Trusted by Startups &amp; Companies
          </span>
          <h2 className={`font-bold text-[9.5px] md:text-[14px] leading-tight mt-1 ${dark ? "text-white" : "text-slate-900"}`}>
            I Help Teams Ship{" "}
            <span className="bg-gradient-to-r from-sky-500 via-indigo-500 to-emerald-500 bg-clip-text text-transparent">
              Products That Get Hired &amp; Funded
            </span>
          </h2>
        </div>

        <div className="flex flex-wrap gap-1 justify-center shrink-0">
          {AUDIENCE_PILLS.map((pill) => {
            const PillIcon = pill.icon;
            return (
              <span
                key={pill.label}
                className={`inline-flex items-center gap-1 text-[5px] md:text-[7.5px] font-semibold px-1.5 py-0.5 rounded-full border ${dark
                  ? "bg-white/5 border-white/15 text-slate-300"
                  : "bg-white border-slate-200 text-slate-600 shadow-sm"
                  }`}
              >
                <PillIcon className={`w-2 h-2 md:w-2.5 md:h-2.5 ${dark ? "text-sky-400" : "text-sky-600"}`} />
                {pill.label}
              </span>
            );
          })}
        </div>

        <div className="w-full flex-1 min-h-0 grid grid-cols-2 gap-1.5 md:gap-2">
          {STATS.map((s, i) => (
            <StatCard key={s.label} stat={s} isMobile={isMobile} active={active} index={i} dark={dark} />
          ))}
        </div>
      </div>
    </SceneShell>
  );
}

function StackTileCard({
  tile,
  index,
  active,
  isMobile,
  dark,
}: {
  tile: StackTile;
  index: number;
  active: boolean;
  isMobile?: boolean;
  dark: boolean;
}) {
  const Icon = tile.icon;
  const color = dark ? tile.darkColor : tile.lightColor;

  const inner = (
    <>
      <div
        className="flex h-5 w-5 md:h-7 md:w-7 items-center justify-center rounded-lg mb-0.5"
        style={{
          color,
          background: `${color}18`,
          border: `1px solid ${color}42`,
          boxShadow: dark ? `0 0 12px ${color}24` : undefined,
        }}
      >
        <Icon className="text-[9px] md:text-sm" />
      </div>
      <span className={`text-[5px] md:text-[8.5px] font-bold leading-none px-0.5 truncate w-full ${dark ? "text-slate-100" : "text-slate-800"}`}>
        {tile.name}
      </span>
      <span className={`hidden md:block text-[6.5px] mt-0.5 uppercase tracking-wider font-medium ${dark ? "text-slate-400" : "text-slate-500"}`}>
        {tile.category}
      </span>
    </>
  );

  const cls = `h-full w-full min-h-0 flex flex-col items-center justify-center text-center rounded-lg md:rounded-xl border overflow-hidden py-0.5 px-0.5 transition-colors ${dark
    ? "border-white/[0.12] bg-gradient-to-b from-[#16213B]/90 to-[#0E1528]/95 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] hover:border-sky-400/45"
    : "border-slate-200/90 bg-white/95 shadow-sm hover:border-sky-300"
    }`;

  if (isMobile) {
    return <div className={cls}>{inner}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: active ? 1 : 0, scale: active ? 1 : 0.9 }}
      transition={{ delay: 0.06 + index * 0.03, type: "spring", stiffness: 280, damping: 22 }}
      className={cls}
    >
      {inner}
    </motion.div>
  );
}

function SkillsScene({ isMobile, active, dark }: { isMobile: boolean; active: boolean; dark: boolean }) {
  return (
    <SceneShell dark={dark}>
      <div className="h-full w-full flex flex-col items-center justify-between gap-1 md:gap-2 p-2 md:p-3.5 min-h-0 overflow-hidden">
        <div className="text-center shrink-0">
          <span
            className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full border text-[6px] md:text-[8.5px] font-semibold tracking-wider uppercase ${dark
              ? "bg-indigo-500/15 border-indigo-400/30 text-indigo-300"
              : "bg-indigo-50 border-indigo-200 text-indigo-700"
              }`}
          >
            <Cpu className="w-2.5 h-2.5" /> Frontend Developer
          </span>
          <h2 className={`font-bold text-[9.5px] md:text-[14px] leading-tight mt-0.5 ${dark ? "text-white" : "text-slate-900"}`}>
            My{" "}
            <span className="bg-gradient-to-r from-sky-500 to-indigo-500 bg-clip-text text-transparent">
              Tech Stack
            </span>
          </h2>
        </div>

        <div className="flex flex-wrap gap-1 justify-center shrink-0">
          {STACK_HIGHLIGHTS.map((h) => {
            const HighlightIcon = h.icon;
            return (
              <span
                key={h.label}
                className={`inline-flex items-center gap-1 text-[5px] md:text-[7.5px] font-semibold px-1.5 py-0.5 rounded-full border ${dark
                  ? "bg-white/5 border-white/15 text-slate-200"
                  : "bg-white border-slate-200 text-slate-700 shadow-sm"
                  }`}
              >
                <HighlightIcon className={`w-2 h-2 md:w-2.5 md:h-2.5 ${dark ? "text-sky-400" : "text-sky-600"}`} />
                {h.label}
              </span>
            );
          })}
        </div>

        <div className="w-full flex-1 min-h-0 grid grid-cols-6 grid-rows-3 gap-1 md:gap-1.5 auto-rows-fr">
          {STACK_TILES.map((tile, i) => (
            <StackTileCard key={tile.name} tile={tile} index={i} active={active} isMobile={isMobile} dark={dark} />
          ))}
        </div>

        <div className="flex flex-wrap gap-1 justify-center shrink-0 w-full max-md:overflow-hidden max-md:max-h-[14px]">
          {FRONTEND_DELIVERABLES.map((item) => (
            <span
              key={item}
              className={`text-[4.5px] md:text-[7.5px] font-semibold px-1.5 py-0.5 rounded-full border ${dark
                ? "bg-white/5 border-white/15 text-slate-300"
                : "bg-white border-slate-200 text-slate-600 shadow-sm"
                }`}
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </SceneShell>
  );
}

function ServiceCard({
  item,
  index,
  active,
  isMobile,
  dark,
}: {
  item: (typeof OFFERINGS)[number];
  index: number;
  active: boolean;
  isMobile: boolean;
  dark: boolean;
}) {
  const ServiceIcon = item.icon;
  const accent = dark ? item.darkAccent : item.lightAccent;
  const cls = `relative h-full w-full min-h-0 flex flex-col items-center justify-center text-center rounded-lg md:rounded-xl border overflow-hidden p-1.5 md:p-2 transition-colors ${dark
    ? "border-white/[0.12] bg-gradient-to-b from-[#16213B]/95 to-[#0D1426]/95 shadow-[inset_0_1px_0_rgba(255,255,255,0.09)] hover:border-white/30"
    : "border-slate-200/90 bg-white/95 shadow-sm hover:border-sky-300"
    }`;

  const inner = (
    <>
      <div
        className="absolute inset-x-0 top-0 h-[2px]"
        style={{ background: `linear-gradient(90deg, transparent, ${accent}, transparent)` }}
      />
      <div
        className="w-5 h-5 md:w-7 md:h-7 rounded-md md:rounded-lg flex items-center justify-center mb-1 border shrink-0"
        style={{
          color: accent,
          background: `${accent}18`,
          borderColor: `${accent}45`,
          boxShadow: dark ? `0 0 12px ${accent}22` : undefined,
        }}
      >
        <ServiceIcon className="w-2.5 h-2.5 md:w-3.5 md:h-3.5" />
      </div>
      <h3 className={`text-[6px] md:text-[9px] font-bold leading-tight line-clamp-1 ${dark ? "text-white" : "text-slate-900"}`}>
        {item.title}
      </h3>
      <p className={`text-[4.5px] md:text-[7px] mt-0.5 leading-tight line-clamp-1 font-medium ${dark ? "text-slate-300" : "text-slate-600"}`}>
        {item.desc}
      </p>
      <div className="hidden md:flex flex-wrap gap-1 justify-center mt-1.5">
        {item.features.map((f) => (
          <span
            key={f}
            className={`text-[6px] font-medium px-1.5 py-0.5 rounded border leading-none ${dark
              ? "bg-white/5 border-white/15 text-slate-200"
              : "bg-slate-100 border-slate-200 text-slate-700"
              }`}
          >
            {f}
          </span>
        ))}
      </div>
    </>
  );

  if (isMobile) {
    return <div className={cls}>{inner}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: active ? 1 : 0, scale: active ? 1 : 0.92 }}
      transition={{ delay: 0.06 + index * 0.05, type: "spring", stiffness: 260, damping: 22 }}
      className={cls}
    >
      {inner}
    </motion.div>
  );
}

function ServicesScene({ isMobile, active, dark }: { isMobile: boolean; active: boolean; dark: boolean }) {
  return (
    <SceneShell dark={dark}>
      <div className="h-full w-full flex flex-col items-center justify-between gap-1.5 md:gap-2 p-2 md:p-4 min-h-0 overflow-hidden">
        <div className="text-center shrink-0">
          <span
            className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full border text-[6px] md:text-[8.5px] font-semibold tracking-wider uppercase ${dark
              ? "bg-emerald-500/15 border-emerald-400/30 text-emerald-300"
              : "bg-emerald-50 border-emerald-200 text-emerald-700"
              }`}
          >
            <Layers className="w-2.5 h-2.5" /> What I Offer
          </span>
          <h2 className={`font-bold text-[9.5px] md:text-[14px] leading-tight mt-0.5 ${dark ? "text-white" : "text-slate-900"}`}>
            Professional{" "}
            <span className="bg-gradient-to-r from-sky-500 to-emerald-500 bg-clip-text text-transparent">
              Services &amp; Solutions
            </span>
          </h2>
        </div>

        <div className="w-full flex-1 min-h-0 grid grid-cols-4 grid-rows-2 gap-1 md:gap-1.5 auto-rows-fr">
          {OFFERINGS.map((item, i) => (
            <ServiceCard key={item.title} item={item} index={i} active={active} isMobile={isMobile} dark={dark} />
          ))}
        </div>
      </div>
    </SceneShell>
  );
}

function HireStepCard({
  step,
  index,
  active,
  isLast,
  dark,
}: {
  step: (typeof HIRE_STEPS)[number];
  index: number;
  active: boolean;
  isLast?: boolean;
  dark: boolean;
}) {
  const StepIcon = step.icon;
  return (
    <div className="flex flex-1 items-center min-w-0">
      <motion.div
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: active ? 1 : 0, y: active ? 0 : 6 }}
        transition={{ delay: 0.06 + index * 0.06, duration: 0.35 }}
        className="flex flex-col items-center flex-1 min-w-0 gap-1"
      >
        <div className="relative flex items-center justify-center">
          <div
            className={`flex h-5 w-5 md:h-7 md:w-7 items-center justify-center rounded-full border ${dark
              ? "border-sky-400/40 bg-sky-500/15 text-sky-300"
              : "border-sky-200 bg-sky-50 text-sky-600"
              }`}
          >
            <StepIcon className="w-2.5 h-2.5 md:w-3.5 md:h-3.5" />
          </div>
          <span
            className={`absolute -top-1 -right-1 flex h-3 w-3 md:h-3.5 md:w-3.5 items-center justify-center rounded-full text-[5px] md:text-[6.5px] font-bold ${dark ? "bg-sky-400 text-slate-950" : "bg-sky-600 text-white"
              }`}
          >
            {step.step}
          </span>
        </div>
        <span className={`text-[5.8px] md:text-[8.5px] font-bold leading-tight text-center ${dark ? "text-white" : "text-slate-900"}`}>
          {step.title}
        </span>
        <span className={`hidden xl:block text-[6.5px] text-center leading-tight truncate max-w-full ${dark ? "text-slate-300" : "text-slate-600"}`}>
          {step.desc}
        </span>
      </motion.div>
      {!isLast && (
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: active ? 1 : 0 }}
          transition={{ delay: 0.16 + index * 0.06, duration: 0.35 }}
          className={`h-px flex-1 min-w-[8px] md:min-w-[14px] mx-0.5 origin-left ${dark
            ? "bg-gradient-to-r from-sky-400/60 to-indigo-400/30"
            : "bg-gradient-to-r from-sky-400 to-indigo-300"
            }`}
        />
      )}
    </div>
  );
}

function HirePathCard({
  path,
  index,
  active,
  isMobile,
  dark,
}: {
  path: (typeof HIRE_PATHS)[number];
  index: number;
  active: boolean;
  isMobile?: boolean;
  dark: boolean;
}) {
  const PathIcon = path.icon;
  const accent = dark ? path.darkAccent : path.lightAccent;
  const inner = (
    <>
      <div
        className="absolute inset-x-0 top-0 h-[2px]"
        style={{ background: `linear-gradient(90deg, transparent, ${accent}, transparent)` }}
      />
      <div
        className="w-5 h-5 md:w-6 md:h-6 rounded-lg flex items-center justify-center mb-0.5 border"
        style={{
          color: accent,
          background: `${accent}18`,
          borderColor: `${accent}45`,
          boxShadow: dark ? `0 0 10px ${accent}22` : undefined,
        }}
      >
        <PathIcon className="w-2.5 h-2.5 md:w-3 md:h-3" />
      </div>
      <span className={`text-[7px] md:text-[9.5px] font-bold leading-tight ${dark ? "text-white" : "text-slate-900"}`}>
        {path.label}
      </span>
      <span className="text-[5px] md:text-[7px] font-semibold mt-0.5 leading-tight" style={{ color: accent }}>
        {path.tagline}
      </span>
      <div className="hidden md:flex flex-col gap-0 mt-0.5">
        {path.perks.map((perk) => (
          <span key={perk} className={`text-[6px] lg:text-[6.5px] flex items-center gap-0.5 justify-center leading-snug ${dark ? "text-slate-300" : "text-slate-600"}`}>
            <CheckCircle2 className="w-2 h-2 shrink-0" style={{ color: accent }} />
            {perk}
          </span>
        ))}
      </div>
    </>
  );

  const cls = `group relative flex flex-col items-center justify-center text-center rounded-xl border p-1 md:p-1.5 overflow-hidden cursor-pointer transition-all duration-200 ${dark
    ? "border-white/[0.12] bg-gradient-to-b from-[#16213B]/95 to-[#0D1426]/95 shadow-[inset_0_1px_0_rgba(255,255,255,0.09)] hover:border-sky-400/50 hover:from-[#1B2949] hover:to-[#10192F]"
    : "border-slate-200/90 bg-white/95 shadow-sm hover:border-sky-300 hover:bg-sky-50/40"
    }`;

  if (isMobile) {
    return (
      <button type="button" onClick={scrollToContact} className={cls}>
        {inner}
      </button>
    );
  }

  return (
    <motion.button
      type="button"
      onClick={scrollToContact}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: active ? 1 : 0, y: active ? 0 : 8 }}
      transition={{ delay: 0.2 + index * 0.06, type: "spring", stiffness: 260, damping: 22 }}
      className={cls}
    >
      {inner}
    </motion.button>
  );
}

function CtaScene({ isMobile, active, dark }: { isMobile: boolean; active: boolean; dark: boolean }) {
  return (
    <SceneShell dark={dark}>
      <div
        className={`relative h-full w-full flex flex-col gap-1 md:gap-1.5 px-2.5 md:px-4 py-1.5 md:py-2 min-h-0 overflow-hidden justify-between ${
          dark ? "bg-[radial-gradient(ellipse_at_top,rgba(56,189,248,0.08),transparent_60%)]" : ""
        }`}
      >
        {/* Header */}
        <motion.div
          initial={isMobile ? false : { opacity: 0, y: -6 }}
          animate={{ opacity: active ? 1 : 0, y: active ? 0 : -6 }}
          transition={{ duration: 0.35 }}
          className="shrink-0 flex flex-col items-center gap-0.5"
        >
          <div
            className={`inline-flex items-center gap-1 px-2 py-[2px] rounded-full border ${dark
              ? "bg-emerald-500/15 border-emerald-400/35"
              : "bg-emerald-50 border-emerald-200"
              }`}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className={`text-[5.5px] md:text-[7.5px] font-bold uppercase tracking-wider ${dark ? "text-emerald-300" : "text-emerald-700"}`}>
              Open for Projects
            </span>
          </div>
          <h2 className={`font-bold text-[9.5px] md:text-[13px] leading-tight text-center tracking-tight ${dark ? "text-white" : "text-slate-900"}`}>
            Ready to{" "}
            <span className="bg-gradient-to-r from-sky-500 via-indigo-500 to-emerald-500 bg-clip-text text-transparent">
              Work Together?
            </span>
          </h2>
        </motion.div>

        {/* 4-Step Process */}
        <div className="flex items-start justify-between w-full gap-1 shrink-0">
          {HIRE_STEPS.map((s, i) => (
            <HireStepCard key={s.step} step={s} index={i} active={active} isLast={i === HIRE_STEPS.length - 1} dark={dark} />
          ))}
        </div>

        {/* 3 Collaboration Paths */}
        <div className="grid grid-cols-3 gap-1.5 md:gap-2 w-full shrink-0">
          {HIRE_PATHS.map((p, i) => (
            <HirePathCard key={p.label} path={p} index={i} active={active} isMobile={isMobile} dark={dark} />
          ))}
        </div>

        {/* Trust pills */}
        <div className="flex flex-wrap items-center justify-center gap-1 md:gap-2 shrink-0">
          {HIRE_TRUST.map((t) => {
            const TrustIcon = t.icon;
            return (
              <span
                key={t.label}
                className={`inline-flex items-center gap-1 px-1.5 py-[2px] rounded-full border text-[5px] md:text-[7px] font-semibold ${dark
                  ? "bg-white/5 border-white/15 text-slate-300"
                  : "bg-white border-slate-200 text-slate-600 shadow-sm"
                  }`}
              >
                <TrustIcon className={`w-2 h-2 md:w-2.5 md:h-2.5 ${dark ? "text-sky-400" : "text-sky-600"}`} />
                <span>{t.label}</span>
              </span>
            );
          })}
        </div>

        {/* Single-Row CTA Buttons (Fits cleanly with zero scroll) */}
        <div className="shrink-0 grid grid-cols-[1.45fr_1fr_1fr] gap-1.5 pt-0.5">
          <button
            type="button"
            onClick={scrollToContact}
            className={`inline-flex items-center justify-center gap-1 rounded-lg py-1 md:py-1.5 font-bold text-[6.5px] md:text-[9px] uppercase tracking-wide whitespace-nowrap transition-all cursor-pointer ${dark
              ? "text-slate-950 bg-gradient-to-r from-[#00D4FF] via-[#38BDF8] to-[#818CF8] hover:brightness-110 shadow-[0_4px_14px_rgba(56,189,248,0.28)]"
              : "text-white bg-gradient-to-r from-sky-600 to-indigo-600 hover:brightness-110 shadow-sm"
              }`}
          >
            <span>Start Project</span>
            <ArrowUpRight className="w-2.5 h-2.5 md:w-3 md:h-3 shrink-0" />
          </button>
          <button
            type="button"
            onClick={scrollToContact}
            className={`inline-flex items-center justify-center gap-1 text-[6px] md:text-[8px] font-bold py-1 md:py-1.5 rounded-lg border whitespace-nowrap transition-colors cursor-pointer ${dark
              ? "text-slate-200 bg-white/[0.06] border-white/15 hover:bg-white/10"
              : "text-slate-700 bg-white border-slate-200 hover:bg-slate-50 shadow-sm"
              }`}
          >
            <Mail className="w-2 h-2 md:w-2.5 md:h-2.5 shrink-0" />
            <span>Contact</span>
          </button>
          <button
            type="button"
            onClick={scrollToContact}
            className={`inline-flex items-center justify-center gap-1 text-[6px] md:text-[8px] font-bold py-1 md:py-1.5 rounded-lg border whitespace-nowrap transition-colors cursor-pointer ${dark
              ? "text-emerald-300 bg-emerald-500/15 border-emerald-400/35 hover:bg-emerald-500/25"
              : "text-emerald-700 bg-emerald-50 border-emerald-200 hover:bg-emerald-100"
              }`}
          >
            <Zap className="w-2 h-2 md:w-2.5 md:h-2.5 shrink-0" />
            <span>Hire Now</span>
          </button>
        </div>
      </div>
    </SceneShell>
  );
}

/* ─── Main Component ─── */

interface LaptopScreenProps {
  speechFinished?: boolean;
}

export default function LaptopScreen({ speechFinished = false }: LaptopScreenProps) {
  const { dark } = useTheme();
  const isMobile = useIsMobile();

  const [hasSpeechTriggered, setHasSpeechTriggered] = useState(false);
  const [isPlayingVideos, setIsPlayingVideos] = useState(false);
  const [videoIndex, setVideoIndex] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);

  const [sceneIdx, setSceneIdx] = useState(0);
  const [direction, setDirection] = useState(1);

  const scene = SCENES[sceneIdx];

  // Start intro videos automatically once welcome speech finishes
  useEffect(() => {
    if (speechFinished && !hasSpeechTriggered) {
      setHasSpeechTriggered(true);
      setIsPlayingVideos(true);
      setVideoIndex(0);
    }
  }, [speechFinished, hasSpeechTriggered]);

  // Instantly play current video and pause/preload others for zero-lag switching
  useEffect(() => {
    if (!isPlayingVideos) return;
    INTRO_VIDEOS.forEach((_, idx) => {
      const v = videoRefs.current[idx];
      if (!v) return;
      v.muted = isMuted;
      if (idx === videoIndex) {
        v.currentTime = 0;
        const playPromise = v.play();
        if (playPromise !== undefined) {
          playPromise.catch(() => {
            setIsMuted(true);
            v.muted = true;
            v.play().catch(() => { });
          });
        }
      } else {
        v.pause();
      }
    });
  }, [videoIndex, isPlayingVideos, isMuted]);

  // Auto transition scenes ONLY when not playing intro videos
  useEffect(() => {
    if (isPlayingVideos) return;
    const timer = setTimeout(() => {
      setDirection(1);
      setSceneIdx((i) => (i + 1) % SCENES.length);
    }, DURATIONS[scene]);
    return () => clearTimeout(timer);
  }, [scene, isPlayingVideos]);

  const handleNextVideo = () => {
    if (videoIndex < INTRO_VIDEOS.length - 1) {
      setVideoIndex((prev) => prev + 1);
    } else {
      setIsPlayingVideos(false);
    }
  };

  const skipVideos = () => {
    setIsPlayingVideos(false);
  };

  const replayVideos = () => {
    setVideoIndex(0);
    setIsPlayingVideos(true);
  };

  const goToScene = (index: number) => {
    setDirection(index >= sceneIdx ? 1 : -1);
    setSceneIdx(index);
  };

  const renderScene = () => {
    const active = true;
    switch (scene) {
      case "code":
        return <CodeScene isMobile={isMobile} active={active} dark={dark} />;
      case "stats":
        return <StatsScene isMobile={isMobile} active={active} dark={dark} />;
      case "skills":
        return <SkillsScene isMobile={isMobile} active={active} dark={dark} />;
      case "services":
        return <ServicesScene isMobile={isMobile} active={active} dark={dark} />;
      case "cta":
        return <CtaScene isMobile={isMobile} active={active} dark={dark} />;
      default:
        return null;
    }
  };

  // Intro video player — full-bleed edge-to-edge with floating overlay controls
  if (isPlayingVideos && INTRO_VIDEOS.length > 0) {
    return (
      <div className="relative w-full h-full min-h-0 bg-black overflow-hidden select-none">
        {/* Full-bleed Video Layer (no top/bottom/side bars or padding) */}
        {INTRO_VIDEOS.map((src, idx) => (
          <video
            key={src}
            ref={(el) => {
              videoRefs.current[idx] = el;
            }}
            src={src}
            preload="auto"
            muted={isMuted}
            playsInline
            onEnded={() => {
              if (idx === videoIndex) handleNextVideo();
            }}
            onError={() => {
              if (idx === videoIndex) handleNextVideo();
            }}
            className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-150 ${idx === videoIndex ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
              }`}
          />
        ))}

        {/* Floating Top Controls Overlay (directly over the video) */}
        <div className="absolute inset-x-0 top-0 z-20 flex items-center justify-between px-2 pt-2 pb-4 md:px-3.5 md:pt-2.5 md:pb-6 bg-gradient-to-b from-black/65 via-black/25 to-transparent pointer-events-none">
          <div className="flex items-center gap-1.5 rounded-full bg-black/50 backdrop-blur-sm border border-white/15 px-2 py-0.5 md:px-2.5 md:py-1 pointer-events-auto">
            <span className="flex h-1.5 w-1.5 md:h-2 md:w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-1.5 w-1.5 md:h-2 md:w-2 bg-sky-500" />
            </span>
            <span className="text-[8.5px] sm:text-[9.5px] md:text-[11px] font-semibold text-white font-mono tracking-wide whitespace-nowrap">
              Intro {videoIndex + 1}/{INTRO_VIDEOS.length}
            </span>
          </div>

          <div className="flex items-center gap-1 sm:gap-1.5 pointer-events-auto">
            <button
              type="button"
              onClick={() => setIsMuted(!isMuted)}
              className="flex items-center gap-1 px-2 py-0.5 md:px-2.5 md:py-1 rounded-full bg-black/50 hover:bg-black/75 backdrop-blur-sm border border-white/15 text-white text-[8.5px] sm:text-[9px] md:text-[10px] font-medium whitespace-nowrap transition-colors cursor-pointer"
              title={isMuted ? "Unmute sound" : "Mute sound"}
            >
              {isMuted ? (
                <FaVolumeMute className="text-rose-400 text-[9px]" />
              ) : (
                <FaVolumeUp className="text-emerald-400 text-[9px]" />
              )}
              <span>{isMuted ? "Muted" : "Sound On"}</span>
            </button>
            <button
              type="button"
              onClick={skipVideos}
              className="flex items-center gap-1 px-2 py-0.5 md:px-3 md:py-1 rounded-full bg-sky-500 hover:bg-sky-400 text-slate-950 text-[8.5px] sm:text-[9px] md:text-[10px] font-bold shadow-md whitespace-nowrap transition-colors cursor-pointer"
            >
              <span>Skip</span>
              <FaForward className="text-[7px] md:text-[8px]" />
            </button>
          </div>
        </div>

        {/* Floating Bottom Video Progress Dots (directly over the video) */}
        <div className="absolute inset-x-0 bottom-0 z-20 flex items-center justify-center gap-1.5 pb-1.5 pt-3.5 md:pb-2 md:pt-5 bg-gradient-to-t from-black/60 via-black/20 to-transparent pointer-events-none">
          {INTRO_VIDEOS.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setVideoIndex(idx)}
              aria-label={`Play intro video ${idx + 1}`}
              className="focus:outline-none py-1 cursor-pointer pointer-events-auto"
            >
              <div
                className={`h-1 rounded-full transition-all duration-300 ${idx === videoIndex
                  ? "w-6 md:w-8 bg-sky-400 shadow-[0_0_8px_rgba(56,189,248,0.85)]"
                  : idx < videoIndex
                    ? "w-2.5 md:w-3 bg-white/75"
                    : "w-2.5 md:w-3 bg-white/35 hover:bg-white/60"
                  }`}
              />
            </button>
          ))}
        </div>
      </div>
    );
  }

  // Theme-aware dynamic laptop screen presentation
  return (
    <div
      className={`relative w-full h-full min-h-0 flex flex-col overflow-hidden touch-manipulation select-none ring-1 ring-inset transition-colors duration-300 ${dark
        ? "bg-[#0F172A] ring-white/10"
        : "bg-[#F8FAFC] ring-slate-200/80"
        }`}
    >
      {/* Scene area */}
      <div className="relative flex-1 min-h-0 w-full overflow-hidden">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={scene}
            custom={direction}
            variants={{
              enter: (d: number) => ({ opacity: 0, x: d * 32, scale: 0.98 }),
              center: { opacity: 1, x: 0, scale: 1 },
              exit: (d: number) => ({ opacity: 0, x: d * -32, scale: 0.98 }),
            }}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.32, ease: [0.32, 0.72, 0, 1] }}
            className="h-full w-full"
          >
            {renderScene()}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Interactive bottom navigation bar */}
      <div
        className={`shrink-0 flex items-center justify-between gap-2 px-3 py-1.5 border-t transition-colors duration-300 ${dark
          ? "bg-[#0D1426] border-white/[0.08]"
          : "bg-white border-slate-200"
          }`}
      >
        <button
          type="button"
          onClick={replayVideos}
          className={`flex items-center gap-1.5 px-2 py-0.5 rounded-md text-[7px] md:text-[9.5px] font-semibold transition-colors ${dark
            ? "bg-sky-500/10 text-sky-400 hover:bg-sky-500/20"
            : "bg-sky-50 text-sky-600 hover:bg-sky-100"
            }`}
          title="Replay intro videos"
        >
          <FaPlay className="text-[6px] md:text-[7.5px]" />
          <span>Intro Video</span>
        </button>

        <div className="flex items-center gap-1">
          {SCENES.map((key, i) => {
            const isActive = sceneIdx === i;
            return (
              <button
                key={key}
                type="button"
                onClick={() => goToScene(i)}
                aria-label={SCENE_LABELS[key]}
                className={`px-1.5 md:px-2.5 py-0.5 rounded-full text-[6.5px] md:text-[9px] font-semibold transition-all cursor-pointer ${isActive
                  ? dark
                    ? "bg-sky-400 text-slate-950 shadow-[0_0_10px_rgba(56,189,248,0.45)]"
                    : "bg-sky-600 text-white shadow-sm"
                  : dark
                    ? "text-slate-400 hover:text-slate-200 hover:bg-white/5"
                    : "text-slate-500 hover:text-slate-800 hover:bg-slate-100"
                  }`}
              >
                {SCENE_LABELS[key]}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
