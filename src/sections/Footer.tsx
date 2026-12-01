import { Link } from 'react-router';

export default function Footer() {
  return (
    <footer className="bg-bg-dark border-t border-[rgba(250,248,245,0.08)]">
      <div className="max-w-[1200px] mx-auto py-8 px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-[rgba(250,248,245,0.5)] text-xs">
          Semiconductor Failure Analysis Learning Platform — For educational purposes only
        </p>
        <div className="flex items-center gap-4">
          <Link to="/tem" className="text-[rgba(250,248,245,0.6)] text-xs hover:text-[#FAF8F5] transition-colors">TEM</Link>
          <span className="text-[rgba(250,248,245,0.2)]">|</span>
          <span className="text-[rgba(250,248,245,0.4)] text-xs">Version 4.1</span>
          <span className="text-[rgba(250,248,245,0.2)]">|</span>
          <span className="text-[rgba(250,248,245,0.6)] text-xs">Maintained by <span className="text-[#FAF8F5] font-medium">Dr. Wu</span></span>
        </div>
      </div>
    </footer>
  );
}
