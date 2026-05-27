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
            <path d="M19.123 7.828c0-.012 0-.306-.011-.322-.058-.456-.511-.806-.992-.806h-.148c-.097-2.348-2.033-4.22-4.417-4.22s-4.321 1.872-4.417 4.22h-.211c-.482 0-.934.351-.991.806-.012.016-.012.31-.012.322 0 .193.003.385.009.578h11.2c.006-.193.009-.385.009-.578zm-5.568-4.25c1.472 0 2.68 1.094 2.872 2.502h-5.744c.192-1.408 1.4-2.502 2.872-2.502zm6.445 3.011H4.01c-.013 0-.013.111-.013.167v10.597c0 2.222 1.801 4.023 4.023 4.023h8c2.222 0 4.023-1.801 4.023-4.023V6.756c0-.056 0-.167-.013-.167zm-7.901 10.373c-1.341 0-2.428-.596-3.004-1.576l1.246-.757c.361.636.911 1.042 1.758 1.042.858 0 1.411-.449 1.411-1.084s-.377-1.121-1.821-1.543c-1.464-.426-2.551-.899-2.551-2.403 0-1.282 1.096-2.23 3.093-2.23s3.153 1.037 3.523 2.015l-1.327.563c-.244-.509-.64-.954-2.196-.954s-1.639.462-1.639.873c0 .546.402.825 1.574 1.139 1.458.388 2.812.873 2.812 2.766 0 1.439-1.284 2.373-3.882 2.373z" />
          </svg>
          Beli di Shopee
        </a>
        <a href="${waUrl}" target="_blank" class="btn-card-wa" style="flex: 0 0 auto;">
          <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12.031 2c-5.523 0-10 4.477-10 10 0 1.763.458 3.42 1.258 4.86L2 22l5.35-1.292a9.95 9.95 0 0 0 4.681 1.292c5.522 0 10-4.477 10-10C22.031 6.477 17.553 2 12.031 2zm6.75 13.882c-.279.773-1.391 1.41-1.921 1.503-.464.08-.852.124-1.942-.294-1.636-.628-2.617-2.28-2.699-2.39-.082-.109-.675-.898-.675-1.708s.423-1.127.573-1.284c.15-.157.327-.197.436-.197.109 0 .218.001.314.004.09.003.111-.005.185.176.082.197.286.694.316.745.03.051.051.111.017.17-.034.061-.051.1-.102.158-.051.058-.109.13-.157.174-.055.048-.113.1-.048.197.065.109.289.477.621.77.427.377.787.494.897.551.109.058.174.051.238-.024.065-.075.273-.317.347-.426.075-.109.15-.092.252-.054.102.037.644.304.756.357.113.053.187.081.215.122.028.041.028.24-.085.485z"/></svg>
        </a>
      ` : `
        <a href="\${waUrl}" target="_blank" class="btn-card-wa" style="flex: 1; border-color: var(--color-wa);">
          <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12.031 2c-5.523 0-10 4.477-10 10 0 1.763.458 3.42 1.258 4.86L2 22l5.35-1.292a9.95 9.95 0 0 0 4.681 1.292c5.522 0 10-4.477 10-10C22.031 6.477 17.553 2 12.031 2zm6.75 13.882c-.279.773-1.391 1.41-1.921 1.503-.464.08-.852.124-1.942-.294-1.636-.628-2.617-2.28-2.699-2.39-.082-.109-.675-.898-.675-1.708s.423-1.127.573-1.284c.15-.157.327-.197.436-.197.109 0 .218.001.314.004.09.003.111-.005.185.176.082.197.286.694.316.745.03.051.051.111.017.17-.034.061-.051.1-.102.158-.051.058-.109.13-.157.174-.055.048-.113.1-.048.197.065.109.289.477.621.77.427.377.787.494.897.551.109.058.174.051.238-.024.065-.075.273-.317.347-.426.075-.109.15-.092.252-.054.102.037.644.304.756.357.113.053.187.081.215.122.028.041.028.24-.085.485z"/></svg>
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

// --- Animated Dot-Mesh Background ---
const canvas = document.getElementById('circuit-canvas');
if (canvas) {
  const ctx = canvas.getContext('2d');
  const SPACING = 56;
  const CONNECTION_DIST = SPACING * 1.8;
  let dots = [];
  let W, H;

  function resize() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
    buildDots();
  }

  function buildDots() {
    dots = [];
    const cols = Math.ceil(W / SPACING) + 2;
    const rows = Math.ceil(H / SPACING) + 2;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        dots.push({
          bx: c * SPACING - SPACING,
          by: r * SPACING - SPACING,
          x: 0, y: 0,
          vx: (Math.random() - 0.5) * 0.3,
          vy: (Math.random() - 0.5) * 0.3,
          ox: (Math.random() - 0.5) * SPACING * 0.4,
          oy: (Math.random() - 0.5) * SPACING * 0.4,
          phase: Math.random() * Math.PI * 2,
        });
      }
    }
  }

  let t = 0;
  function draw() {
    ctx.clearRect(0, 0, W, H);
    t += 0.003;

    // Update positions
    dots.forEach(d => {
      d.x = d.bx + d.ox + Math.sin(t + d.phase) * 4;
      d.y = d.by + d.oy + Math.cos(t + d.phase * 0.7) * 4;
    });

    // Draw connections
    for (let i = 0; i < dots.length; i++) {
      for (let j = i + 1; j < dots.length; j++) {
        const dx = dots[i].x - dots[j].x;
        const dy = dots[i].y - dots[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < CONNECTION_DIST) {
          const alpha = (1 - dist / CONNECTION_DIST) * 0.3;
          ctx.beginPath();
          ctx.strokeStyle = `rgba(37, 99, 235, ${alpha})`;
          ctx.lineWidth = 0.8;
          ctx.moveTo(dots[i].x, dots[i].y);
          ctx.lineTo(dots[j].x, dots[j].y);
          ctx.stroke();
        }
      }
    }

    // Draw dots
    dots.forEach(d => {
      ctx.beginPath();
      ctx.arc(d.x, d.y, 1.5, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(37, 99, 235, 0.6)';
      ctx.fill();
    });

    requestAnimationFrame(draw);
  }

  window.addEventListener('resize', resize);
  resize();
  draw();
}
