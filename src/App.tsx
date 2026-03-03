import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from '@/contexts/ThemeContext';
import { Navigation } from '@/components/Navigation';
import { Footer } from '@/components/Footer';
import { CursorGlow } from '@/components/CursorGlow';
import { GrainOverlay } from '@/components/GrainOverlay';
import { Home } from '@/pages/Home';
import { ProjectsPage } from '@/pages/ProjectsPage';
import { CaseStudyPage } from '@/pages/CaseStudyPage';
import { BlogPage } from '@/pages/BlogPage';

function App() {
  return (
    <ThemeProvider>
      <Router>
        <div className="relative min-h-screen bg-dark-bg">
          {/* Global overlays */}
          <GrainOverlay />
          <CursorGlow />
          
          {/* Navigation */}
          <Navigation />
          
          {/* Main content */}
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/projects/:projectId" element={<CaseStudyPage />} />
            <Route path="/blog" element={<BlogPage />} />
          </Routes>
          
          {/* Footer */}
          <Footer />
        </div>
      </Router>
    </ThemeProvider>
  );
}

export default App;
