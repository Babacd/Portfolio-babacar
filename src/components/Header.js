import React, { useState, useEffect } from 'react';
import { Link } from 'react-scroll';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBars, faTimes } from '@fortawesome/free-solid-svg-icons';
import '../styles/Header.css';

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
  const [scrolled, setScrolled] = useState(false);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    const handleScroll = () => {
      const sections = document.querySelectorAll('section');
      const scrollPosition = window.pageYOffset;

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
  }, []);

  useEffect(() => {
    if (!isMobile) {
      setMenuOpen(false);
    }
  }, [isMobile]);

  return (
    <header className={`header ${menuOpen ? 'open' : ''} ${scrolled ? 'scrolled' : ''}`}>
      <div className="logoarea">
        <a href="/" className="header_logo">Babacar</a>
      </div>
      {isMobile && (
        <FontAwesomeIcon
          icon={menuOpen ? faTimes : faBars}
          className={`menu_icon ${menuOpen ? 'open' : ''}`}
          onClick={toggleMenu}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
        />
      )}
      <nav className={`header_nav ${menuOpen && isMobile ? 'open' : ''}`}>
        <ul>
          {['ACCUEIL', 'PROFIL', 'COMPETENCES', 'REALISATIONS', 'CONTACT'].map((section) => (
            <li key={section}>
              <Link
                to={section}
                smooth={true}
                duration={300}
                onClick={() => {
                  if (isMobile) toggleMenu();
                }}
                className={activeSection === section ? 'active' : ''}
              >
                {section.charAt(0).toUpperCase() + section.slice(1)}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
};

export default Header;
