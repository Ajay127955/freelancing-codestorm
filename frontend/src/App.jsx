import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Services from './pages/Services';
import Portfolio from './pages/Portfolio';
import Team from './pages/Team';
import Contact from './pages/Contact';
import AdminDashboard from './pages/AdminDashboard';

function App() {
  const [ambientMode, setAmbientMode] = React.useState(() => {
    return localStorage.getItem('ambient_mode') !== 'false';
  });

  const toggleAmbientMode = () => {
    setAmbientMode((prev) => {
      localStorage.setItem('ambient_mode', !prev ? 'true' : 'false');
      return !prev;
    });
  };

  return (
    <Router>
      <div className={`flex flex-col min-h-screen bg-brand-dark text-gray-250 transition-colors duration-500 ${
        ambientMode ? 'ambient-glow-on' : 'ambient-glow-off'
      }`}>
        {/* Navigation Header */}
        <Navbar toggleAmbientMode={toggleAmbientMode} ambientMode={ambientMode} />
        
        {/* Main Content Area */}
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/services" element={<Services />} />
            <Route path="/portfolio" element={<Portfolio />} />
            <Route path="/team" element={<Team />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/admin" element={<AdminDashboard />} />
            
            {/* Catch-all fallback redirecting to landing page */}
            <Route path="*" element={<Home />} />
          </Routes>
        </main>
        
        {/* Footer */}
        <Footer />
      </div>
    </Router>
  );
}

export default App;
