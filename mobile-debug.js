// Mobile Touch Debug Script
// Ajouter temporairement dans la console pour diagnostiquer les problèmes

console.log('🔍 Diagnostic mobile touch - Portfolio Babacar');

// Test 1: Vérifier la visibilité des éléments
function checkVisibility() {
  const hamburger = document.querySelector('.hamburger-btn');
  const navLinks = document.querySelectorAll('.nav-link');
  const nav = document.querySelector('.ultra-nav');
  
  console.log('📱 Hamburger visible:', hamburger ? 'OUI' : 'NON');
  console.log('📱 Navigation visible:', nav ? 'OUI' : 'NON');
  console.log('📱 Liens trouvés:', navLinks.length);
  
  if (hamburger) {
    const style = window.getComputedStyle(hamburger);
    console.log('📱 Hamburger styles:', {
      display: style.display,
      zIndex: style.zIndex,
      pointerEvents: style.pointerEvents,
      position: style.position
    });
  }
}

// Test 2: Vérifier les z-index
function checkZIndex() {
  const elements = [
    '.ultra-header',
    '.hamburger-btn', 
    '.ultra-nav',
    '.nav-link',
    '.mobile-overlay',
    '.scroll-progress-bar'
  ];
  
  console.log('📱 Z-index check:');
  elements.forEach(selector => {
    const el = document.querySelector(selector);
    if (el) {
      const zIndex = window.getComputedStyle(el).zIndex;
      console.log(`  ${selector}: ${zIndex}`);
    }
  });
}

// Test 3: Ajouter des listeners temporaires
function addTestListeners() {
  const hamburger = document.querySelector('.hamburger-btn');
  const navLinks = document.querySelectorAll('.nav-link');
  
  if (hamburger) {
    hamburger.addEventListener('touchstart', () => {
      console.log('🎯 Hamburger touched!');
    }, { passive: true });
    
    hamburger.addEventListener('click', () => {
      console.log('🎯 Hamburger clicked!');
    });
  }
  
  navLinks.forEach((link, index) => {
    link.addEventListener('touchstart', () => {
      console.log(`🎯 Link ${index} touched!`);
    }, { passive: true });
    
    link.addEventListener('click', () => {
      console.log(`🎯 Link ${index} clicked!`);
    });
  });
}

// Test 4: Vérifier les éléments bloquants
function checkBlockingElements() {
  const x = window.innerWidth / 2;
  const y = 150; // Zone du menu
  const topElement = document.elementFromPoint(x, y);
  
  console.log('📱 Élément au centre de la navigation:', topElement);
  console.log('📱 Classes:', topElement?.className);
  console.log('📱 Z-index:', window.getComputedStyle(topElement || document.body).zIndex);
}

// Exécuter les tests
setTimeout(() => {
  checkVisibility();
  checkZIndex();
  addTestListeners();
  checkBlockingElements();
  
  console.log('✅ Tests de diagnostic terminés. Essayez de cliquer sur le menu.');
}, 1000);

// Fonction d'aide pour forcer l'ouverture du menu
window.forceOpenMenu = function() {
  const nav = document.querySelector('.ultra-nav');
  if (nav) {
    nav.classList.add('mobile-open');
    console.log('🔧 Menu forcé ouvert');
  }
};

window.forceCloseMenu = function() {
  const nav = document.querySelector('.ultra-nav');
  if (nav) {
    nav.classList.remove('mobile-open');
    console.log('🔧 Menu forcé fermé');
  }
};
