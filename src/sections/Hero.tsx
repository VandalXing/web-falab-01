import { ChevronDown } from 'lucide-react';

export default function Hero() {
  const handleClick = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-bg-primary" />
      <div className="absolute inset-0 opacity-[0.06]" style={{
        backgroundImage: `linear-gradient(rgba(42,90,82,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(42,90,82,0.15) 1px, transparent 1px)`,
        backgroundSize: '60px 60px', animation: 'gridDrift 60s linear infinite',
      }} />
      <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse at 50% 50%, rgba(42,90,82,0.05) 0%, transparent 60%)' }} />
      <div className="absolute inset-0 opacity-10" style={{
        backgroundImage: 'url(/images/hero-bg.jpg)', backgroundSize: 'cover', backgroundPosition: 'center', animation: 'slowZoom 8s ease-out forwards',
      }} />
      <div className="relative z-10 text-center px-6 max-w-3xl mx-auto">
        <p className="text-text-accent text-xs md:text-sm font-medium uppercase tracking-[0.2em] mb-6" style={{ animation: 'fadeInUp 0.6s ease-out 0.2s both' }}>
          Semiconductor Failure Analysis Learning Platform
        </p>
        <h1 className="text-text-primary font-bold leading-[1.1] tracking-tight mb-6" style={{ fontSize: 'clamp(2.5rem, 6vw, 4.5rem)', animation: 'fadeInUp 0.8s ease-out 0.4s both' }}>
          Microelectronics<br />Failure Analysis
        </h1>
        <p className="text-text-secondary text-base md:text-lg leading-relaxed max-w-xl mx-auto mb-10" style={{ animation: 'fadeInUp 0.6s ease-out 0.7s both' }}>
          A comprehensive learning resource covering core analytical techniques, equipment principles, and real-world case studies in semiconductor failure analysis.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4" style={{ animation: 'fadeInUp 0.5s ease-out 1s both' }}>
          <button onClick={() => handleClick('#tools')} className="px-8 py-3 rounded-full bg-[#2A5A52] text-white font-semibold text-sm hover:brightness-110 transition-all duration-200 shadow-md">
            Analytical Tools
          </button>
          <button onClick={() => handleClick('#cases')} className="px-8 py-3 rounded-full border border-border-medium text-text-primary font-medium text-sm hover:border-text-accent hover:bg-accent-glow transition-all duration-200">
            Case Studies
          </button>
        </div>
      </div>
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2" style={{ animation: 'fadeIn 0.5s ease-out 1.5s both' }}>
        <button onClick={() => handleClick('#basics')} className="text-text-tertiary hover:text-text-accent transition-colors">
          <ChevronDown className="w-6 h-6" style={{ animation: 'bounceDown 2s infinite' }} />
        </button>
      </div>
    </section>
  );
}
