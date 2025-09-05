import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import "../styles/Contact_new.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { 
  faEnvelope, 
  faPhone, 
  faMapMarkerAlt, 
  faPaperPlane,
  faRocket,
  faStar,
  faHeart
} from "@fortawesome/free-solid-svg-icons";
import { faGithub, faLinkedin, faWhatsapp, faTelegram } from "@fortawesome/free-brands-svg-icons";


const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    objet: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const particlesRef = useRef(null);

  // Créer les particules animées
  useEffect(() => {
    const createParticles = () => {
      const particlesContainer = particlesRef.current;
      if (!particlesContainer) return;

      // Nettoyer les particules existantes
      particlesContainer.innerHTML = '';

      for (let i = 0; i < 50; i++) {
        const particle = document.createElement('div');
        particle.className = 'floating-particle';
        
        // Position aléatoire
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        
        // Taille aléatoire
        const size = Math.random() * 6 + 2;
        particle.style.width = size + 'px';
        particle.style.height = size + 'px';
        
        // Délai d'animation aléatoire
        particle.style.animationDelay = Math.random() * 20 + 's';
        particle.style.animationDuration = (Math.random() * 10 + 10) + 's';
        
        particlesContainer.appendChild(particle);
      }
    };

    createParticles();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsSubmitting(true);

    // Simulation d'envoi
    setTimeout(() => {
      console.log("Données du formulaire soumises :", formData);
      setIsSubmitting(false);
      setSubmitSuccess(true);
      
      // Remettre les champs du formulaire à zéro après soumission
      setFormData({
        name: "",
        email: "",
        objet: "",
        message: "",
      });

      // Reset success message after 3 seconds
      setTimeout(() => setSubmitSuccess(false), 3000);
    }, 2000);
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
    hidden: { opacity: 0, x: -30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6 }
    }
  };

  const formVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.8, delay: 0.3 }
    }
  };

  return (
    <section id="CONTACT">
      {/* Particules d'arrière-plan */}
      <div ref={particlesRef} className="particles-background"></div>
      
      {/* Effet de gradient animé */}
      <div className="animated-gradient"></div>
      
      {/* Étoiles scintillantes */}
      <div className="stars-container">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="twinkling-star"
            style={{
              left: Math.random() * 100 + '%',
              top: Math.random() * 100 + '%',
              animationDelay: Math.random() * 3 + 's'
            }}
          >
            <FontAwesomeIcon icon={faStar} />
          </div>
        ))}
      </div>

      <motion.div 
        className="contact-title-section"
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.2 }}
      >
        <div className="title-container">
          <motion.h1 
            className="contact-main-title"
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            Contactez-moi
            <motion.span 
              className="title-accent"
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
            >
              <FontAwesomeIcon icon={faRocket} />
            </motion.span>
          </motion.h1>
          <motion.p 
            className="contact-subtitle"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            Transformons vos idées en réalité digitale ✨
          </motion.p>
        </div>
      </motion.div>

      <motion.div 
        className="contact-container"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Partie formulaire ultra-moderne */}
        <motion.div className="form-container" variants={formVariants}>
          <div className="form-header">
            <motion.h3 
              className="form-title"
              whileHover={{ color: "#667eea" }}
              transition={{ duration: 0.3 }}
            >
              <FontAwesomeIcon icon={faPaperPlane} className="form-icon" />
              Envoyez-moi un message
            </motion.h3>
            <p className="form-description">
              Votre prochaine grande idée commence par un simple message 💫
            </p>
          </div>

          {submitSuccess && (
            <motion.div 
              className="success-message"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
            >
              <FontAwesomeIcon icon={faHeart} />
              Message envoyé avec succès ! Je vous réponds très bientôt 🚀
            </motion.div>
          )}

          <form onSubmit={handleSubmit} className="modern-form">
            <motion.div className="form-row" variants={itemVariants}>
              <div className="input-group">
                <input
                  type="text"
                  name="name"
                  placeholder="Votre nom"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="modern-input"
                />
                <label className="floating-label">Nom complet</label>
              </div>
              <div className="input-group">
                <input
                  type="email"
                  name="email"
                  placeholder="votre@email.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="modern-input"
                />
                <label className="floating-label">Email</label>
              </div>
            </motion.div>

            <motion.div className="input-group" variants={itemVariants}>
              <input
                type="text"
                name="objet"
                placeholder="Sujet de votre message"
                value={formData.objet}
                onChange={handleChange}
                required
                className="modern-input"
              />
              <label className="floating-label">Objet</label>
            </motion.div>

            <motion.div className="input-group" variants={itemVariants}>
              <textarea
                name="message"
                placeholder="Racontez-moi votre projet..."
                value={formData.message}
                onChange={handleChange}
                required
                className="modern-textarea"
                rows="6"
              />
              <label className="floating-label">Message</label>
            </motion.div>

            <motion.button 
              type="submit" 
              className={`modern-submit-btn ${isSubmitting ? 'submitting' : ''}`}
              disabled={isSubmitting}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              variants={itemVariants}
            >
              {isSubmitting ? (
                <>
                  <div className="loading-spinner"></div>
                  Envoi en cours...
                </>
              ) : (
                <>
                  <FontAwesomeIcon icon={faPaperPlane} />
                  Envoyer le message
                </>
              )}
            </motion.button>
          </form>
        </motion.div>

        {/* Partie informations ultra-moderne */}
        <motion.div className="info-container" variants={formVariants}>
          <div className="info-header">
            <motion.h3 
              className="info-title"
              whileHover={{ color: "#f093fb" }}
              transition={{ duration: 0.3 }}
            >
              Restons connectés
            </motion.h3>
            <p className="info-description">
              Plusieurs façons de me joindre pour concrétiser vos projets 🌟
            </p>
          </div>

          <motion.div className="contact-info-grid" variants={containerVariants}>
            <motion.div className="info-card" variants={itemVariants} whileHover={{ scale: 1.05, y: -5 }}>
              <div className="info-icon email-icon">
                <FontAwesomeIcon icon={faEnvelope} />
              </div>
              <div className="info-content">
                <h4>Email</h4>
                <a href="mailto:babacd345@gmail.com" className="info-link">
                  babacd345@gmail.com
                </a>
              </div>
            </motion.div>

            <motion.div className="info-card" variants={itemVariants} whileHover={{ scale: 1.05, y: -5 }}>
              <div className="info-icon phone-icon">
                <FontAwesomeIcon icon={faPhone} />
              </div>
              <div className="info-content">
                <h4>Téléphone</h4>
                <a href="tel:+221778695611" className="info-link">
                  +221 77 869 56 11
                </a>
              </div>
            </motion.div>

            <motion.div className="info-card" variants={itemVariants} whileHover={{ scale: 1.05, y: -5 }}>
              <div className="info-icon location-icon">
                <FontAwesomeIcon icon={faMapMarkerAlt} />
              </div>
              <div className="info-content">
                <h4>Localisation</h4>
                <a 
                  href="https://www.google.com/maps?q=Dakar,+Sénégal" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="info-link"
                >
                  Dakar, Sénégal
                </a>
              </div>
            </motion.div>

            <motion.div className="info-card whatsapp-card" variants={itemVariants} whileHover={{ scale: 1.05, y: -5 }}>
              <div className="info-icon whatsapp-icon">
                <FontAwesomeIcon icon={faWhatsapp} />
              </div>
              <div className="info-content">
                <h4>WhatsApp</h4>
                <a 
                  href="https://wa.me/221778695611" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="info-link"
                >
                  Chat direct
                </a>
              </div>
            </motion.div>
          </motion.div>

          <motion.div 
            className="social-links-modern"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <h4 className="social-title">Suivez-moi</h4>
            <div className="social-grid">
              <motion.a 
                href="https://github.com/Babacd" 
                className="social-link github-link"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.2, rotate: 5 }}
                whileTap={{ scale: 0.9 }}
              >
                <FontAwesomeIcon icon={faGithub} />
                <span>GitHub</span>
              </motion.a>
              
              <motion.a 
                href="https://linkedin.com/in/babacar-dieye" 
                className="social-link linkedin-link"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.2, rotate: -5 }}
                whileTap={{ scale: 0.9 }}
              >
                <FontAwesomeIcon icon={faLinkedin} />
                <span>LinkedIn</span>
              </motion.a>
              
              <motion.a 
                href="https://t.me/babacd345" 
                className="social-link telegram-link"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.2, rotate: 5 }}
                whileTap={{ scale: 0.9 }}
              >
                <FontAwesomeIcon icon={faTelegram} />
                <span>Telegram</span>
              </motion.a>
            </div>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Contact;
