import React, { useMemo } from 'react';
import '../styles/SectionDivider.css';

/**
 * SectionDivider — Ultra-premium animated divider between sections.
 * Features: morphing SVG waves, glowing orbs, animated gradient line,
 * floating particles, and a central diamond accent.
 *
 * @param {string} variant - 'wave' | 'aurora' | 'cosmos' | 'energy' (visual style)
 * @param {boolean} flip - Flip the divider vertically
 */
const SectionDivider = ({ variant = 'wave', flip = false }) => {
  // Generate random particles once
  const particles = useMemo(() => {
    return Array.from({ length: 20 }, (_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      size: Math.random() * 3 + 1,
      delay: Math.random() * 5,
      duration: Math.random() * 3 + 4,
      opacity: Math.random() * 0.6 + 0.2,
    }));
  }, []);

  // Generate floating orbs
  const orbs = useMemo(() => {
    return Array.from({ length: 5 }, (_, i) => ({
      id: i,
      left: `${15 + i * 17}%`,
      size: Math.random() * 8 + 4,
      delay: i * 0.8,
      duration: Math.random() * 4 + 5,
    }));
  }, []);

  return (
    <div className={`section-divider divider-${variant} ${flip ? 'divider-flipped' : ''}`}>
      {/* Ambient glow layer */}
      <div className="divider-glow" />

      {/* Floating particles */}
      <div className="divider-particles">
        {particles.map((p) => (
          <span
            key={p.id}
            className="divider-particle"
            style={{
              left: p.left,
              width: `${p.size}px`,
              height: `${p.size}px`,
              animationDelay: `${p.delay}s`,
              animationDuration: `${p.duration}s`,
              opacity: p.opacity,
            }}
          />
        ))}
      </div>

      {/* Glowing orbs */}
      <div className="divider-orbs">
        {orbs.map((o) => (
          <span
            key={o.id}
            className="divider-orb"
            style={{
              left: o.left,
              width: `${o.size}px`,
              height: `${o.size}px`,
              animationDelay: `${o.delay}s`,
              animationDuration: `${o.duration}s`,
            }}
          />
        ))}
      </div>

      {/* SVG Morphing Waves */}
      {(variant === 'wave' || variant === 'aurora') && (
        <svg
          className="divider-waves"
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id={`waveGrad1-${variant}`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#667eea" stopOpacity="0.4" />
              <stop offset="50%" stopColor="#f093fb" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#667eea" stopOpacity="0.4" />
            </linearGradient>
            <linearGradient id={`waveGrad2-${variant}`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#764ba2" stopOpacity="0.25" />
              <stop offset="50%" stopColor="#667eea" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#f093fb" stopOpacity="0.25" />
            </linearGradient>
            <linearGradient id={`waveGrad3-${variant}`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#f093fb" stopOpacity="0.15" />
              <stop offset="50%" stopColor="#764ba2" stopOpacity="0.1" />
              <stop offset="100%" stopColor="#667eea" stopOpacity="0.15" />
            </linearGradient>
          </defs>

          {/* Wave 1 — Most prominent */}
          <path
            className="wave wave-1"
            fill={`url(#waveGrad1-${variant})`}
            d="M0,60 C240,100 480,20 720,60 C960,100 1200,20 1440,60 L1440,120 L0,120 Z"
          />

          {/* Wave 2 — Middle layer */}
          <path
            className="wave wave-2"
            fill={`url(#waveGrad2-${variant})`}
            d="M0,80 C360,40 720,110 1080,50 C1260,30 1380,70 1440,80 L1440,120 L0,120 Z"
          />

          {/* Wave 3 — Subtle back layer */}
          <path
            className="wave wave-3"
            fill={`url(#waveGrad3-${variant})`}
            d="M0,90 C180,60 360,100 540,70 C720,40 900,100 1080,60 C1260,40 1380,80 1440,90 L1440,120 L0,120 Z"
          />
        </svg>
      )}

      {/* Cosmos variant — rotating rings */}
      {variant === 'cosmos' && (
        <div className="cosmos-rings">
          <div className="cosmos-ring ring-1" />
          <div className="cosmos-ring ring-2" />
          <div className="cosmos-ring ring-3" />
        </div>
      )}

      {/* Energy variant — electric lines */}
      {variant === 'energy' && (
        <svg
          className="energy-lines"
          viewBox="0 0 1440 60"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="energyGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="transparent" />
              <stop offset="20%" stopColor="#667eea" />
              <stop offset="50%" stopColor="#f093fb" />
              <stop offset="80%" stopColor="#667eea" />
              <stop offset="100%" stopColor="transparent" />
            </linearGradient>
          </defs>
          <line
            className="energy-line line-1"
            x1="0" y1="30" x2="1440" y2="30"
            stroke="url(#energyGrad)" strokeWidth="1"
          />
          <line
            className="energy-line line-2"
            x1="0" y1="25" x2="1440" y2="35"
            stroke="url(#energyGrad)" strokeWidth="0.5"
          />
          <line
            className="energy-line line-3"
            x1="0" y1="35" x2="1440" y2="25"
            stroke="url(#energyGrad)" strokeWidth="0.5"
          />
        </svg>
      )}

      {/* Central animated gradient line */}
      <div className="divider-line-wrapper">
        <div className="divider-line" />
        <div className="divider-diamond">
          <div className="diamond-inner" />
        </div>
        <div className="divider-line" />
      </div>
    </div>
  );
};

export default SectionDivider;
