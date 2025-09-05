// src/App.js
import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import Header from './components/Header';
import Accueil from './pages/Accueil';
import About from './pages/About';
import Competences from'./pages/Competences';
import Projects from './pages/Projects';
import Contact from './pages/Contact';
import Footer from './components/Footer';
import './styles/App.css'; // Assure-toi que ce fichier est dans src/styles
import './styles/Responsive.css'; // Corrections responsive globales
import './styles/ResponsiveFixes.css'; // Corrections finales pour mobile
import './styles/NavigationFixes.css'; // Corrections spécifiques pour la navigation
import './styles/MobileClickFix.css'; // Correction des liens non cliquables sur mobile

function App() {
  return (
    <div className="App">
      <Header />
      <Accueil />
      <About />
      <Competences />
      <Projects />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
