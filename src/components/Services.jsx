import { useTheme } from '../ThemeContext';
// Commented out freelance/client pricing components — preserved for future use
// import ServiceOfferings from './ServiceOfferings';
// import ServicePackages from './ServicePackages';
import EngineeringCapabilities from './EngineeringCapabilities';
import EngineeringStrengths from './EngineeringStrengths';

export default function Services({ isFullPage = false }) {
  const { dark } = useTheme();

  return (
    <section
      id="services"
      className={`relative overflow-hidden transition-colors duration-300 ${
        isFullPage ? 'py-16 md:py-20' : 'py-16 md:py-24'
      } ${dark ? 'bg-[#031427] text-[#D3E4FE]' : 'bg-[#F8F9FF] text-[#0B1C30]'}`}
    >
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 top-0 h-px ${
          dark ? 'bg-white/[0.08]' : 'bg-slate-200/80'
        }`}
      />

      <div className="relative mx-auto max-w-container px-4 sm:px-6 lg:px-8">
        {/*
          Original freelance pricing & billing packages section (commented out for job-focused portfolio):
          <ServiceOfferings dark={dark} />
          <ServicePackages dark={dark} />
        */}
        <EngineeringCapabilities dark={dark} />
        <EngineeringStrengths dark={dark} />
      </div>
    </section>
  );
}
