import { motion } from 'framer-motion';
import { FaQuoteLeft } from 'react-icons/fa';
import { useTheme } from '../ThemeContext';

const testimonials = [
  {
    name: 'Alice Johnson',
    role: 'CTO @ TechNova',
    initials: 'AJ',
    bgColor: '#00D4FF',
    lightBgColor: '#0284C7',
    text: 'Abhishek is an exceptional developer who brings both technical excellence and creative problem solving to every project. His ability to build intuitive, scalable web applications is outstanding.',
  },
  {
    name: 'Marcus Lee',
    role: 'Founder @ NeonLabs',
    initials: 'ML',
    bgColor: '#9B59FF',
    lightBgColor: '#7C3AED',
    text: 'Working with Abhishek was a game-changer for our platform. He engineered our application from scratch with incredible speed, crisp design execution, and top-tier code architecture.',
  },
  {
    name: 'Sophia Chen',
    role: 'Design Director @ Flow Studio',
    initials: 'SC',
    bgColor: '#FF6EC7',
    lightBgColor: '#C026D3',
    text: 'Abhishek bridges UI design and complex frontend logic seamlessly. He implemented our interactive 3D scenes and animations flawlessly while optimizing performance across mobile and desktop.',
  },
  {
    name: 'Daniel Martinez',
    role: 'Product Lead @ QuantumX',
    initials: 'DM',
    bgColor: '#00E5A0',
    lightBgColor: '#059669',
    text: 'His code quality, communication, and architecture choices were exemplary. Abhishek consistently delivers ahead of schedule, with clean, reusable, and thoroughly tested code.',
  },
];

export default function Testimonials() {
  const { dark } = useTheme();

  const subtext = dark ? 'text-slate-400' : 'text-slate-600';
  const heading = dark ? 'text-white' : 'text-slate-900';

  return (
    <section
      id="testimonials"
      className={`py-20 px-4 transition-colors duration-300 ${
        dark ? 'bg-[#0E131F]' : 'bg-[#F4F6FB]'
      }`}
    >
      <div className="max-w-container mx-auto px-4 md:px-6 2xl:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold font-inter tracking-tight">
            <span className={heading}>Client </span>
            <span className="gradient-text-cyan-purple">Testimonials</span>
          </h2>
          <p className={`mt-3 max-w-xl mx-auto text-sm sm:text-base font-inter ${subtext}`}>
            Feedback from engineering leads, startup founders, and design directors.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {testimonials.map((t, i) => {
            const avatarBg = dark ? t.bgColor : t.lightBgColor;

            return (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className={`rounded-2xl p-6 border transition-colors duration-200 ${
                  dark
                    ? 'bg-[#121826] border-white/10 hover:border-white/20'
                    : 'bg-white border-slate-200 hover:border-slate-300 shadow-sm'
                }`}
              >
                <FaQuoteLeft
                  className={`text-xl mb-4 ${dark ? 'text-sky-400/50' : 'text-sky-600/40'}`}
                />

                <p className={`text-sm sm:text-base leading-relaxed mb-6 font-inter ${dark ? 'text-slate-300' : 'text-slate-700'}`}>
                  {t.text}
                </p>

                <div className="flex items-center gap-3">
                  <div
                    className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                      dark ? 'text-slate-950' : 'text-white'
                    }`}
                    style={{ background: avatarBg }}
                  >
                    {t.initials}
                  </div>
                  <div>
                    <p className={`font-semibold text-sm ${heading}`}>{t.name}</p>
                    <p className={`text-xs ${subtext}`}>{t.role}</p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
