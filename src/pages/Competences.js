import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { 
  FaReact, FaJs, FaHtml5, FaCss3Alt, FaNode, FaPython, 
  FaGitAlt, FaDocker, FaAws, FaFigma, FaBootstrap 
} from 'react-icons/fa';
import { 
  SiTypescript, SiMongodb, SiPostgresql, SiExpress, 
  SiTailwindcss, SiNextdotjs, SiFirebase, SiRedux,
  SiMysql, SiLinux, SiPostman, SiVscodium,
  SiKubernetes, SiJenkins, SiGithubactions, SiTerraform,
  SiNginx, SiAnsible, SiPrometheus, SiGrafana,
  SiWireshark, SiKalilinux, SiBurpsuite, SiOpenzeppelin,
  SiSnyk, SiHashicorp
} from 'react-icons/si';
import { FaShieldAlt, FaLock } from 'react-icons/fa';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import '../styles/Competences.css';

gsap.registerPlugin(ScrollTrigger);

const Competences = () => {
  const [activeCategory, setActiveCategory] = useState('frontend');
  const [hoveredSkill, setHoveredSkill] = useState(null);
  const sectionRef = useRef(null);
  const statsRef = useRef(null);

  // GSAP counter animations for stats
  useEffect(() => {
    const ctx = gsap.context(() => {
      if (!statsRef.current) return;
      const statNumbers = statsRef.current.querySelectorAll('.stat-number');
      statNumbers.forEach((el) => {
        const target = parseInt(el.textContent);
        if (isNaN(target)) return;
        const suffix = el.textContent.replace(/\d+/, '');
        const counter = { value: 0 };
        gsap.to(counter, {
          value: target,
          duration: 2.5,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 90%',
            toggleActions: 'play none none none',
          },
          onUpdate: () => {
            el.textContent = Math.round(counter.value) + suffix;
          },
        });
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const skillsData = {
    frontend: [
      { name: 'React', level: 95, icon: FaReact, color: '#61DAFB', description: 'Framework JavaScript moderne' },
      { name: 'JavaScript', level: 90, icon: FaJs, color: '#F7DF1E', description: 'Langage de programmation web' },
      { name: 'TypeScript', level: 85, icon: SiTypescript, color: '#3178C6', description: 'JavaScript avec typage statique' },
      { name: 'HTML5', level: 95, icon: FaHtml5, color: '#E34F26', description: 'Langage de balisage web' },
      { name: 'CSS3', level: 90, icon: FaCss3Alt, color: '#1572B6', description: 'Feuilles de style cascadées' },
      { name: 'Tailwind CSS', level: 88, icon: SiTailwindcss, color: '#06B6D4', description: 'Framework CSS utilitaire' },
      { name: 'Bootstrap', level: 85, icon: FaBootstrap, color: '#7952B3', description: 'Framework CSS responsive' },
      { name: 'Next.js', level: 80, icon: SiNextdotjs, color: '#000000', description: 'Framework React full-stack' }
    ],
    backend: [
      { name: 'Node.js', level: 85, icon: FaNode, color: '#339933', description: 'Runtime JavaScript côté serveur' },
      { name: 'Express.js', level: 80, icon: SiExpress, color: '#000000', description: 'Framework web pour Node.js' },
      { name: 'Python', level: 75, icon: FaPython, color: '#3776AB', description: 'Langage de programmation polyvalent' },
      { name: 'MongoDB', level: 70, icon: SiMongodb, color: '#47A248', description: 'Base de données NoSQL' },
      { name: 'PostgreSQL', level: 68, icon: SiPostgresql, color: '#336791', description: 'Base de données relationnelle' },
      { name: 'MySQL', level: 65, icon: SiMysql, color: '#4479A1', description: 'Système de gestion de base de données' },
      { name: 'Firebase', level: 75, icon: SiFirebase, color: '#FFCA28', description: 'Plateforme de développement Google' }
    ],
    devops: [
      { name: 'Docker', level: 75, icon: FaDocker, color: '#2496ED', description: 'Conteneurisation d\'applications' },
      { name: 'Kubernetes', level: 65, icon: SiKubernetes, color: '#326CE5', description: 'Orchestration de conteneurs' },
      { name: 'AWS', level: 65, icon: FaAws, color: '#FF9900', description: 'Services cloud Amazon' },
      { name: 'GitHub Actions', level: 80, icon: SiGithubactions, color: '#2088FF', description: 'CI/CD automatisé' },
      { name: 'Jenkins', level: 60, icon: SiJenkins, color: '#D24939', description: 'Serveur d\'automatisation CI/CD' },
      { name: 'Terraform', level: 60, icon: SiTerraform, color: '#7B42BC', description: 'Infrastructure as Code' },
      { name: 'Nginx', level: 70, icon: SiNginx, color: '#009639', description: 'Serveur web & reverse proxy' },
      { name: 'Ansible', level: 55, icon: SiAnsible, color: '#EE0000', description: 'Automatisation de configuration' }
    ],
    security: [
      { name: 'OWASP', level: 70, icon: FaShieldAlt, color: '#FF6633', description: 'Sécurité des applications web' },
      { name: 'Burp Suite', level: 65, icon: SiBurpsuite, color: '#FF6633', description: 'Test de pénétration web' },
      { name: 'Wireshark', level: 60, icon: SiWireshark, color: '#1679A7', description: 'Analyse de paquets réseau' },
      { name: 'Kali Linux', level: 60, icon: SiKalilinux, color: '#557C94', description: 'Distribution pentest' },
      { name: 'Vault', level: 55, icon: SiHashicorp, color: '#FFEC6E', description: 'Gestion des secrets' },
      { name: 'Snyk', level: 65, icon: SiSnyk, color: '#4C4A73', description: 'Sécurité des dépendances' },
      { name: 'SSL/TLS', level: 75, icon: FaLock, color: '#00B140', description: 'Chiffrement & certificats' },
      { name: 'OpenZeppelin', level: 60, icon: SiOpenzeppelin, color: '#4E5EE4', description: 'Smart contracts sécurisés' }
    ],
    tools: [
      { name: 'Git', level: 85, icon: FaGitAlt, color: '#F05032', description: 'Système de contrôle de version' },
      { name: 'VS Code', level: 95, icon: SiVscodium, color: '#007ACC', description: 'Éditeur de code source' },
      { name: 'Figma', level: 75, icon: FaFigma, color: '#F24E1E', description: 'Outil de design UI/UX' },
      { name: 'Postman', level: 80, icon: SiPostman, color: '#FF6C37', description: 'Outil de test d\'API' },
      { name: 'Linux', level: 70, icon: SiLinux, color: '#FCC624', description: 'Système d\'exploitation' },
      { name: 'Redux', level: 75, icon: SiRedux, color: '#764ABC', description: 'Gestionnaire d\'état pour React' }
    ]
  };

  const categories = [
    { id: 'frontend', name: 'Frontend', icon: '🎨' },
    { id: 'backend', name: 'Backend', icon: '⚙️' },
    { id: 'devops', name: 'DevOps', icon: '🚀' },
    { id: 'security', name: 'Sécurité', icon: '🔒' },
    { id: 'tools', name: 'Outils', icon: '🛠️' }
  ];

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
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5
      }
    }
  };

  const progressVariants = {
    initial: { width: 0 },
    animate: (level) => ({
      width: `${level}%`,
      transition: {
        duration: 1.5,
        delay: 0.2,
        ease: "easeOut"
      }
    })
  };

  return (
    <motion.section 
      id="COMPETENCES" 
      className="competences-section"
      ref={sectionRef}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      variants={containerVariants}
    >
      <div className="competences-container">
        <motion.div className="competences-header" variants={itemVariants}>
          <h2 className="competences-title">
            <span className="gradient-text">Mes Compétences</span>
          </h2>
          <p className="competences-subtitle">
            Technologies et outils que je maîtrise pour créer des solutions innovantes
          </p>
        </motion.div>

        <motion.div className="category-tabs" variants={itemVariants}>
          {categories.map((category) => (
            <button
              key={category.id}
              className={`category-tab ${activeCategory === category.id ? 'active' : ''}`}
              onClick={() => setActiveCategory(category.id)}
            >
              <span className="category-icon">{category.icon}</span>
              {category.name}
            </button>
          ))}
        </motion.div>

        <motion.div 
          className="skills-grid"
          key={activeCategory}
          initial="hidden"
          animate="visible"
          variants={containerVariants}
        >
          {skillsData[activeCategory].map((skill, index) => {
            const IconComponent = skill.icon;
            return (
              <motion.div
                key={skill.name}
                className={`skill-card ${hoveredSkill === skill.name ? 'hovered' : ''}`}
                variants={itemVariants}
                whileHover={{ 
                  scale: 1.05,
                  rotateY: 5,
                  z: 50
                }}
                onHoverStart={() => setHoveredSkill(skill.name)}
                onHoverEnd={() => setHoveredSkill(null)}
              >
                <div className="skill-header">
                  <div className="skill-icon" style={{ color: skill.color }}>
                    <IconComponent />
                  </div>
                  <div className="skill-info">
                    <h3 className="skill-name">{skill.name}</h3>
                    <p className="skill-description">{skill.description}</p>
                  </div>
                </div>
                
                <div className="skill-progress">
                  <div className="progress-info">
                    <span className="progress-label">Niveau</span>
                    <span className="progress-value">{skill.level}%</span>
                  </div>
                  <div className="progress-bar">
                    <motion.div 
                      className="progress-fill"
                      style={{ backgroundColor: skill.color }}
                      variants={progressVariants}
                      initial="initial"
                      whileInView="animate"
                      viewport={{ once: true }}
                      custom={skill.level}
                    />
                  </div>
                </div>

                <div className="skill-overlay">
                  <div className="skill-details">
                    <span className="skill-level-text">
                      {skill.level >= 90 ? 'Expert' : 
                       skill.level >= 80 ? 'Avancé' : 
                       skill.level >= 70 ? 'Intermédiaire' : 'Débutant'}
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        <motion.div className="competences-footer" variants={itemVariants} ref={statsRef}>
          <div className="stats-grid">
            <div className="stat-item">
              <span className="stat-number">36+</span>
              <span className="stat-label">Technologies</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">2+</span>
              <span className="stat-label">Années d'expérience</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">10+</span>
              <span className="stat-label">Projets réalisés</span>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default Competences;