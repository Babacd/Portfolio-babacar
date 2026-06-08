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
  faSpinner,
  faCheck,
  faTimes
} from "@fortawesome/free-solid-svg-icons";
import { faGithub, faLinkedin, faWhatsapp, faInstagram } from "@fortawesome/free-brands-svg-icons";
import emailjs from 'emailjs-com';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);


const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    objet: "",
    message: "",
  });

  const [formStatus, setFormStatus] = useState({
    isLoading: false,
    isSuccess: false,
    isError: false,
    message: ""
  });

  const particlesRef = useRef(null);
  const sectionRef = useRef(null);

  // GSAP ScrollTrigger animations for Contact
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate form inputs sequentially
      gsap.fromTo(
        '.input-group',
        { opacity: 0, x: -30 },
        {
          opacity: 1,
          x: 0,
          duration: 0.6,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.form-container',
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Magnetic effect on social links
      document.querySelectorAll('.social-link').forEach((link) => {
        link.addEventListener('mouseenter', () => {
          gsap.to(link, { scale: 1.15, duration: 0.3, ease: 'back.out(2)' });
        });
        link.addEventListener('mouseleave', () => {
          gsap.to(link, { scale: 1, duration: 0.4, ease: 'elastic.out(1, 0.4)' });
        });
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  // Initialisation d'EmailJS avec User ID (méthode alternative)
  useEffect(() => {
    emailjs.init("YA4TSs8c6nwrjQ53HOuD8"); // Essai avec votre clé comme User ID
  }, []);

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
    setFormStatus({ isLoading: true, isSuccess: false, isError: false, message: "" });

    // Pour le développement : simulation
    if (window.location.hostname === 'localhost') {
      setTimeout(() => {
        setFormStatus({
          isLoading: false,
          isSuccess: true,
          isError: false,
          message: "Mode développement - Le formulaire fonctionne ! Déployez pour les vrais emails."
        });

        setFormData({ name: "", email: "", objet: "", message: "" });
        
        setTimeout(() => {
          setFormStatus(prev => ({ ...prev, isSuccess: false, message: "" }));
        }, 5000);
      }, 2000);
      return;
    }

    // Pour la production : EmailJS + Netlify Forms en fallback
    try {
      console.log('Tentative d\'envoi EmailJS...');
      
      const result = await emailjs.send(
        'service_7bzeocp',
        'template_z3vad5i',
        {
          from_name: formData.name,
          from_email: formData.email,
          subject: formData.objet,
          message: formData.message
        }
      );

      console.log('Email envoyé avec succès:', result);
      
      setFormStatus({
        isLoading: false,
        isSuccess: true,
        isError: false,
        message: "Message envoyé avec succès ! Je vous répondrai bientôt."
      });

      setFormData({ name: "", email: "", objet: "", message: "" });

      setTimeout(() => {
        setFormStatus(prev => ({ ...prev, isSuccess: false, message: "" }));
      }, 5000);

    } catch (emailError) {
      console.warn('EmailJS a échoué, tentative avec Netlify Forms...', emailError);
      
      // Fallback vers Netlify Forms
      try {
        const formElement = event.target;
        const netlifyFormData = new FormData(formElement);
        
        const response = await fetch('/', {
          method: 'POST',
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body: new URLSearchParams(netlifyFormData).toString()
        });

        if (response.ok) {
          setFormStatus({
            isLoading: false,
            isSuccess: true,
            isError: false,
            message: "Message envoyé avec succès via Netlify ! Je vous répondrai bientôt."
          });

          setFormData({ name: "", email: "", objet: "", message: "" });
          
          setTimeout(() => {
            setFormStatus(prev => ({ ...prev, isSuccess: false, message: "" }));
          }, 5000);
        } else {
          throw new Error('Netlify Forms failed');
        }
      } catch (netlifyError) {
        console.error('Tous les systèmes ont échoué:', netlifyError);
        
        setFormStatus({
          isLoading: false,
          isSuccess: false,
          isError: true,
          message: "Erreur technique. Contactez-moi directement via WhatsApp."
        });

        setTimeout(() => {
          setFormStatus(prev => ({ ...prev, isError: false, message: "" }));
        }, 5000);
      }
    }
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
    <section id="CONTACT" ref={sectionRef}>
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
            ✦
          </div>
        ))}
      </div>

      <motion.div 
        className="contact-title-section"
        initial={{ opacity: 0, y: -50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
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
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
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

          {/* Messages de statut */}
          {formStatus.message && (
            <motion.div 
              className={`form-message ${formStatus.isSuccess ? 'success' : formStatus.isError ? 'error' : ''}`}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <FontAwesomeIcon 
                icon={formStatus.isSuccess ? faCheck : faTimes} 
                className="message-icon"
              />
              {formStatus.message}
            </motion.div>
          )}

          <form 
            onSubmit={handleSubmit} 
            className="modern-form"
            name="contact"
            method="POST"
            data-netlify="true"
            data-netlify-honeypot="bot-field"
          >
            {/* Champ caché pour Netlify */}
            <input type="hidden" name="form-name" value="contact" />
            
            {/* Honeypot pour éviter le spam */}
            <div style={{ display: 'none' }}>
              <input name="bot-field" />
            </div>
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
              className={`modern-submit-btn ${formStatus.isLoading ? 'submitting' : ''}`}
              disabled={formStatus.isLoading}
              whileHover={!formStatus.isLoading ? { scale: 1.05 } : {}}
              whileTap={!formStatus.isLoading ? { scale: 0.95 } : {}}
              variants={itemVariants}
            >
              {formStatus.isLoading ? (
                <>
                  <FontAwesomeIcon icon={faSpinner} className="loading-icon" />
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
              </motion.a>
              
              <motion.a 
                href="https://www.linkedin.com/in/babacd345/" 
                className="social-link linkedin-link"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.2, rotate: -5 }}
                whileTap={{ scale: 0.9 }}
              >
                <FontAwesomeIcon icon={faLinkedin} />
              </motion.a>
              
              <motion.a 
                href="https://www.instagram.com/don8baba/" 
                className="social-link instagram-link"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.2, rotate: 5 }}
                whileTap={{ scale: 0.9 }}
              >
                <FontAwesomeIcon icon={faInstagram} />
              </motion.a>
            </div>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Contact;
