// src/components/Scene3D.js - CSS-based animated background (React 18 compatible)
// Replaced Three.js due to react-three/fiber compatibility issues
import React, { useEffect, useRef } from 'react';

// Animated starfield using CSS and vanilla JS
const Scene3D = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Create stars
    const starsCount = 150;
    const stars = [];

    for (let i = 0; i < starsCount; i++) {
      const star = document.createElement('div');
      star.className = 'star';
      
      // Random position
      star.style.left = `${Math.random() * 100}%`;
      star.style.top = `${Math.random() * 100}%`;
      
      // Random size (1-3px)
      const size = Math.random() * 2 + 1;
      star.style.width = `${size}px`;
      star.style.height = `${size}px`;
      
      // Random animation delay and duration
      star.style.animationDelay = `${Math.random() * 5}s`;
      star.style.animationDuration = `${Math.random() * 3 + 2}s`;
      
      container.appendChild(star);
      stars.push(star);
    }

    // Create floating orbs
    const orbsCount = 5;
    const orbs = [];

    for (let i = 0; i < orbsCount; i++) {
      const orb = document.createElement('div');
      orb.className = 'floating-orb';
      
      orb.style.left = `${20 + Math.random() * 60}%`;
      orb.style.top = `${20 + Math.random() * 60}%`;
      
      const size = Math.random() * 200 + 100;
      orb.style.width = `${size}px`;
      orb.style.height = `${size}px`;
      
      orb.style.animationDelay = `${Math.random() * 10}s`;
      orb.style.animationDuration = `${Math.random() * 20 + 20}s`;
      
      container.appendChild(orb);
      orbs.push(orb);
    }

    // Cleanup
    return () => {
      stars.forEach(star => star.remove());
      orbs.forEach(orb => orb.remove());
    };
  }, []);

  return (
    <>
      <style>{`
        .scene3d-container {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          z-index: -1;
          pointer-events: none;
          background: linear-gradient(135deg, #0a0a0a 0%, #1a1a2e 50%, #16213e 100%);
          overflow: hidden;
        }

        .star {
          position: absolute;
          background: #ffffff;
          border-radius: 50%;
          animation: twinkle 3s ease-in-out infinite;
          box-shadow: 0 0 6px 2px rgba(255, 255, 255, 0.3);
        }

        @keyframes twinkle {
          0%, 100% {
            opacity: 0.3;
            transform: scale(1);
          }
          50% {
            opacity: 1;
            transform: scale(1.2);
          }
        }

        .floating-orb {
          position: absolute;
          border-radius: 50%;
          background: radial-gradient(circle at 30% 30%,
            rgba(102, 126, 234, 0.15) 0%,
            rgba(118, 75, 162, 0.08) 50%,
            transparent 70%
          );
          animation: floatOrb 20s ease-in-out infinite;
          filter: blur(40px);
        }

        @keyframes floatOrb {
          0%, 100% {
            transform: translate(0, 0) scale(1);
          }
          25% {
            transform: translate(30px, -20px) scale(1.1);
          }
          50% {
            transform: translate(-20px, 30px) scale(0.9);
          }
          75% {
            transform: translate(-30px, -10px) scale(1.05);
          }
        }

        /* Shooting stars */
        .scene3d-container::before,
        .scene3d-container::after {
          content: '';
          position: absolute;
          width: 100px;
          height: 2px;
          background: linear-gradient(90deg, transparent, #fff, transparent);
          animation: shootingStar 8s linear infinite;
          opacity: 0;
        }

        .scene3d-container::before {
          top: 20%;
          animation-delay: 2s;
        }

        .scene3d-container::after {
          top: 60%;
          animation-delay: 5s;
        }

        @keyframes shootingStar {
          0% {
            left: -10%;
            opacity: 0;
          }
          5% {
            opacity: 1;
          }
          15% {
            left: 110%;
            opacity: 0;
          }
          100% {
            left: 110%;
            opacity: 0;
          }
        }

        /* Orbital rings */
        .orbital-ring {
          position: absolute;
          top: 50%;
          left: 50%;
          border: 1px solid rgba(102, 126, 234, 0.1);
          border-radius: 50%;
          transform: translate(-50%, -50%) rotateX(60deg);
          animation: rotateRing 30s linear infinite;
        }

        .orbital-ring:nth-child(1) {
          width: 300px;
          height: 300px;
        }

        .orbital-ring:nth-child(2) {
          width: 500px;
          height: 500px;
          animation-duration: 40s;
          animation-direction: reverse;
          border-color: rgba(118, 75, 162, 0.08);
        }

        .orbital-ring:nth-child(3) {
          width: 700px;
          height: 700px;
          animation-duration: 50s;
          border-color: rgba(240, 147, 251, 0.05);
        }

        @keyframes rotateRing {
          from {
            transform: translate(-50%, -50%) rotateX(60deg) rotateZ(0deg);
          }
          to {
            transform: translate(-50%, -50%) rotateX(60deg) rotateZ(360deg);
          }
        }

        /* Reduced motion support */
        @media (prefers-reduced-motion: reduce) {
          .star,
          .floating-orb,
          .orbital-ring,
          .scene3d-container::before,
          .scene3d-container::after {
            animation: none !important;
          }
          .star {
            opacity: 0.5;
          }
        }
      `}</style>
      <div className="scene3d-container" ref={containerRef}>
        <div className="orbital-ring"></div>
        <div className="orbital-ring"></div>
        <div className="orbital-ring"></div>
      </div>
    </>
  );
};

export default Scene3D;
