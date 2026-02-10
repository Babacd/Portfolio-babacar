// src/hooks/useGsapAnimations.js
// Custom hooks for GSAP ScrollTrigger animations
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

/**
 * Hook for fade-in-up animation on scroll
 * @param {Object} options - Animation options
 */
export const useFadeInUp = (options = {}) => {
  const ref = useRef(null);
  
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    
    const {
      duration = 1,
      delay = 0,
      y = 50,
      stagger = 0.1,
      start = 'top 85%',
      markers = false
    } = options;
    
    const ctx = gsap.context(() => {
      gsap.fromTo(
        element.children.length ? element.children : element,
        {
          opacity: 0,
          y: y,
        },
        {
          opacity: 1,
          y: 0,
          duration: duration,
          delay: delay,
          stagger: stagger,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: element,
            start: start,
            markers: markers,
            toggleActions: 'play none none reverse'
          }
        }
      );
    }, element);
    
    return () => ctx.revert();
  }, [options]);
  
  return ref;
};

/**
 * Hook for parallax effect on scroll
 * @param {number} speed - Parallax speed multiplier
 */
export const useParallax = (speed = 0.5) => {
  const ref = useRef(null);
  
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    
    const ctx = gsap.context(() => {
      gsap.to(element, {
        yPercent: -50 * speed,
        ease: 'none',
        scrollTrigger: {
          trigger: element,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true
        }
      });
    }, element);
    
    return () => ctx.revert();
  }, [speed]);
  
  return ref;
};

/**
 * Hook for text reveal animation (letter by letter)
 * @param {Object} options - Animation options
 */
export const useTextReveal = (options = {}) => {
  const ref = useRef(null);
  
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    
    const {
      duration = 0.05,
      stagger = 0.03,
      delay = 0,
      start = 'top 80%'
    } = options;
    
    // Split text into spans
    const text = element.textContent;
    element.innerHTML = '';
    
    text.split('').forEach((char, i) => {
      const span = document.createElement('span');
      span.textContent = char === ' ' ? '\u00A0' : char;
      span.style.display = 'inline-block';
      span.style.opacity = '0';
      element.appendChild(span);
    });
    
    const ctx = gsap.context(() => {
      gsap.to(element.children, {
        opacity: 1,
        y: 0,
        duration: duration,
        stagger: stagger,
        delay: delay,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: element,
          start: start,
          toggleActions: 'play none none reverse'
        }
      });
    }, element);
    
    return () => ctx.revert();
  }, [options]);
  
  return ref;
};

/**
 * Hook for scale-in animation on scroll
 */
export const useScaleIn = (options = {}) => {
  const ref = useRef(null);
  
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    
    const {
      duration = 0.8,
      delay = 0,
      scale = 0.8,
      stagger = 0.1,
      start = 'top 85%'
    } = options;
    
    const ctx = gsap.context(() => {
      gsap.fromTo(
        element.children.length ? element.children : element,
        {
          opacity: 0,
          scale: scale,
        },
        {
          opacity: 1,
          scale: 1,
          duration: duration,
          delay: delay,
          stagger: stagger,
          ease: 'back.out(1.7)',
          scrollTrigger: {
            trigger: element,
            start: start,
            toggleActions: 'play none none reverse'
          }
        }
      );
    }, element);
    
    return () => ctx.revert();
  }, [options]);
  
  return ref;
};

/**
 * Hook for magnetic hover effect (for buttons/links)
 */
export const useMagneticHover = (strength = 0.3) => {
  const ref = useRef(null);
  
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    
    const handleMouseMove = (e) => {
      const rect = element.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      
      const deltaX = (e.clientX - centerX) * strength;
      const deltaY = (e.clientY - centerY) * strength;
      
      gsap.to(element, {
        x: deltaX,
        y: deltaY,
        duration: 0.3,
        ease: 'power2.out'
      });
    };
    
    const handleMouseLeave = () => {
      gsap.to(element, {
        x: 0,
        y: 0,
        duration: 0.5,
        ease: 'elastic.out(1, 0.3)'
      });
    };
    
    element.addEventListener('mousemove', handleMouseMove);
    element.addEventListener('mouseleave', handleMouseLeave);
    
    return () => {
      element.removeEventListener('mousemove', handleMouseMove);
      element.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [strength]);
  
  return ref;
};

/**
 * Hook for progress bar animation on scroll into view
 */
export const useProgressBar = (targetValue = 100) => {
  const ref = useRef(null);
  
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    
    const ctx = gsap.context(() => {
      gsap.fromTo(
        element,
        { width: '0%' },
        {
          width: `${targetValue}%`,
          duration: 1.5,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: element,
            start: 'top 90%',
            toggleActions: 'play none none reverse'
          }
        }
      );
    }, element);
    
    return () => ctx.revert();
  }, [targetValue]);
  
  return ref;
};

/**
 * Hook for counter animation on scroll into view
 */
export const useCountUp = (targetValue = 0, duration = 2) => {
  const ref = useRef(null);
  
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    
    const ctx = gsap.context(() => {
      const counter = { value: 0 };
      
      gsap.to(counter, {
        value: targetValue,
        duration: duration,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: element,
          start: 'top 90%',
          toggleActions: 'play none none none'
        },
        onUpdate: () => {
          element.textContent = Math.round(counter.value);
        }
      });
    }, element);
    
    return () => ctx.revert();
  }, [targetValue, duration]);
  
  return ref;
};

export default {
  useFadeInUp,
  useParallax,
  useTextReveal,
  useScaleIn,
  useMagneticHover,
  useProgressBar,
  useCountUp
};
