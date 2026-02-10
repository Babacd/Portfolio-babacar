// src/App.js
import React, { Suspense, lazy } from 'react';
import { useOverlayScrollbars } from 'overlayscrollbars-react';
import 'overlayscrollbars/overlayscrollbars.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import './styles/variables.css'; // Centralized design system - must be first
import Header from './components/Header';
import Accueil from './pages/Accueil';
import About from './pages/About';
import Competences from'./pages/Competences';
import Projects from './pages/Projects';
import Contact from './pages/Contact';
import Footer from './components/Footer';
import SectionDivider from './components/SectionDivider';
import './styles/App.css';
import './styles/GalaxyScrollbar.css';
import './styles/Responsive.css';
import './styles/ResponsiveFixes.css';
import './styles/NavigationFixes.css';
import './styles/MobileClickFix.css';

// Lazy load Scene3D for performance (heavy 3D component)
const Scene3D = lazy(() => import('./components/Scene3D'));

function App() {
  const [initBodyOverlayScrollbars] = useOverlayScrollbars({
    defer: true,
    options: {
      scrollbars: {
        theme: 'os-theme-galaxy',
        autoHide: 'scroll',
        autoHideDelay: 1200,
        autoHideSuspend: true,
        clickScroll: true,
      },
      overflow: {
        x: 'hidden',
      },
    },
  });

  React.useEffect(() => {
    initBodyOverlayScrollbars(document.body);
  }, [initBodyOverlayScrollbars]);

  return (
    <div className="App">
      {/* Immersive Three.js 3D Background */}
      <Suspense fallback={null}>
        <Scene3D />
      </Suspense>
      
      <Header />
      <Accueil />
      <SectionDivider variant="wave" />
      <About />
      <SectionDivider variant="aurora" />
      <Competences />
      <SectionDivider variant="cosmos" />
      <Projects />
      <SectionDivider variant="energy" />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
