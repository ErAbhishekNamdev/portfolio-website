import { useTheme } from '../ThemeContext';
import ServiceOfferings from './ServiceOfferings';
import ServicePackages from './ServicePackages';

export default function Services({ isFullPage = false }) {
  const { dark } = useTheme();

  return (
    <section
      id="services"
      className={`relative overflow-hidden transition-colors duration-300 ${
        isFullPage ? 'py-12 md:py-16' : 'py-14 md:py-20'
      } ${dark ? 'bg-[#080B11]' : 'bg-[#EEF2F7]'}`}
    >
      {/* Atmosphere — soft sky wash, not flat */}
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div
          className="absolute -left-28 -top-12 h-96 w-96 rounded-full"
          style={{ background: dark ? 'radial-gradient(circle, rgba(14,165,233,0.10) 0%, transparent 68%)' : 'radial-gradient(circle, rgba(56,189,248,0.18) 0%, transparent 68%)' }}
        />
        <div
          className="absolute -right-24 top-32 h-80 w-80 rounded-full"
          style={{ background: dark ? 'radial-gradient(circle, rgba(34,211,238,0.06) 0%, transparent 68%)' : 'radial-gradient(circle, rgba(148,163,184,0.28) 0%, transparent 68%)' }}
        />
        <div
          className={`absolute inset-x-0 top-0 h-px ${
            dark
              ? 'bg-gradient-to-r from-transparent via-sky-500/30 to-transparent'
              : 'bg-gradient-to-r from-transparent via-sky-400/40 to-transparent'
          }`}
        />
      </div>

      <div className="relative mx-auto max-w-container px-4 sm:px-6 lg:px-8">
        <ServiceOfferings dark={dark} />
        <ServicePackages dark={dark} />
      </div>
    </section>
  );
}
