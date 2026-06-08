// src/components/Footer.js
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faHeart, 
  faCode, 
  faRocket, 
  faStar,
  faEnvelope,
  faPhone,
  faMapMarkerAlt,
  faArrowUp,
  faCoffee,
  faLightbulb
} from '@fortawesome/free-solid-svg-icons';
import { 
  faGithub, 
  faLinkedin, 
  faTwitter, 
  faWhatsapp,
  faInstagram,
  faDiscord
} from '@fortawesome/free-brands-svg-icons';
import '../styles/Footer.css';

const Footer = () => {
  const [currentYear] = useState(new Date().getFullYear());
  const [showScrollTop, setShowScrollTop] = useState(false);
  
  // Contrôler l'affichage du bouton "Scroll to top"
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.pageYOffset > 300);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const containerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 }
    }
  };

  const socialLinks = [
    { 
      icon: faGithub, 
      url: 'https://github.com/Babacd', 
      name: 'GitHub',
      color: '#333'
    },
    { 
      icon: faLinkedin, 
      url: 'https://www.linkedin.com/in/babacd345/', 
      name: 'LinkedIn',
      color: '#0077b5'
    },
    { 
      icon: faWhatsapp, 
      url: 'https://wa.me/221778695611', 
      name: 'WhatsApp',
      color: '#25d366'
    },
    { 
      icon: faInstagram, 
      url: 'https://www.instagram.com/don8baba/', 
      name: 'Instagram',
      color: '#E4405F'
    },
    { 
      icon: faTwitter, 
      url: 'https://twitter.com/babacd345', 
      name: 'Twitter',
      color: '#1da1f2'
    },
    { 
      icon: faDiscord, 
      url: 'https://discord.gg/babacd345', 
      name: 'Discord',
      color: '#7289da'
    }
  ];

  const quickLinks = [
    { name: 'Accueil', href: '#ACCUEIL' },
    { name: 'À propos', href: '#PROFIL' },
    { name: 'Compétences', href: '#COMPETENCES' },
    { name: 'Projets', href: '#REALISATIONS' },
    { name: 'Contact', href: '#CONTACT' }
  ];

  const skills = ['React', 'Node.js', 'JavaScript', 'MongoDB', 'Python', 'AWS'];

  return (
    <footer className="modern-footer">
      {/* Particules d'arrière-plan */}
      <div className="footer-particles">
        {[...Array(30)].map((_, i) => (
          <div
            key={i}
            className="footer-particle"
            style={{
              left: Math.random() * 100 + '%',
              animationDelay: Math.random() * 10 + 's',
              animationDuration: (Math.random() * 15 + 10) + 's'
            }}
          />
        ))}
      </div>

      {/* Gradient animé */}
      <div className="footer-gradient-bg"></div>

      <motion.div 
        className="footer-container"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        {/* Section principale du footer */}
        <div className="footer-main">
          {/* Colonne de gauche - Informations personnelles */}
          <motion.div className="footer-section footer-info" variants={itemVariants}>
            <div className="footer-logo">
              <motion.div 
                className="logo-container"
                whileHover={{ scale: 1.1, rotate: 5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <span className="logo-letter">B</span>
                <div className="logo-accent">
                  <FontAwesomeIcon icon={faCode} />
                </div>
              </motion.div>
              <div className="logo-text">
                <h3>Babacar Diop</h3>
                <p>Développeur Full Stack</p>
              </div>
            </div>
            
            <p className="footer-description">
              Passionné par la création d'expériences digitales innovantes et performantes. 
              Transformons vos idées en réalités technologiques ! 
              <FontAwesomeIcon icon={faRocket} className="description-icon" />
            </p>

            <div className="footer-contact-info">
              <motion.div className="contact-item" whileHover={{ x: 5 }}>
                <FontAwesomeIcon icon={faEnvelope} />
                <span>babacd345@gmail.com</span>
              </motion.div>
              <motion.div className="contact-item" whileHover={{ x: 5 }}>
                <FontAwesomeIcon icon={faPhone} />
                <span>+221 77 869 56 11</span>
              </motion.div>
              <motion.div className="contact-item" whileHover={{ x: 5 }}>
                <FontAwesomeIcon icon={faMapMarkerAlt} />
                <span>Dakar, Sénégal</span>
              </motion.div>
            </div>
          </motion.div>

          {/* Colonne du milieu - Liens rapides */}
          <motion.div className="footer-section footer-links" variants={itemVariants}>
            <h4>
              <FontAwesomeIcon icon={faLightbulb} />
              Navigation
            </h4>
            <ul>
              {quickLinks.map((link, index) => (
                <motion.li 
                  key={index}
                  whileHover={{ x: 10, color: "#667eea" }}
                  transition={{ duration: 0.2 }}
                >
                  <a href={link.href}>{link.name}</a>
                </motion.li>
              ))}
            </ul>

            
          </motion.div>

          {/* Colonne de droite - Réseaux sociaux */}
          <motion.div className="footer-section footer-social" variants={itemVariants}>
            <h4>
              <FontAwesomeIcon icon={faStar} />
              Restons connectés
            </h4>
            <p className="social-description">
              Suivez-moi pour découvrir mes derniers projets et articles tech !
            </p>
            
            <div className="social-grid">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-link"
                  whileHover={{ 
                    scale: 1.2, 
                    y: -5,
                    boxShadow: `0 10px 25px ${social.color}40`
                  }}
                  whileTap={{ scale: 0.95 }}
                  style={{ '--social-color': social.color }}
                >
                  <FontAwesomeIcon icon={social.icon} />
                  <span className="social-tooltip">{social.name}</span>
                </motion.a>
              ))}
            </div>

            <motion.div 
              className="footer-stats"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <div className="stat-item">
                <FontAwesomeIcon icon={faCode} />
                <span>
                  <strong>6+</strong>
                  <small>Projets réalisés</small>
                </span>
              </div>
              <div className="stat-item">
                <FontAwesomeIcon icon={faCoffee} />
                <span>
                  <strong>500+</strong>
                  <small>Cafés bus</small>
                </span>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Ligne de séparation animée */}
        <motion.div 
          className="footer-divider"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          transition={{ duration: 1.2, delay: 0.3 }}
        />

        {/* Section copyright */}
        <motion.div 
          className="footer-bottom"
          variants={itemVariants}
        >
          <div className="copyright">
            <p>
              © {currentYear} Babacar Diop. Conçu avec 
              <motion.span
                animate={{ scale: [1, 1.5, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="heart-icon"
              >
                <FontAwesomeIcon icon={faHeart} />
              </motion.span>
              et beaucoup de 
              <FontAwesomeIcon icon={faCoffee} className="coffee-icon" />
            </p>
            <p className="rights">Tous droits réservés.</p>
          </div>
          
          <div className="footer-signature">
            <motion.p
              animate={{ opacity: [0.7, 1, 0.7] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              "Code is poetry, technology is art" ✨
            </motion.p>
          </div>
        </motion.div>
      </motion.div>

      {/* Bouton Scroll to Top */}
      <motion.button
        className={`scroll-to-top ${showScrollTop ? 'visible' : ''}`}
        onClick={scrollToTop}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        animate={showScrollTop ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        transition={{ duration: 0.3 }}
      >
        <FontAwesomeIcon icon={faArrowUp} />
      </motion.button>
    </footer>
  );
};

export default Footer;
