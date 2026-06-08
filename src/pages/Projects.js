import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FaGithub, FaExternalLinkAlt, FaReact, FaNodeJs, FaDatabase, 
  FaMobile, FaCode, FaSearch, FaShieldAlt, FaServer
} from 'react-icons/fa';
import { 
  SiJavascript, SiTypescript, SiPython, SiMongodb,
  SiAmazonwebservices, SiDocker, SiKubernetes, SiTerraform, 
  SiGithubactions, SiBurpsuite, SiSnyk, SiFirebase
} from 'react-icons/si';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import '../styles/Projects.css';

gsap.registerPlugin(ScrollTrigger);

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const sectionRef = useRef(null);

  // GSAP 3D tilt effect on project cards
  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = document.querySelectorAll('.project-card');
      cards.forEach((card) => {
        const handleMouseMove = (e) => {
          const rect = card.getBoundingClientRect();
          const x = e.clientX - rect.left;
          const y = e.clientY - rect.top;
          const centerX = rect.width / 2;
          const centerY = rect.height / 2;
          const rotateX = (y - centerY) / centerY * -8;
          const rotateY = (x - centerX) / centerX * 8;
          gsap.to(card, {
            rotateX,
            rotateY,
            transformPerspective: 800,
            duration: 0.4,
            ease: 'power2.out',
          });
        };
        const handleMouseLeave = () => {
          gsap.to(card, {
            rotateX: 0,
            rotateY: 0,
            duration: 0.6,
            ease: 'elastic.out(1, 0.5)',
          });
        };
        card.addEventListener('mousemove', handleMouseMove);
        card.addEventListener('mouseleave', handleMouseLeave);
      });
    }, sectionRef);
    return () => ctx.revert();
  }, [activeFilter, searchTerm]);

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
      description: 'Boutique en ligne complète avec panier d\'achats, système de paiement Stripe, gestion des produits et interface d\'administration. Design moderne et responsive.',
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
      title: 'Pipeline CI/CD Multi-Environnement',
      description: 'Pipeline d\'intégration et déploiement continu avec GitHub Actions, tests automatisés, analyse de code, staging et production. Déploiement blue-green avec rollback automatique.',
      category: 'devops',
      technologies: ['GitHub Actions', 'Docker', 'AWS', 'Terraform', 'Bash'],
      imageUrl: '/assets/images/cicd-pipeline.jpg',
      githubUrl: 'https://github.com/babacar/cicd-pipeline',
      liveUrl: '',
      featured: true,
      status: 'completed'
    },
    {
      id: 6,
      title: 'Infrastructure as Code - Cloud AWS',
      description: 'Provisionnement automatisé d\'une infrastructure cloud complète : VPC, ECS Fargate, RDS, ALB, CloudFront et monitoring. Le tout versionné et reproductible.',
      category: 'devops',
      technologies: ['Terraform', 'AWS', 'Docker', 'CloudWatch', 'Python'],
      imageUrl: '/assets/images/iac-aws.jpg',
      githubUrl: 'https://github.com/babacar/iac-aws-infra',
      liveUrl: '',
      featured: false,
      status: 'completed'
    },
    {
      id: 7,
      title: 'Orchestration Kubernetes - Microservices',
      description: 'Déploiement d\'une architecture microservices sur Kubernetes avec Helm charts, auto-scaling, service mesh Istio et observabilité complète via Prometheus/Grafana.',
      category: 'devops',
      technologies: ['Kubernetes', 'Docker', 'Helm', 'Prometheus', 'Grafana'],
      imageUrl: '/assets/images/k8s-microservices.jpg',
      githubUrl: 'https://github.com/babacar/k8s-microservices',
      liveUrl: '',
      featured: true,
      status: 'in-progress'
    },
    {
      id: 8,
      title: 'Scanner de Vulnérabilités Web',
      description: 'Outil automatisé de détection de failles OWASP Top 10 : injection SQL, XSS, CSRF, SSRF. Génère des rapports détaillés avec niveaux de criticité et recommandations de remédiation.',
      category: 'security',
      technologies: ['Python', 'Burp Suite', 'OWASP ZAP', 'SQLMap', 'Docker'],
      imageUrl: '/assets/images/vuln-scanner.jpg',
      githubUrl: 'https://github.com/babacar/web-vuln-scanner',
      liveUrl: '',
      featured: true,
      status: 'completed'
    },
    {
      id: 9,
      title: 'SIEM & Monitoring de Sécurité',
      description: 'Plateforme de surveillance centralisée avec collecte de logs, détection d\'anomalies par machine learning, alerting en temps réel et tableaux de bord de sécurité.',
      category: 'security',
      technologies: ['Python', 'Elasticsearch', 'Kibana', 'Docker', 'Snyk'],
      imageUrl: '/assets/images/siem-monitoring.jpg',
      githubUrl: 'https://github.com/babacar/siem-platform',
      liveUrl: '',
      featured: true,
      status: 'in-progress'
    },
    {
      id: 10,
      title: 'Application Mobile React Native',
      description: 'App mobile cross-platform iOS & Android avec authentification biométrique, mode offline-first, notifications push et synchronisation cloud. UX native et animations 60fps.',
      category: 'mobile',
      technologies: ['React Native', 'TypeScript', 'Firebase', 'Redux', 'Reanimated'],
      imageUrl: '/assets/images/mobile-app.jpg',
      githubUrl: 'https://github.com/babacar/mobile-app-rn',
      liveUrl: 'https://expo.dev/@babacar/mobile-app',
      featured: true,
      status: 'in-progress'
    }
  ];

  const categories = [
    { id: 'all', label: 'Tous les projets', icon: FaCode },
    { id: 'fullstack', label: 'Full-Stack', icon: FaReact },
    { id: 'frontend', label: 'Frontend', icon: FaCode },
    { id: 'backend', label: 'Backend', icon: FaDatabase },
    { id: 'devops', label: 'DevOps', icon: FaServer },
    { id: 'security', label: 'Sécurité', icon: FaShieldAlt },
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
      'AWS': SiAmazonwebservices,
      'Docker': SiDocker,
      'Kubernetes': SiKubernetes,
      'Terraform': SiTerraform,
      'GitHub Actions': SiGithubactions,
      'Burp Suite': SiBurpsuite,
      'Snyk': SiSnyk,
      'Firebase': SiFirebase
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
      ref={sectionRef}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.05 }}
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
