import { AnimatePresence, motion } from 'framer-motion';

const FIREWORK_BURSTS = [
  { id: 'fw-1', left: '12%', top: '22%', scale: 1.05, delay: 0.0, ringColor: '#F59E0B', palette: ['#F59E0B', '#EF4444', '#FDE047', '#FB923C'] },
  { id: 'fw-2', left: '29%', top: '42%', scale: 0.95, delay: 0.16, ringColor: '#0EA5E9', palette: ['#00D4FF', '#3B82F6', '#A855F7', '#FDE047'] },
  { id: 'fw-3', left: '50%', top: '18%', scale: 1.15, delay: 0.08, ringColor: '#EC4899', palette: ['#F472B6', '#EC4899', '#A855F7', '#FACC15'] },
  { id: 'fw-4', left: '72%', top: '34%', scale: 1.05, delay: 0.24, ringColor: '#10B981', palette: ['#22C55E', '#10B981', '#00D4FF', '#FDE047'] },
  { id: 'fw-5', left: '88%', top: '24%', scale: 1.1, delay: 0.12, ringColor: '#F97316', palette: ['#FB923C', '#FACC15', '#F43F5E', '#38BDF8'] },
  { id: 'fw-6', left: '20%', top: '66%', scale: 0.9, delay: 0.28, ringColor: '#8B5CF6', palette: ['#A855F7', '#F472B6', '#38BDF8', '#FDE047'] },
  { id: 'fw-7', left: '83%', top: '64%', scale: 1.08, delay: 0.05, ringColor: '#EAB308', palette: ['#FACC15', '#22C55E', '#EC4899', '#00D4FF'] },
];

const BURST_RAYS = Array.from({ length: 20 }, (_, i) => {
  const angle = (i * 360) / 20;
  const rad = (angle * Math.PI) / 180;
  const dist = i % 2 === 0 ? 112 : 76;
  return {
    angle,
    dx: Math.round(Math.cos(rad) * dist),
    dy: Math.round(Math.sin(rad) * dist),
    isMajor: i % 2 === 0,
  };
});

/**
 * Lightweight, thin-filament fireworks burst overlay.
 * When `loop={false}`, plays strictly one single burst cycle and fades out.
 */
export default function FireworksCelebration({ dark, active, loop = true, zIndexClass = 'z-40' }) {
  const repeatCount = loop ? Infinity : 0;
  const repeatDelay = 0.45;

  return (
    <AnimatePresence>
      {active && (
        <motion.div
          key="fireworks-celebration"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className={`pointer-events-none absolute inset-0 overflow-hidden ${zIndexClass}`}
          aria-hidden="true"
        >
          {FIREWORK_BURSTS.map((burst) => (
            <div
              key={burst.id}
              style={{ left: burst.left, top: burst.top, transform: `scale(${burst.scale})` }}
              className="absolute -translate-x-1/2 -translate-y-1/2"
            >
              {/* Crisp flash core */}
              <motion.span
                initial={{ scale: 0, opacity: 0.95 }}
                animate={{ scale: [0, 1.45, 0], opacity: [0, 0.95, 0] }}
                transition={{
                  duration: 0.65,
                  delay: burst.delay,
                  repeat: repeatCount,
                  repeatDelay: 0.85,
                  ease: 'easeOut',
                }}
                style={{
                  backgroundColor: burst.palette[0],
                  boxShadow: dark ? `0 0 14px 3px ${burst.palette[0]}` : `0 0 8px 2px ${burst.palette[0]}`,
                }}
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full"
              />

              {/* Balanced 1.5px shockwave ring */}
              <motion.span
                initial={{ scale: 0.15, opacity: 0.8 }}
                animate={{ scale: [0.15, 2.05], opacity: [0.8, 0] }}
                transition={{
                  duration: 0.95,
                  delay: burst.delay,
                  repeat: repeatCount,
                  repeatDelay: 0.55,
                  ease: 'easeOut',
                }}
                style={{ borderColor: burst.ringColor }}
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 sm:w-32 sm:h-32 rounded-full border-[1.5px]"
              />

              {/* 20 Medium-Crisp Tapered Cracker Streaks */}
              {BURST_RAYS.map((ray, rIdx) => {
                const color = burst.palette[rIdx % burst.palette.length];
                return (
                  <motion.span
                    key={rIdx}
                    initial={{ x: 0, y: 0, scaleY: 0.35, opacity: 0 }}
                    animate={{
                      x: [0, ray.dx * 0.72, ray.dx],
                      y: [0, ray.dy * 0.72, ray.dy + 16],
                      scaleY: [0.35, 1.15, 0.25],
                      opacity: [0, 1, 0.9, 0],
                    }}
                    transition={{
                      duration: 1.05,
                      delay: burst.delay + (rIdx % 3) * 0.02,
                      repeat: repeatCount,
                      repeatDelay,
                      ease: 'easeOut',
                    }}
                    style={{
                      width: ray.isMajor ? 3 : 2,
                      height: ray.isMajor ? 22 : 14,
                      background: `linear-gradient(to bottom, ${color} 0%, ${color}CC 55%, transparent 100%)`,
                      boxShadow: dark ? `0 0 8px 1px ${color}99` : `0 0 5px ${color}88`,
                      rotate: `${ray.angle + 90}deg`,
                    }}
                    className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full"
                  />
                );
              })}
            </div>
          ))}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
