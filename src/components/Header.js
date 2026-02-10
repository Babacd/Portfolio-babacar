// src/components/Header.js - Ultra Modern Space Navigation
import React, { useState, useEffect } from 'react';
import { Link } from 'react-scroll';
import { motion, AnimatePresence } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faCode,
  faHome,
  faUser,
  faCogs,
  faProjectDiagram,
  faEnvelope
} from '@fortawesome/free-solid-svg-icons';
import '../styles/Header_new.css';

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  useEffect(() => {
    const handleResize = () => {
      const wasMobile = isMobile;
      const nowMobile = window.innerWidth <= 768;
      setIsMobile(nowMobile);
      
      // Fermer le menu si on passe de mobile à desktop
      if (wasMobile && !nowMobile) {
        setMenuOpen(false);
      }
    };

    const handleScroll = () => {
      const sections = document.querySelectorAll('section');
      const scrollPosition = window.pageYOffset;
      const documentHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (scrollPosition / documentHeight) * 100;
      
      setScrollProgress(progress);

      sections.forEach(section => {
        if (scrollPosition >= section.offsetTop - 100) {
          setActiveSection(section.getAttribute('id'));
        }
      });

      // Change la couleur de la barre de navigation en fonction du défilement
      if (scrollPosition > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [isMobile]);

  useEffect(() => {
    if (!isMobile) {
      setMenuOpen(false);
    }
  }, [isMobile]);

  const navigationItems = [
    { id: 'ACCUEIL', label: 'Accueil', icon: faHome },
    { id: 'PROFIL', label: 'À propos', icon: faUser },
    { id: 'COMPETENCES', label: 'Compétences', icon: faCogs },
    { id: 'REALISATIONS', label: 'Projets', icon: faProjectDiagram },
    { id: 'CONTACT', label: 'Contact', icon: faEnvelope }
  ];

  const containerVariants = {
    hidden: { opacity: 0, y: -50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4 }
    }
  };

  const logoVariants = {
    hover: {
      scale: 1.1,
      rotate: [0, -10, 10, 0],
      transition: {
        duration: 0.6,
        type: "spring",
        stiffness: 300
      }
    }
  };

  return (
    <>
      {/* Particules d'arrière-plan pour la navigation */}
      <div className="nav-particles">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="nav-particle"
            style={{
              left: Math.random() * 100 + '%',
              animationDelay: Math.random() * 5 + 's',
              animationDuration: (Math.random() * 10 + 10) + 's'
            }}
          />
        ))}
      </div>

      {/* Barre de progression du scroll */}
      <motion.div 
        className="scroll-progress-bar"
        style={{ scaleX: scrollProgress / 100 }}
        initial={{ scaleX: 0 }}
        animate={{ scaleX: scrollProgress / 100 }}
        transition={{ duration: 0.1 }}
      />

      <motion.header 
        className={`ultra-header ${menuOpen ? 'menu-open' : ''} ${scrolled ? 'scrolled' : ''}`}
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Gradient de fond animé */}
        <div className="header-gradient-bg"></div>
        
        <div className="header-container">
          {/* Logo ultra-moderne */}
          <motion.div className="logo-section" variants={itemVariants}>
            <motion.a 
              href="#" 
              className="ultra-logo"
              variants={logoVariants}
              whileHover="hover"
            >
              <div className="logo-container">
                <span className="logo-letter">B</span>
                <div className="logo-orbit">
                  <FontAwesomeIcon icon={faCode} className="orbit-icon" />
                </div>
                <div className="logo-glow"></div>
              </div>
              <div className="logo-text">
                <span className="logo-name">Babacar</span>
                <span className="logo-subtitle">Ingénieur Logiciel</span>
              </div>
            </motion.a>
          </motion.div>

          {/* Navigation principale */}
          <motion.nav 
            className={`ultra-nav ${menuOpen && isMobile ? 'mobile-open' : ''}`}
            variants={itemVariants}
          >
            <ul className="nav-list">
              {navigationItems.map((item, index) => (
                <motion.li 
                  key={item.id}
                  className="nav-item"
                  variants={itemVariants}
                  whileHover={{ 
                    scale: 1.05,
                    y: -2
                  }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <Link
                    to={item.id}
                    smooth={true}
                    duration={600}
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      
                      // Scroll vers la section
                      const element = document.getElementById(item.id);
                      if (element) {
                        element.scrollIntoView({ 
                          behavior: 'smooth',
                          block: 'start'
                        });
                      }
                      
                      // Fermer le menu sur mobile
                      if (isMobile) {
                        setMenuOpen(false);
                      }
                    }}
                    style={{ 
                      pointerEvents: 'auto',
                      touchAction: 'manipulation',
                      cursor: 'pointer'
                    }}
                    className={`nav-link ${activeSection === item.id ? 'active' : ''}`}
                  >
                    <FontAwesomeIcon icon={item.icon} className="nav-icon" />
                    <span className="nav-text">{item.label}</span>
                    <div className="nav-indicator"></div>
                    <div className="nav-glow"></div>
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.nav>

          {/* Actions de droite */}
          <motion.div className="header-actions" variants={itemVariants}>
            {/* Menu hamburger pour mobile */}
            {isMobile && (
              <motion.button
                className={`hamburger-btn ${menuOpen ? 'open' : ''}`}
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  toggleMenu();
                }}
                style={{
                  pointerEvents: 'auto',
                  touchAction: 'manipulation',
                  cursor: 'pointer'
                }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
              >
                <div className="hamburger-line"></div>
                <div className="hamburger-line"></div>
                <div className="hamburger-line"></div>
              </motion.button>
            )}
          </motion.div>
        </div>

        {/* Overlay mobile */}
        <AnimatePresence>
          {menuOpen && isMobile && (
            <motion.div 
              className="mobile-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={toggleMenu}
            />
          )}
        </AnimatePresence>
      </motion.header>
    </>
  );
};

export default Header;
