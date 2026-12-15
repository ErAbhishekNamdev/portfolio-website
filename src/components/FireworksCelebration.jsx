import { AnimatePresence, motion } from 'framer-motion';

const CONFETTI_COLORS = ['#10B981', '#F59E0B', '#3B82F6', '#34D399', '#FBBF24', '#60A5FA'];

const CONFETTI_PIECES = Array.from({ length: 48 }, (_, i) => {
  const left = ((i * 23) % 96) + 2;
  const startTop = ((i * 11) % 18) - 6;
  const dx = ((i % 7) - 3) * 28;
  const dy = 240 + (i % 5) * 70;
  const rotate = ((i % 2 === 0 ? 1 : -1) * (180 + (i % 4) * 90));
  const size = 7 + (i % 4) * 2;
  const delay = (i % 8) * 0.05;
  const duration = 1.6 + (i % 4) * 0.25;
  const color = CONFETTI_COLORS[i % CONFETTI_COLORS.length];

  return { id: `cf-${i}`, left, startTop, dx, dy, rotate, size, delay, duration, color };
});

/**
 * Clean W3Schools-style falling square confetti celebration overlay.
 * When `loop={false}`, plays one confetti shower and fades out.
 */
export default function FireworksCelebration({ active, loop = true, zIndexClass = 'z-40' }) {
  const repeatCount = loop ? Infinity : 0;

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
          {CONFETTI_PIECES.map((p) => (
            <motion.span
              key={p.id}
              initial={{ x: 0, y: 0, rotate: 0, opacity: 0, scale: 0.6 }}
              animate={{
                x: [0, p.dx * 0.5, p.dx],
                y: [0, -24, p.dy],
                rotate: [0, p.rotate * 0.5, p.rotate],
                opacity: [0, 1, 1, 0],
                scale: [0.6, 1, 1, 0.85],
              }}
              transition={{
                duration: p.duration,
                delay: p.delay,
                repeat: repeatCount,
                repeatDelay: 0.4,
                ease: 'easeOut',
              }}
              style={{
                left: `${p.left}%`,
                top: `${p.startTop}%`,
                width: `${p.size}px`,
                height: `${p.size}px`,
                backgroundColor: p.color,
              }}
              className="absolute rounded-[2px]"
            />
          ))}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
