import React from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { GamificationProvider } from './context/GamificationProvider';
import Navbar from './components/Navbar';
import Home from './components/pages/Home/index';
import Service from './components/pages/Service/index';
import AboutMePage from './components/pages/About Me/index';
import Project from './components/pages/Projects/index';
import IlmuDaging from './components/pages/IlmuDaging/index';
import TanyaJawab from './components/pages/IlmuDaging/HansAi';
import ForumIlmu from './components/pages/IlmuDaging/ForumIlmu';

function App() {
  return (
    <Router>
      <GamificationProvider>
        <div className="bg-[#fafafa] dark:bg-[#0a0a0a] text-neutral-950 dark:text-[#fafafa] min-h-screen transition-colors">
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about-me" element={<AboutMePage />} />
            <Route path="/project" element={<Project />} />
            <Route path="/IlmuDaging" element={<IlmuDaging />} />
            <Route path="/service" element={<Service />} />

            {/* Legacy redirects */}
            <Route path="/achievements" element={<Navigate to="/about-me" replace />} />
            <Route path="/lab" element={<Navigate to="/project" replace />} />
            <Route path="/reviews" element={<Navigate to="/service" replace />} />
            <Route path="/hire-me" element={<Navigate to="/service" replace />} />

            {/* Detail pages */}
            <Route path="/IlmuDaging/tanya-jawab" element={<TanyaJawab />} />
            <Route path="/IlmuDaging/forum-ilmu" element={<ForumIlmu />} />

            {/* Catch-all */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </GamificationProvider>
    </Router>
  );
}

export default App;
