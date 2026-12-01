import { Routes, Route } from 'react-router';
import Navigation from './sections/Navigation';
import Footer from './sections/Footer';
import Home from './pages/Home';
import ToolsOverview from './pages/ToolsOverview';
import ToolDetail from './pages/ToolDetail';
import SubTechDetail from './pages/SubTechDetail';
import ResolutionCalc from './pages/ResolutionCalc';
import Cases from './pages/Cases';
import Fundamentals from './pages/Fundamentals';
import BestPractices from './pages/BestPractices';
import ResolutionCenter from './pages/ResolutionCenter';
import SlantedEdgeMTF from './pages/SlantedEdgeMTF';
import ResolutionCalculator from './pages/ResolutionCalculator';
import TemHome from './pages/TemHome';
import Hardware from './pages/Hardware';
import TechniquesImaging from './pages/TechniquesImaging';
import TechniquesSpectroscopy from './pages/TechniquesSpectroscopy';
import Applications from './pages/Applications';
import References from './pages/References';

export default function App() {
  return (
    <div className="min-h-[100dvh] bg-bg-primary">
      <Navigation />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/tools" element={<ToolsOverview />} />
        <Route path="/tools/:toolId" element={<ToolDetail />} />
        <Route path="/subtech/:subTechId" element={<SubTechDetail />} />
        <Route path="/resolution" element={<ResolutionCalc />} />
        <Route path="/resolution-center" element={<ResolutionCenter />} />
        <Route path="/resolution-center/mtf" element={<SlantedEdgeMTF />} />
        <Route path="/resolution-center/calculator" element={<ResolutionCalculator />} />
        <Route path="/cases" element={<Cases />} />
        <Route path="/fundamentals" element={<Fundamentals />} />
        <Route path="/best-practices" element={<BestPractices />} />
        <Route path="/tem" element={<div className="pt-16"><TemHome /></div>} />
        <Route path="/tem/hardware" element={<div className="pt-16"><Hardware /></div>} />
        <Route path="/tem/techniques-imaging" element={<div className="pt-16"><TechniquesImaging /></div>} />
        <Route path="/tem/techniques-spectroscopy" element={<div className="pt-16"><TechniquesSpectroscopy /></div>} />
        <Route path="/tem/applications" element={<div className="pt-16"><Applications /></div>} />
        <Route path="/tem/references" element={<div className="pt-16"><References /></div>} />
      </Routes>
      <Footer />
    </div>
  );
}
