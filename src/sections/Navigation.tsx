import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router';
import { Menu, X, Microscope } from 'lucide-react';

const navItems = [
  { label: 'Home', href: '/' },
  { label: 'Fundamentals', href: '/fundamentals' },
  { label: 'Tools', href: '/tools' },
  { label: 'TEM', href: '/tem' },
  { label: 'Resolution Center', href: '/resolution-center' },
  { label: 'Cases', href: '/cases' },
  { label: 'Best Practices', href: '/best-practices' },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 h-16 flex items-center justify-between transition-all duration-300 bg-bg-primary/95 backdrop-blur-xl border-b border-border-light ${scrolled ? 'shadow-sm' : ''}`}
        style={{ padding: '0 clamp(1.5rem, 5vw, 4rem)' }}>
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="w-9 h-9 rounded-lg bg-accent-glow border border-[rgba(42,90,82,0.2)] flex items-center justify-center group-hover:border-[rgba(42,90,82,0.4)] transition-colors">
            <Microscope className="w-5 h-5 text-text-accent" />
          </div>
          <span className="text-text-primary font-semibold text-sm tracking-wide">FA Learning</span>
        </Link>

        <div className="hidden md:flex items-center gap-6">
          {navItems.map((item) => {
            const isActive = item.href === '/tem'
              ? location.pathname.startsWith('/tem')
              : location.pathname === item.href;
            return (
              <Link key={item.href} to={item.href}
                className={`text-sm font-medium transition-colors duration-200 ${isActive ? 'text-text-accent' : 'text-text-secondary hover:text-text-accent'}`}>
                {item.label}
              </Link>
            );
          })}
        </div>

        <button onClick={() => setMobileOpen(!mobileOpen)} className="md:hidden w-10 h-10 flex items-center justify-center text-text-secondary">
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </nav>

      {mobileOpen && (
        <div className="fixed inset-0 z-40 md:hidden">
          <div className="absolute inset-0 bg-black/30" onClick={() => setMobileOpen(false)} />
          <div className="absolute top-16 left-0 right-0 bg-bg-primary border-b border-border-light p-6 flex flex-col gap-4 shadow-lg">
            {navItems.map((item) => {
              const isActive = item.href === '/tem'
                ? location.pathname.startsWith('/tem')
                : location.pathname === item.href;
              return (
                <Link key={item.href} to={item.href}
                  className={`text-base font-medium py-2 transition-colors ${isActive ? 'text-text-accent' : 'text-text-secondary'}`}>
                  {item.label}
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </>
  );
}
