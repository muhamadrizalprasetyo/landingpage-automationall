import './style.css';
import { products } from './data/products.js';
import { categories } from './data/categories.js';
import VanillaTilt from 'vanilla-tilt';

// --- Typing Effect (Hero Headline) ---
const words = ["Komponen Elektronik Premium.", "Solusi IoT & Robotika.", "Inovasi Tanpa Batas."];
let wordIdx = 0;
let charIdx = 0;
let isDeleting = false;
const typingText = document.getElementById('typing-text');
const typeSpeed = 100;
const deleteSpeed = 50;
const pauseSpeed = 2000;

function typeEffect() {
  const currentWord = words[wordIdx];

  if (isDeleting) {
    typingText.textContent = currentWord.substring(0, charIdx - 1);
    charIdx--;
  } else {
    typingText.textContent = currentWord.substring(0, charIdx + 1);
    charIdx++;
  }

  let timeout = isDeleting ? deleteSpeed : typeSpeed;

  if (!isDeleting && charIdx === currentWord.length) {
    timeout = pauseSpeed;
    isDeleting = true;
  } else if (isDeleting && charIdx === 0) {
    isDeleting = false;
    wordIdx = (wordIdx + 1) % words.length;
    timeout = typeSpeed;
  }

  setTimeout(typeEffect, timeout);
}
// Start typing effect
setTimeout(typeEffect, 500);

// --- Data Injection ---
const categoryGrid = document.getElementById('categoryGrid');
const productGrid = document.getElementById('productGrid');
const phoneWA = "6281317409994";

// Render Kategori
categories.forEach(cat => {
  const el = document.createElement('a');
  el.className = 'category-chip';
  el.href = `#products`;
  el.innerHTML = `
    ${cat.icon}
    <span class="category-chip-label">${cat.label}</span>
  `;
  categoryGrid.appendChild(el);
});

// Render Produk Terlaris
products.forEach(prod => {
  const el = document.createElement('div');
  el.className = 'product-card';

  // Format WA Message Default
  const msg = `Halo Tim Automation All. Saya ingin berkonsultasi mengenai produk ${prod.name} yang ada di katalog.`;
  const waUrl = `https://wa.me/${phoneWA}?text=${encodeURIComponent(msg)}`;

  const is3DPrint = prod.category === '3dprint';

  el.innerHTML = `
    <div class="product-img-wrap">
      ${prod.badge ? `<div class="product-badge">${prod.badge}</div>` : ''}
      <img src="${prod.image}" alt="${prod.shortName}" title="${prod.name}" loading="lazy" />
    </div>
    <div class="product-body">
      <h3 class="product-name" title="${prod.name}">${prod.shortName}</h3>
      <div class="product-price">${prod.priceLabel}</div>
      <div class="product-meta">
        <div class="product-rating">
          <span class="star-icon">★</span>
          <span>${prod.rating.toFixed(1)}</span>
        </div>
        <div class="product-sold">${prod.sold} sold</div>
      </div>
    </div>
    <div class="product-actions" style="${is3DPrint ? 'flex-direction: column;' : ''}">
      ${!is3DPrint ? `
        <a href="${prod.shopeeUrl}" target="_blank" class="btn-card-shopee">
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M16 5h-1V4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v1H8a3 3 0 0 0-3 3v12a3 3 0 0 0 3 3h8a3 3 0 0 0 3-3V8a3 3 0 0 0-3-3zM11 4h2v1h-2V4zm6 17H7V8h1.22c.98 1.95 2.66 3 4.78 3 2.12 0 3.8-1.05 4.78-3H17v13z"/>
          </svg>
          Beli di Shopee
        </a>
        <a href="${waUrl}" target="_blank" class="btn-card-wa" style="flex: 0 0 auto;">
          <svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-8.413-18.297A11.815 11.815 0 00.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
        </a>
      ` : `
        <a href="\${waUrl}" target="_blank" class="btn-card-wa" style="flex: 1; border-color: var(--color-wa);">
          <svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-8.413-18.297A11.815 11.815 0 00.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
          Konsultasi 3D Print
        </a>
      `}
    </div>
  `;
  productGrid.appendChild(el);
});

// Initialize VanillaTilt for Product Cards
VanillaTilt.init(document.querySelectorAll(".product-card"), {
  max: 8,
  speed: 400,
  glare: true,
  "max-glare": 0.15,
  scale: 1.02,
});

// --- Scroll Logic (Hide Navbar) ---
let lastScroll = 0;
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  const currentScroll = window.scrollY;
  if (currentScroll > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
  if (currentScroll > lastScroll && currentScroll > 100) {
    navbar.classList.add('hide'); // scroll down
  } else {
    navbar.classList.remove('hide'); // scroll up
  }
  lastScroll = currentScroll;
}, { passive: true });

// --- Intersection Observer Reveal Animation ---
const observerOptions = { root: null, rootMargin: '0px', threshold: 0.1 };
const observer = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// --- Simple Canvas Circuit BG ---
const canvas = document.getElementById('circuit-canvas');
if (canvas) {
  const ctx = canvas.getContext('2d');
  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    drawCircuit();
  }
  function drawCircuit() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.strokeStyle = 'rgba(0, 212, 170, 0.5)';
    ctx.lineWidth = 1;

    for (let i = 0; i < 30; i++) {
      ctx.beginPath();
      let startX = Math.random() * canvas.width;
      let startY = Math.random() * canvas.height;
      ctx.moveTo(startX, startY);

      let length = Math.random() * 100 + 50;
      let dir = Math.floor(Math.random() * 4);

      let endX = startX;
      let endY = startY;

      if (dir === 0) endX += length;
      if (dir === 1) endX -= length;
      if (dir === 2) endY += length;
      if (dir === 3) endY -= length;

      ctx.lineTo(endX, endY);
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(endX, endY, 2.5, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(0, 212, 170, 0.8)';
      ctx.fill();
    }
  }
  window.addEventListener('resize', resize);
  resize();
}
