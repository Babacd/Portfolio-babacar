import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FaGithub, FaExternalLinkAlt, FaReact, FaNodeJs, FaDatabase, 
  FaMobile, FaCode, FaSearch
} from 'react-icons/fa';
import { 
  SiJavascript, SiTypescript, SiPython, SiMongodb, SiPostgresql, 
  SiFirebase, SiAmazonwebservices, SiDocker, SiFigma, SiTailwindcss
} from 'react-icons/si';
import '../styles/Projects.css';

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const projects = [
    {
      id: 1,
      title: 'Portfolio Personnel Ultra-Moderne',
      description: 'Portfolio développeur avec design spatial, animations 3D et effets glassmorphism. Navigation responsive parfaite et intégration WhatsApp pour contact direct.',
      category: 'frontend',
      technologies: ['React', 'Framer Motion', 'CSS3', 'JavaScript', 'Responsive Design'],
      imageUrl: '/assets/images/portfolio-project.jpg',
      githubUrl: 'https://github.com/Babacd/Portfolio-babacar',
      liveUrl: 'https://portfolio-babacar.netlify.app',
      featured: true,
      status: 'completed'
    },
    {
      id: 2,
      title: 'Application E-Commerce React',
      description: 'Boutique en ligne complète avec panier d\'achats, système de paiement, gestion des produits et interface d\'administration. Design moderne et responsive.',
      category: 'fullstack',
      technologies: ['React', 'Node.js', 'MongoDB', 'Express', 'Stripe API'],
      imageUrl: '/assets/images/ecommerce-project.jpg',
      githubUrl: 'https://github.com/babacar/ecommerce-react',
      liveUrl: 'https://ecommerce-babacar.netlify.app',
      featured: true,
      status: 'completed'
    },
    {
      id: 3,
      title: 'Dashboard Analytics & Visualisation',
      description: 'Tableau de bord interactif avec graphiques en temps réel, rapports automatisés et système de notifications. Interface intuitive pour le suivi des KPI.',
      category: 'frontend',
      technologies: ['React', 'Chart.js', 'TypeScript', 'Material-UI', 'API REST'],
      imageUrl: '/assets/images/analytics-dashboard.jpg',
      githubUrl: 'https://github.com/babacar/analytics-dashboard',
      liveUrl: 'https://dashboard-babacar.netlify.app',
      featured: false,
      status: 'completed'
    },
    {
      id: 4,
      title: 'API REST avec Node.js',
      description: 'API robuste avec authentification JWT, validation des données, gestion des erreurs et documentation Swagger. Architecture scalable et sécurisée.',
      category: 'backend',
      technologies: ['Node.js', 'Express', 'MongoDB', 'JWT', 'Swagger'],
      imageUrl: '/assets/images/api-gateway.jpg',
      githubUrl: 'https://github.com/babacar/api-nodejs',
      liveUrl: 'https://api-babacar.herokuapp.com/docs',
      featured: false,
      status: 'completed'
    },
    {
      id: 5,
      title: 'Application Mobile React Native',
      description: 'App mobile cross-platform avec navigation native, intégration caméra, notifications push et synchronisation offline. Design Material et iOS.',
      category: 'mobile',
      technologies: ['React Native', 'Expo', 'Firebase', 'AsyncStorage', 'Push Notifications'],
      imageUrl: '/assets/images/mobile-app.jpg',
      githubUrl: 'https://github.com/babacar/mobile-app-rn',
      liveUrl: 'https://expo.dev/@babacar/mobile-app',
      featured: true,
      status: 'in-progress'
    },
    {
      id: 6,
      title: 'Système de Gestion Scolaire',
      description: 'Plateforme complète de gestion d\'établissement scolaire avec modules élèves, professeurs, notes et planning. Interface moderne et fonctionnelle.',
      category: 'fullstack',
      technologies: ['React', 'Laravel', 'MySQL', 'Bootstrap', 'PDF Generator'],
      imageUrl: '/assets/images/school-management.jpg',
      githubUrl: 'https://github.com/babacar/school-management',
      liveUrl: 'https://school-babacar.herokuapp.com',
      featured: false,
      status: 'completed'
    },
    {
      id: 7,
      title: 'Bot Discord Intelligent',
      description: 'Bot Discord multifonctionnel avec commandes personnalisées, modération automatique, système de niveaux et intégration API musicale.',
      category: 'backend',
      technologies: ['Python', 'Discord.py', 'SQLite', 'YouTube API', 'Heroku'],
      imageUrl: '/assets/images/discord-bot.jpg',
      githubUrl: 'https://github.com/babacar/discord-bot',
      liveUrl: 'https://discord.com/invite/bot-babacar',
      featured: false,
      status: 'completed'
    },
    {
      id: 8,
      title: 'Landing Page Business',
      description: 'Site vitrine moderne pour entreprise avec animations CSS, formulaire de contact, optimisation SEO et design responsive. Performance optimisée.',
      category: 'frontend',
      technologies: ['HTML5', 'CSS3', 'JavaScript', 'SASS', 'Webpack'],
      imageUrl: '/assets/images/landing-page.jpg',
      githubUrl: 'https://github.com/babacar/business-landing',
      liveUrl: 'https://business-babacar.netlify.app',
      featured: false,
      status: 'completed'
    }
  ];

  const categories = [
    { id: 'all', label: 'Tous les projets', icon: FaCode },
    { id: 'fullstack', label: 'Full-Stack', icon: FaReact },
    { id: 'frontend', label: 'Frontend', icon: FaCode },
    { id: 'backend', label: 'Backend', icon: FaDatabase },
    { id: 'mobile', label: 'Mobile', icon: FaMobile }
  ];

  const getTechIcon = (tech) => {
    const icons = {
      'React': FaReact,
      'React Native': FaReact,
      'Node.js': FaNodeJs,
      'JavaScript': SiJavascript,
      'TypeScript': SiTypescript,
      'Python': SiPython,
      'MongoDB': SiMongodb,
      'PostgreSQL': SiPostgresql,
      'Firebase': SiFirebase,
      'AWS': SiAmazonwebservices,
      'Docker': SiDocker,
      'Figma API': SiFigma,
      'Tailwind': SiTailwindcss
    };
    return icons[tech] || FaCode;
  };

  const filteredProjects = projects.filter(project => {
    const matchesFilter = activeFilter === 'all' || project.category === activeFilter;
    const matchesSearch = project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.technologies.some(tech => tech.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesFilter && matchesSearch;
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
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

  const cardVariants = {
    hidden: { y: 50, opacity: 0, scale: 0.9 },
    visible: {
      y: 0,
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    },
    exit: {
      y: -50,
      opacity: 0,
      scale: 0.9,
      transition: {
        duration: 0.3
      }
    }
  };

  // Effet de particules spatial mais plus subtil - optimized with proper cleanup
  useEffect(() => {
    const particlesCreated = [];
    
    const createParticle = () => {
      const container = document.querySelector('.projects-section');
      if (!container) return;
      
      const particle = document.createElement('div');
      particle.className = 'space-particle';
      particle.style.left = Math.random() * 100 + '%';
      particle.style.animationDuration = (Math.random() * 4 + 3) + 's';
      particle.style.opacity = Math.random() * 0.2 + 0.05;
      
      container.appendChild(particle);
      particlesCreated.push(particle);
      
      // Auto-remove after animation
      setTimeout(() => {
        if (container.contains(particle)) {
          container.removeChild(particle);
          const index = particlesCreated.indexOf(particle);
          if (index > -1) particlesCreated.splice(index, 1);
        }
      }, 7000);
    };

    // Create particles less frequently for performance
    const particleInterval = setInterval(createParticle, 2000);
    
    // Cleanup function
    return () => {
      clearInterval(particleInterval);
      particlesCreated.forEach(particle => {
        if (particle.parentNode) {
          particle.parentNode.removeChild(particle);
        }
      });
    };
  }, []);

  return (
    <motion.section 
      id="REALISATIONS" 
      className="projects-section"
      initial="hidden"
      animate="visible"
      variants={containerVariants}
    >
      {/* Fond spatial animé */}
      <div className="space-background">
        <div className="nebula nebula-1"></div>
        <div className="nebula nebula-2"></div>
        <div className="nebula nebula-3"></div>
      </div>

      <div className="projects-container">
        {/* Header simple */}
        <motion.div className="projects-header" variants={itemVariants}>
          <h1 className="projects-title">
            <span className="gradient-text">Mes Réalisations</span>
          </h1>
          <p className="projects-subtitle">
            Découvrez mes projets les plus récents et les technologies que j'utilise 
            pour créer des solutions innovantes et performantes.
          </p>
        </motion.div>

        {/* Search and Filters simples */}
        <motion.div className="projects-controls" variants={itemVariants}>
          <div className="search-container">
            <FaSearch className="search-icon" />
            <input
              type="text"
              placeholder="Rechercher un projet ou une technologie..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>
          
          <div className="category-filters">
            {categories.map(category => {
              const IconComponent = category.icon;
              return (
                <motion.button
                  key={category.id}
                  className={`filter-btn ${activeFilter === category.id ? 'active' : ''}`}
                  onClick={() => setActiveFilter(category.id)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <IconComponent />
                  <span>{category.label}</span>
                </motion.button>
              );
            })}
          </div>
        </motion.div>

        {/* Projects Grid simplifié */}
        <motion.div className="projects-grid" variants={containerVariants}>
          <AnimatePresence mode="wait">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                className={`project-card ${project.featured ? 'featured' : ''}`}
                variants={cardVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                layout
                whileHover={{ y: -10 }}
              >
                <div className="project-image-container">
                  <img 
                    src={project.imageUrl} 
                    alt={project.title}
                    className="project-image"
                  />
                  {project.featured && (
                    <div className="featured-badge">
                      Projet Phare
                    </div>
                  )}
                </div>

                <div className="project-content">
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-description">{project.description}</p>

                  <div className="project-technologies">
                    {project.technologies.map((tech) => {
                      const TechIcon = getTechIcon(tech);
                      return (
                        <span key={tech} className="tech-badge">
                          <TechIcon />
                          <span>{tech}</span>
                        </span>
                      );
                    })}
                  </div>

                  <div className="project-actions">
                    <a 
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="action-btn github-btn"
                    >
                      <FaGithub />
                      <span>Code</span>
                    </a>
                    
                    <a 
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="action-btn demo-btn"
                    >
                      <FaExternalLinkAlt />
                      <span>Démo</span>
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default Projects;
