import React from 'react';
import { motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faDownload } from '@fortawesome/free-solid-svg-icons';
import { ReactTyped as Typed } from 'react-typed';
import '../styles/Accueil.css';

const Accueil = () => {
  return (
    <section id="ACCUEIL" className="accueil-section">
      <div className="accueil-background"></div>
      <div className="accueil-container">
        <div className="accueil-text">
          <motion.h1
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="accueil-title"
          >
            <span className="hello">
               HELLO,{''}  
            <Typed
              strings={[
                " WORLD!", 
                " VISITEURS!"
              ]}
              typeSpeed={100}
              backSpeed={100}
              loop
            />
            </span><br />
            <span className="highlight">Babacar DIOP</span>
          </motion.h1>
          <motion.h2
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="accueil-subtitle"
          >
            
                Ingénieur logiciel 💻
                
            
          </motion.h2>
          <motion.div
            className="accueil-buttons"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.9 }}
          >
            <a href="#PROFIL" className="btn">
              Plus d'infos
            </a>
            <a href="#CONTACT" className="btn btn-secondary">
              Me contacter
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Accueil;
