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
