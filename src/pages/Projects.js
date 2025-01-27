// src/pages/Projects.js
import React from 'react';
import '../styles/Projects.css';

const projects = [
  {
    title: 'Projet 1',
    description: 'Description du projet 1. Lorem ipsum dolor sit amet.',
    imageUrl: '../assets/images/images.jpeg',
    link: '../assets/images/images.jpeg'
  },
  {
    title: 'Projet 2',
    description: 'Description du projet 2. Lorem ipsum dolor sit amet.',
    imageUrl: '../assets/images/images.jpeg',
    link: '../assets/images/images.jpeg'
  },
  {
    title: 'Projet 2',
    description: 'Description du projet ../assets/images/images.jpeg. Lorem ipsum dolor sit amet.',
    imageUrl: '../assets/images/images.jpeg',
    link: '../assets/images/images.jpeg'
  },
  {
    title: 'Projet 2',
    description: 'Description du projet 2. Lorem ipsum dolor sit amet.',
    imageUrl: '../assets/images/images.jpeg',
    link: '../assets/images/images.jpeg'
  },
  {
    title: 'Projet 2',
    description: 'Description du projet 2. Lorem ipsum dolor sit amet.',
    imageUrl: '../assets/images/images.jpeg',
    link: '../assets/images/images.jpeg'
  },{
    title: 'Projet 2',
    description: 'Description du projet 2. Lorem ipsum dolor sit amet.',
    imageUrl: '../assets/images/images.jpeg',
    link: '../assets/images/images.jpeg'
  },{
    title: 'Projet 2',
    description: 'Description du projet 2. Lorem ipsum dolor sit amet.',
    imageUrl: '../assets/images/images.jpeg',
    link: '../assets/images/images.jpeg'
  },{
    title: 'Projet 2',
    description: 'Description du projet 2. Lorem ipsum dolor sit amet.',
    imageUrl: '../assets/images/images.jpeg',
    link: '../assets/images/images.jpeg'
  },
  // Ajoute d'autres projets ici
];

const Projects = () => {
  return (
    <section id="REALISATIONS">
      <h2>Mes Projets</h2>
      <div className="project-container">
        {projects.map((project, index) => (
          <div className="project-card" key={index}>
            <img src={project.imageUrl} alt={project.title} />
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <a href={project.link} className="project-link">En savoir plus</a>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
