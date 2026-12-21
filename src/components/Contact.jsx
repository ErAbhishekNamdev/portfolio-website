import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaTwitter, FaWhatsapp, FaEnvelope, FaMapMarkerAlt, FaPaperPlane, FaPhoneAlt } from 'react-icons/fa';
import { useTheme } from '../ThemeContext';
import naukriIcon from '../assets/image copy 2.png';

const SOCIALS = [
  { icon: <FaGithub />, href: 'https://github.com/ErAbhishekNamdev', label: 'GitHub', bg: '#1c1c1e', border: 'rgba(255,255,255,0.15)', hoverBorder: 'rgba(255,255,255,0.4)', glow: 'rgba(255,255,255,0.18)' },
  { icon: <FaLinkedin />, href: 'https://www.linkedin.com/in/abhishek-namdev-software-engineer/', label: 'LinkedIn', bg: '#0A66C2', border: 'rgba(10,102,194,0.5)', hoverBorder: 'rgba(10,102,194,0.9)', glow: 'rgba(10,102,194,0.45)' },
  { icon: <FaTwitter />, href: 'https://x.com/Abhishekna78501', label: 'Twitter / X', bg: '#1DA1F2', border: 'rgba(29,161,242,0.45)', hoverBorder: 'rgba(29,161,242,0.9)', glow: 'rgba(29,161,242,0.45)' },
  { icon: <FaWhatsapp />, href: 'https://wa.me/917024073871', label: 'WhatsApp', bg: '#25D366', border: 'rgba(37,211,102,0.45)', hoverBorder: 'rgba(37,211,102,0.9)', glow: 'rgba(37,211,102,0.45)' },
  { icon: <FaEnvelope />, href: 'mailto:abhisheknamdev9171@gmail.com', label: 'Email', bg: '#EA4335', border: 'rgba(234,67,53,0.45)', hoverBorder: 'rgba(234,67,53,0.9)', glow: 'rgba(234,67,53,0.45)' },
  { icon: <img src={naukriIcon} alt="Naukri" className="w-full h-full object-cover rounded-xl" />, href: 'https://www.naukri.com/mnjuser/profile', label: 'Naukri', bg: 'transparent', border: 'rgba(37,99,235,0.4)', hoverBorder: 'rgba(37,99,235,0.9)', glow: 'rgba(37,99,235,0.5)', isImage: true },
];

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');
  const { dark } = useTheme();

  async function handleContactSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setError('');
    const formData = new FormData(e.target);
    formData.append('access_key', 'ab110ab7-2adf-4524-8baa-91916758c32c');
    formData.append('subject', '📩 New Contact Message — Portfolio');
    formData.append('from_name', 'Portfolio Contact Form');

    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData,
      });
      const data = await res.json();
      if (data.success) {
        setSuccess(true);
        setForm({ name: '', email: '', message: '' });
        e.target.reset();
        setTimeout(() => {
          setSuccess(false);
        }, 4000);
      } else {
        setError(data.message || 'Something went wrong. Please try again.');
      }
    } catch {
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  const heading = dark ? 'text-white' : 'text-slate-900';
  const subtext = dark ? 'text-slate-400' : 'text-slate-600';
  const cardBg = dark ? 'glass-card border-white/10' : 'bg-white border-slate-200/90 shadow-md shadow-slate-200/40';
  const inputBg = dark
    ? 'bg-[#121824]/90 border-white/15 text-slate-100 placeholder-slate-500 focus:border-[#00D4FF] focus:ring-1 focus:ring-[#00D4FF]'
    : 'bg-slate-100/90 border-slate-300 text-slate-900 placeholder-slate-500 focus:border-[#0284C7] focus:ring-1 focus:ring-[#0284C7]';

  return (
    <section id="contact" className={`py-24 relative overflow-hidden transition-colors duration-300 ${dark ? 'bg-[#0A0D14]' : 'bg-[#F4F6FB]'}`}>
      {/* Background Ambient Glows (pure radial gradients) */}
      <div className="absolute -top-12 -right-12 w-[520px] h-[520px] rounded-full pointer-events-none" style={{ background: dark ? 'radial-gradient(circle, rgba(0,212,255,0.08) 0%, transparent 68%)' : 'radial-gradient(circle, rgba(2,132,199,0.09) 0%, transparent 68%)' }} />
      <div className="absolute -bottom-12 -left-12 w-[520px] h-[520px] rounded-full pointer-events-none" style={{ background: dark ? 'radial-gradient(circle, rgba(155,89,255,0.08) 0%, transparent 68%)' : 'radial-gradient(circle, rgba(124,58,237,0.09) 0%, transparent 68%)' }} />

      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] 2xl:text-5xl font-bold mt-2 font-inter tracking-tight leading-[1.15]">
            <span className={heading}>Let's </span>
            <span className="gradient-text-cyan-purple">Connect</span>
          </h2>
          <p className={`mt-3 max-w-2xl mx-auto text-sm sm:text-base 2xl:text-lg font-inter font-medium leading-relaxed ${subtext}`}>Have a project in mind, an open role, or want to collaborate? Send a message and let's talk.</p>
        </div>

        <div className="grid lg:grid-cols-2 items-stretch gap-8 lg:gap-10 2xl:gap-16">
          {/* Info Side */}
          <div className="flex h-full flex-col gap-5">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 flex-1">
              <a
                href="mailto:abhisheknamdev9171@gmail.com"
                className={`flex h-full lg:col-span-7 min-w-0 items-center gap-3.5 rounded-2xl border p-5 card-glow transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-400/50 ${cardBg}`}
              >
                <div className={`w-11 h-11 rounded-2xl flex items-center justify-center text-lg shrink-0 ${dark ? 'bg-[#00D4FF]/15 text-[#00D4FF]' : 'bg-[#0284C7]/15 text-[#0284C7]'
                  }`}>
                  <FaEnvelope />
                </div>
                <div className="min-w-0">
                  <p className={`font-bold text-sm leading-tight ${heading}`}>Email</p>
                  <p className={`mt-1 text-[13px] whitespace-nowrap truncate ${subtext}`}>
                    abhisheknamdev9171@gmail.com
                  </p>
                </div>
              </a>

              {/* Phone — visible on laptop & desktop only */}
              <a
                href="tel:+917024073871"
                className={`hidden lg:flex h-full lg:col-span-5 min-w-0 items-center gap-3.5 rounded-2xl border p-5 card-glow transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-400/50 ${cardBg}`}
              >
                <div className={`w-11 h-11 rounded-2xl flex items-center justify-center text-lg shrink-0 ${dark ? 'bg-emerald-500/15 text-emerald-400' : 'bg-emerald-500/15 text-emerald-600'
                  }`}>
                  <FaPhoneAlt />
                </div>
                <div className="min-w-0">
                  <p className={`font-bold text-sm leading-tight ${heading}`}>Phone</p>
                  <p className={`mt-1 text-[13px] whitespace-nowrap ${subtext}`}>
                    +91 7024073871
                  </p>
                </div>
              </a>
            </div>

            <div className={`flex flex-1 items-center gap-4 rounded-2xl p-6 border card-glow ${cardBg}`}>
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-xl shrink-0 ${dark ? 'bg-[#9B59FF]/15 text-[#9B59FF]' : 'bg-[#7C3AED]/15 text-[#7C3AED]'
                }`}>
                <FaMapMarkerAlt />
              </div>
              <div>
                <p className={`font-bold text-sm ${heading}`}>Location</p>
                <p className={`text-sm ${subtext}`}>Bhopal, Madhya Pradesh, India</p>
              </div>
            </div>

            <div className={`flex flex-1 flex-col justify-center rounded-2xl p-6 border card-glow ${cardBg}`}>
              <p className={`font-bold text-sm mb-4 ${heading}`}>Connect on Social Media</p>
              <div
                className="flex w-full flex-nowrap items-center justify-between gap-1.5 sm:justify-start sm:gap-3.5 2xl:gap-5 perspective-[1000px]"
              >
                {SOCIALS.map((s, i) => (
                  <motion.a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={s.label}
                    title={s.label}
                    whileHover={{ y: -8, scale: 1.2 }}
                    whileTap={{ scale: 0.9 }}
                    className="group relative flex h-9 w-9 shrink-0 sm:h-11 sm:w-11 xl:h-12 xl:w-12 2xl:h-15 2xl:w-15 items-center justify-center rounded-xl sm:rounded-2xl text-[16px] sm:text-[20px] xl:text-[22px] 2xl:text-[26px] text-white border transition-all duration-300 transform-gpu shadow-lg"
                    style={{ background: s.bg, borderColor: s.border, boxShadow: `0 6px 18px ${s.glow}` }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = s.hoverBorder;
                      e.currentTarget.style.boxShadow = `0 0 32px ${s.glow},0 12px 28px ${s.glow}`;
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = s.border;
                      e.currentTarget.style.boxShadow = `0 6px 18px ${s.glow}`;
                    }}
                  >
                    <span
                      className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-all duration-300 scale-90 group-hover:scale-130"
                      style={{ boxShadow: `0 0 28px ${s.glow}` }}
                    />
                    <span className="relative z-10 flex items-center justify-center transition-transform duration-300 group-hover:scale-120 group-hover:rotate-6">
                      {s.icon}
                    </span>
                  </motion.a>
                ))}
              </div>
            </div>
          </div>

          {/* Form Side */}
          {success ? (
            <div className={`rounded-2xl p-8 border card-glow flex flex-col items-center justify-center gap-3 text-center min-h-[380px] ${cardBg}`}>
              <span className="text-4xl">✅</span>
              <p className="text-lg font-bold text-emerald-500">Message Sent!</p>
              <p className={`text-sm max-w-sm ${subtext}`}>
                Thank you for reaching out. I&apos;ll get back to you shortly at your email.
              </p>
            </div>
          ) : (
            <form
              onSubmit={handleContactSubmit}
              className={`flex h-full flex-col rounded-2xl p-8 border card-glow space-y-5 ${cardBg}`}
            >
              <div className="grid md:grid-cols-2 gap-5">
                <div>
                  <label className={`block text-xs font-semibold uppercase tracking-wider mb-2 ${subtext}`}>Your Name</label>
                  <input
                    name="name"
                    type="text"
                    required
                    placeholder="John Doe"
                    value={form.name}
                    onChange={e => setForm({ ...form, name: e.target.value })}
                    className={`w-full rounded-xl px-4 py-3 text-sm focus:outline-none transition-colors border ${inputBg}`}
                  />
                </div>

                <div>
                  <label className={`block text-xs font-semibold uppercase tracking-wider mb-2 ${subtext}`}>Your Email</label>
                  <input
                    name="email"
                    type="email"
                    required
                    placeholder="john@example.com"
                    value={form.email}
                    onChange={e => setForm({ ...form, email: e.target.value })}
                    className={`w-full rounded-xl px-4 py-3 text-sm focus:outline-none transition-colors border ${inputBg}`}
                  />
                </div>
              </div>

              <div>
                <label className={`block text-xs font-semibold uppercase tracking-wider mb-2 ${subtext}`}>Your Message</label>
                <textarea
                  name="message"
                  rows={5}
                  required
                  placeholder="Hi Abhishek, I would like to discuss a project..."
                  value={form.message}
                  onChange={e => setForm({ ...form, message: e.target.value })}
                  className={`w-full rounded-xl px-4 py-3 text-sm focus:outline-none transition-colors resize-none border ${inputBg}`}
                />
              </div>

              {error && <p className="text-xs text-red-500 font-medium">{error}</p>}

              <button
                type="submit"
                disabled={loading}
                className={`inline-flex items-center justify-center gap-2.5 w-full py-4 rounded-xl text-white font-semibold text-sm transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed ${dark
                  ? 'bg-gradient-to-r from-[#00D4FF] to-[#00B8E0] text-slate-950 font-bold shadow-[0_0_25px_rgba(0,212,255,0.3)] hover:shadow-[0_0_35px_rgba(0,212,255,0.5)]'
                  : 'bg-gradient-to-r from-[#0284C7] to-[#7C3AED] shadow-lg shadow-indigo-500/25 hover:opacity-95'
                  }`}
              >
                {loading ? (
                  <>
                    <span className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <FaPaperPlane /> Send Message
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
