import React from 'react';
import { motion } from 'framer-motion';
import { 
  FaDownload, FaMapMarkerAlt, FaEnvelope, FaPhone, FaLinkedin, FaGithub, FaWhatsapp
} from 'react-icons/fa';
import '../styles/About.css';

const About = () => {
  const personalInfo = {
    name: 'Babacar Diop',
    title: 'Développeur Full-Stack',
    location: 'Dakar, Sénégal',
    email: 'babacd345@gmail.com',
    phone: '+221 77 869 56 11',
    linkedin: 'linkedin.com/in/babacar-diop',
    github: 'github.com/Babacd'
  };


  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  };

  const handleDownloadCV = () => {
    // Lien vers votre CV
    const cvUrl = '/CV_Babacar.pdf';
    const link = document.createElement('a');
    link.href = cvUrl;
    link.download = 'CV-Babacar-Diop.pdf';
    link.click();
  };

  return (
    <motion.section 
      id="PROFIL" 
      className="about-section"
      initial="hidden"
      animate="visible"
      variants={containerVariants}
    >
      <div className="about-container">
        <motion.div className="profile-hero" variants={itemVariants}>
          <div className="profile-content">
            {/* Photo de profil ultra-moderne */}
            <motion.div 
              className="profile-photo-container"
              initial={{ scale: 0.8, opacity: 0, rotateY: 180 }}
              animate={{ scale: 1, opacity: 1, rotateY: 0 }}
              transition={{ duration: 1.2, delay: 0.2, type: "spring", stiffness: 100 }}
            >
              <div className="profile-photo-wrapper">
                {/* Anneaux orbitaux animés */}
                <div className="orbital-ring ring-1"></div>
                <div className="orbital-ring ring-2"></div>
                <div className="orbital-ring ring-3"></div>
                
                {/* Particules flottantes */}
                <div className="floating-particles">
                  {[...Array(8)].map((_, i) => (
                    <div 
                      key={i} 
                      className="particle"
                      style={{
                        '--delay': `${i * 0.5}s`,
                        '--angle': `${i * 45}deg`
                      }}
                    />
                  ))}
                </div>
                
                {/* Photo principale avec effets */}
                <motion.div 
                  className="profile-photo"
                  whileHover={{ 
                    scale: 1.05,
                    rotateY: 10,
                    rotateX: 5
                  }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <div className="photo-frame">
                    <div className="photo-glow"></div>
                    <img 
                      src="/profile-photo.jpg" 
                      alt="Babacar Dieye"
                      onError={(e) => {
                        // Si l'image n'existe pas, utiliser l'avatar SVG moderne
                        e.target.src = "/profile-avatar-modern.svg";
                        e.target.onError = () => {
                          // Si le SVG échoue aussi, afficher le placeholder
                          e.target.style.display = 'none';
                          e.target.nextSibling.style.display = 'flex';
                        };
                      }}
                    />
                    <div className="photo-placeholder">
                      <div className="placeholder-content">
                        <div className="initials">BD</div>
                        <div className="placeholder-title">Babacar Diop</div>
                        <div className="placeholder-subtitle">Full Stack Dev</div>
                      </div>
                      <div className="placeholder-glow"></div>
                    </div>
                    
                    {/* Overlay avec icônes tech */}
                    <div className="tech-overlay">
                      <div className="tech-icon tech-react">⚛️</div>
                      <div className="tech-icon tech-js">🟨</div>
                      <div className="tech-icon tech-node">🟢</div>
                      <div className="tech-icon tech-python">🐍</div>
                    </div>
                  </div>
                  
                  {/* Indicateur de statut */}
                  <div className="status-indicator">
                    <div className="status-dot"></div>
                    <span className="status-text">Disponible pour projets</span>
                  </div>
                </motion.div>
                
                {/* Effet de brillance */}
                <div className="shine-effect"></div>
              </div>
            </motion.div>
            
            {/* Informations personnelles */}
            <motion.div 
              className="profile-info"
              variants={itemVariants}
            >
              <h1 className="profile-name">
                <span className="gradient-text">{personalInfo.name}</span>
              </h1>
              <h2 className="profile-title">{personalInfo.title}</h2>
              
              <div className="profile-description">
                <p>
                  Technicien supérieur en Génie Logiciel et Administration Réseau. Passionné par le développement d’applications modernes et la gestion des infrastructures informatiques, je crée des projets complets alliant Flutter, Node.js, PostgreSQL et d’autres technologies web et mobiles.
Sur ce portfolio, vous trouverez mes réalisations personnelles et professionnelles : clones d’applications, projets académiques et expérimentations techniques. Chaque projet est pensé pour démontrer mes compétences en programmation, conception et déploiement.
Je suis constamment en apprentissage et prêt à relever de nouveaux défis techniques pour transformer des idées en solutions concrètes.
  
                </p>
            
              </div>

              {/* Informations de contact */}
              <div className="contact-info">
                <div className="contact-item">
                  <FaMapMarkerAlt />
                  <span>{personalInfo.location}</span>
                </div>
                <div className="contact-item">
                  <FaEnvelope />
                  <span>{personalInfo.email}</span>
                </div>
                <div className="contact-item">
                  <FaPhone />
                  <span>{personalInfo.phone}</span>
                </div>
              </div>

              {/* Liens sociaux */}
              <div className="social-links">
                <a href={`https://${personalInfo.linkedin}`} target="_blank" rel="noopener noreferrer">
                  <FaLinkedin />
                  <span>LinkedIn</span>
                </a>
                <a href={`https://${personalInfo.github}`} target="_blank" rel="noopener noreferrer">
                  <FaGithub />
                  <span>GitHub</span>
                </a>
              </div>

              
             
            </motion.div>
          </div>
        </motion.div>

        {/* Section compétences résumées */}
        <motion.div className="skills-summary" variants={itemVariants}>
          <h2 className="section-title">
            <span className="gradient-text">Expertise Technique</span>
          </h2>
          <div className="skills-tags">
            <span className="skill-tag frontend">Frontend Development</span>
            <span className="skill-tag backend">Backend Development</span>
            <span className="skill-tag database">Bases de Données</span>
            <span className="skill-tag cloud">Cloud & DevOps</span>
            <span className="skill-tag mobile">Développement Mobile</span>
            <span className="skill-tag ui">UI/UX Design</span>
          </div>
        </motion.div>

        {/* Call to action simple */}
        <motion.div className="profile-cta" variants={itemVariants}>
          <h3>Intéressé par mon profil ?</h3>
          <p>Contactez-moi pour discuter de vos projets et voir comment nous pouvons collaborer.</p>
          <div className="cta-buttons">
            <motion.a 
              href="https://wa.me/221778695611?text=Bonjour%20Babacar,%20j'ai%20vu%20votre%20portfolio%20et%20j'aimerais%20discuter%20d'un%20projet%20avec%20vous."
              target="_blank"
              rel="noopener noreferrer"
              className="cta-primary"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <FaWhatsapp />
              Me Contacter
            </motion.a>
            <motion.button 
              className="cta-secondary"
              onClick={handleDownloadCV}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <FaDownload />
              Télécharger CV
            </motion.button>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default About;
