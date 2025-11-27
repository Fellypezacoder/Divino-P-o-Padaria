// Element refs
const body = document.body;
const darkToggle = document.getElementById('darkToggle');
const menuToggle = document.getElementById('menuToggle');
const menuList = document.getElementById('menuList');
const yearEl = document.getElementById('year');
const toast = document.getElementById('toast');

// Fill year
if (yearEl) yearEl.textContent = new Date().getFullYear();

// Apply stored theme or system preference
const storedTheme = localStorage.getItem('divino-theme');
if (storedTheme) {
  applyTheme(storedTheme);
} else {
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  applyTheme(prefersDark ? 'dark' : 'light');
}

function applyTheme(t) {
  if (t === 'dark') {
    body.classList.add('dark');
    darkToggle.setAttribute('aria-pressed', 'true');
    darkToggle.textContent = '☀️';
  } else {
    body.classList.remove('dark');
    darkToggle.setAttribute('aria-pressed', 'false');
    darkToggle.textContent = '🌙';
  }
  localStorage.setItem('divino-theme', t);
}

// Toggle theme on button
darkToggle.addEventListener('click', () => {
  const isDark = body.classList.contains('dark');
  applyTheme(isDark ? 'light' : 'dark');
});

// Accessible keyboard activation for darkToggle
darkToggle.addEventListener('keyup', (e) => {
  if (e.key === 'Enter' || e.key === ' ') darkToggle.click();
});

// Menu toggle for mobile
menuToggle.addEventListener('click', () => {
  const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!expanded));
  menuList.classList.toggle('show');
});

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
  if (!menuToggle.contains(e.target) && !menuList.contains(e.target) && window.innerWidth <= 600) {
    menuList.classList.remove('show');
    menuToggle.setAttribute('aria-expanded', 'false');
  }
});

// Add-to-cart functionality with cart persistence
let cart = JSON.parse(localStorage.getItem('divino-cart')) || [];

function updateCart() {
  localStorage.setItem('divino-cart', JSON.stringify(cart));
}

document.querySelectorAll('.add-to-cart').forEach(btn => {
  btn.addEventListener('click', (e) => {
    const product = e.target.getAttribute('data-product');
    const price = parseFloat(e.target.getAttribute('data-price'));
    
    // Add to cart
    const existingItem = cart.find(item => item.product === product);
    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      cart.push({
        product: product,
        price: price,
        quantity: 1
      });
    }
    
    updateCart();
    showToast(`${product} adicionado ao carrinho!`);
  });
});

// Contact form basic handler (prevents real submit)
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    showToast('Mensagem enviada — responderemos em breve.');
    contactForm.reset();
  });
}

// Toast helper
let toastTimer = null;
function showToast(text) {
  if (!toast) return alert(text); // fallback
  toast.textContent = text;
  toast.style.display = 'block';
  toast.style.opacity = '1';
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.style.opacity = '0';
    setTimeout(() => { toast.style.display = 'none'; }, 250);
  }, 2600);
}

// Respect reduced motion preference
if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.documentElement.style.scrollBehavior = 'auto';
}

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});