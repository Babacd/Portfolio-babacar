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
      title: 'E-Commerce Platform',
      description: 'Plateforme e-commerce complète avec gestion des stocks, paiements intégrés et tableau de bord administrateur. Architecture microservices avec React et Node.js.',
      category: 'fullstack',
      technologies: ['React', 'Node.js', 'MongoDB', 'Stripe', 'AWS'],
      imageUrl: '/assets/images/ecommerce-project.jpg',
      githubUrl: 'https://github.com/babacar/ecommerce-platform',
      liveUrl: 'https://ecommerce-demo.com',
      featured: true,
      status: 'completed'
    },
    {
      id: 2,
      title: 'Application Mobile Banking',
      description: 'App mobile de banking avec authentification biométrique, virements instantanés et gestion de budget. Interface moderne et sécurisée.',
      category: 'mobile',
      technologies: ['React Native', 'Node.js', 'PostgreSQL', 'Firebase'],
      imageUrl: '/assets/images/banking-app.jpg',
      githubUrl: 'https://github.com/babacar/banking-app',
      liveUrl: 'https://play.google.com/store/banking-app',
      featured: true,
      status: 'completed'
    },
    {
      id: 3,
      title: 'Dashboard Analytics',
      description: 'Tableau de bord analytics en temps réel avec visualisations interactives, rapports automatisés et intégrations API multiples.',
      category: 'frontend',
      technologies: ['React', 'TypeScript', 'D3.js', 'Python', 'Docker'],
      imageUrl: '/assets/images/analytics-dashboard.jpg',
      githubUrl: 'https://github.com/babacar/analytics-dashboard',
      liveUrl: 'https://analytics-demo.com',
      featured: false,
      status: 'completed'
    },
    {
      id: 4,
      title: 'API Gateway Microservices',
      description: 'Architecture microservices avec API Gateway, authentification JWT, rate limiting et monitoring avancé. Déployée sur AWS.',
      category: 'backend',
      technologies: ['Node.js', 'Express', 'Docker', 'AWS', 'Redis'],
      imageUrl: '/assets/images/api-gateway.jpg',
      githubUrl: 'https://github.com/babacar/api-gateway',
      liveUrl: 'https://api-docs.com',
      featured: false,
      status: 'completed'
    },
    {
      id: 5,
      title: 'Plateforme de Streaming',
      description: 'Plateforme de streaming vidéo avec chat en temps réel, système de recommandations et transcoding automatique.',
      category: 'fullstack',
      technologies: ['React', 'Node.js', 'MongoDB', 'WebRTC', 'FFmpeg'],
      imageUrl: '/assets/images/streaming-platform.jpg',
      githubUrl: 'https://github.com/babacar/streaming-platform',
      liveUrl: 'https://streaming-demo.com',
      featured: true,
      status: 'in-progress'
    },
    {
      id: 6,
      title: 'Portfolio Designer',
      description: 'Générateur de portfolios avec drag & drop, templates personnalisables et intégration CMS. Interface intuitive pour créateurs.',
      category: 'frontend',
      technologies: ['React', 'Tailwind', 'Figma API', 'Headless CMS'],
      imageUrl: '/assets/images/portfolio-builder.jpg',
      githubUrl: 'https://github.com/babacar/portfolio-builder',
      liveUrl: 'https://portfolio-builder.com',
      featured: false,
      status: 'planning'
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

  // Effet de particules spatial mais plus subtil
  useEffect(() => {
    const createParticle = () => {
      const particle = document.createElement('div');
      particle.className = 'space-particle';
      particle.style.left = Math.random() * 100 + '%';
      particle.style.animationDuration = (Math.random() * 4 + 3) + 's';
      particle.style.opacity = Math.random() * 0.3 + 0.1;
      
      const container = document.querySelector('.projects-section');
      if (container) {
        container.appendChild(particle);
        
        setTimeout(() => {
          if (container.contains(particle)) {
            container.removeChild(particle);
          }
        }, 7000);
      }
    };

    const particleInterval = setInterval(createParticle, 1000);
    return () => clearInterval(particleInterval);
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
