/* ============================================================
   PORTFÓLIO — script.js
   ============================================================ */

'use strict';

/* ---------- Utilitários ---------- */
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

/* ============================================================
   1. NAVBAR — scroll + active link + hamburger
   ============================================================ */
(function initNavbar() {
  const navbar    = $('#navbar');
  const hamburger = $('#hamburger');
  const navLinks  = $('#nav-links');
  const links     = $$('.nav-link');

  // Scroll: adiciona classe .scrolled
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
    updateActiveLink();
  }, { passive: true });

  // Hamburger menu
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navLinks.classList.toggle('open');
    document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
  });

  // Fechar ao clicar num link
  links.forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      navLinks.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  // Fechar ao clicar fora
  document.addEventListener('click', (e) => {
    if (navLinks.classList.contains('open') &&
        !navLinks.contains(e.target) &&
        !hamburger.contains(e.target)) {
      hamburger.classList.remove('open');
      navLinks.classList.remove('open');
      document.body.style.overflow = '';
    }
  });

  // Destacar link ativo conforme seção visível
  function updateActiveLink() {
    const sections = $$('section[id]');
    const scrollY  = window.scrollY + 120;

    sections.forEach(section => {
      const top    = section.offsetTop;
      const height = section.offsetHeight;
      const id     = section.getAttribute('id');

      if (scrollY >= top && scrollY < top + height) {
        links.forEach(l => l.classList.remove('active'));
        const active = $(`a[href="#${id}"]`, navbar);
        if (active) active.classList.add('active');
      }
    });
  }
})();

/* ============================================================
   2. TYPED TEXT — efeito digitação no hero
   ============================================================ */
(function initTyped() {
  const el     = $('#typed-text');
  const roles  = [
    'Desenvolvedor Full Stack',
    'Engenheiro de Software',
    'Entusiasta de Open Source',
    'Construtor de Soluções Web',
  ];
  let roleIdx  = 0;
  let charIdx  = 0;
  let deleting = false;
  let paused   = false;

  function type() {
    if (paused) return;

    const current = roles[roleIdx];

    if (!deleting) {
      el.textContent = current.slice(0, ++charIdx);
      if (charIdx === current.length) {
        paused = true;
        setTimeout(() => { paused = false; deleting = true; type(); }, 2200);
        return;
      }
      setTimeout(type, 70);
    } else {
      el.textContent = current.slice(0, --charIdx);
      if (charIdx === 0) {
        deleting = false;
        roleIdx  = (roleIdx + 1) % roles.length;
        setTimeout(type, 400);
        return;
      }
      setTimeout(type, 35);
    }
  }

  setTimeout(type, 1500);
})();

/* ============================================================
   3. PARTÍCULAS — hero background
   ============================================================ */
(function initParticles() {
  const container = $('#particles');
  const COUNT     = 30;

  for (let i = 0; i < COUNT; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    p.style.cssText = `
      left: ${Math.random() * 100}%;
      width: ${Math.random() * 3 + 1}px;
      height: ${Math.random() * 3 + 1}px;
      animation-duration: ${Math.random() * 15 + 10}s;
      animation-delay: ${Math.random() * 10}s;
      opacity: ${Math.random() * 0.6 + 0.1};
    `;
    container.appendChild(p);
  }
})();

/* ============================================================
   4. REVEAL ON SCROLL — animação de entrada das seções
   ============================================================ */
(function initReveal() {
  // Adiciona classe .reveal nos elementos alvo
  const targets = [
    '.about-grid',
    '.about-image-wrapper',
    '.about-text',
    '.skill-card',
    '.project-card',
    '.contact-info',
    '.contact-form',
    '.section-header',
  ];

  targets.forEach(sel => {
    $$(sel).forEach(el => el.classList.add('reveal'));
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  $$('.reveal').forEach(el => observer.observe(el));
})();

/* ============================================================
   5. SKILL BARS — animar barras ao entrar na viewport
   ============================================================ */
(function initSkillBars() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const fill = entry.target;
        const w    = fill.dataset.width || '0';
        fill.style.width = w + '%';
        observer.unobserve(fill);
      }
    });
  }, { threshold: 0.3 });

  $$('.skill-fill').forEach(fill => observer.observe(fill));
})();

/* ============================================================
   6. TABS DE HABILIDADES
   ============================================================ */
(function initTabs() {
  const btns   = $$('.tab-btn');
  const panels = $$('.tab-panel');

  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.tab;

      btns.forEach(b => b.classList.remove('active'));
      panels.forEach(p => p.classList.remove('active'));

      btn.classList.add('active');
      $(`#tab-${target}`).classList.add('active');

      // Re-animar barras do painel ativo
      $$(`#tab-${target} .skill-fill`).forEach(fill => {
        fill.style.width = '0';
        setTimeout(() => {
          fill.style.width = (fill.dataset.width || '0') + '%';
        }, 100);
      });
    });
  });
})();

/* ============================================================
   7. FILTRO DE PROJETOS
   ============================================================ */
(function initProjectFilter() {
  const btns  = $$('.filter-btn');
  const cards = $$('.project-card');

  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;

      btns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      cards.forEach(card => {
        const cat = card.dataset.category;
        if (filter === 'all' || cat === filter) {
          card.classList.remove('hidden');
          card.style.animation = 'fadeInUp 0.4s ease forwards';
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });
})();

/* ============================================================
   8. CONTADORES ANIMADOS — seção Sobre
   ============================================================ */
(function initCounters() {
  const counters = $$('.stat-number[data-target]');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el     = entry.target;
      const target = parseInt(el.dataset.target, 10);
      const dur    = 1800;
      const step   = 16;
      const inc    = target / (dur / step);
      let   cur    = 0;

      const timer = setInterval(() => {
        cur += inc;
        if (cur >= target) {
          cur = target;
          clearInterval(timer);
        }
        el.textContent = Math.floor(cur);
      }, step);

      observer.unobserve(el);
    });
  }, { threshold: 0.5 });

  counters.forEach(c => observer.observe(c));
})();

/* ============================================================
   9. FORMULÁRIO DE CONTATO — validação + feedback
   ============================================================ */
(function initContactForm() {
  const form     = $('#contact-form');
  const feedback = $('#form-feedback');

  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name    = $('#name').value.trim();
    const email   = $('#email').value.trim();
    const subject = $('#subject').value.trim();
    const message = $('#message').value.trim();

    // Validação básica
    if (!name || !email || !subject || !message) {
      showFeedback('Por favor, preencha todos os campos.', 'error');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showFeedback('Informe um e-mail válido.', 'error');
      return;
    }

    // Simula envio
    const btn = form.querySelector('button[type="submit"]');
    btn.disabled = true;
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Enviando...';

    setTimeout(() => {
      showFeedback('Mensagem enviada com sucesso! Entrarei em contato em breve.', 'success');
      form.reset();
      btn.disabled = false;
      btn.innerHTML = '<i class="fas fa-paper-plane"></i> Enviar Mensagem';
    }, 1800);
  });

  function showFeedback(msg, type) {
    feedback.textContent = msg;
    feedback.className   = `form-feedback ${type}`;
    feedback.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    setTimeout(() => { feedback.className = 'form-feedback'; }, 5000);
  }
})();

/* ============================================================
   10. BACK TO TOP
   ============================================================ */
(function initBackTop() {
  const btn = $('#back-top');

  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 400);
  }, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
})();

/* ============================================================
   11. ANO DINÂMICO NO FOOTER
   ============================================================ */
(function initYear() {
  const el = $('#year');
  if (el) el.textContent = new Date().getFullYear();
})();

/* ============================================================
   12. SMOOTH SCROLL para links âncora
   ============================================================ */
(function initSmoothScroll() {
  $$('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
      const id  = a.getAttribute('href').slice(1);
      const sec = document.getElementById(id);
      if (!sec) return;
      e.preventDefault();
      const offset = 80;
      const top    = sec.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
})();

/* ============================================================
   13. CURSOR GLOW — efeito de brilho seguindo o mouse
   ============================================================ */
(function initCursorGlow() {
  const glow = document.createElement('div');
  glow.style.cssText = `
    position: fixed;
    width: 400px;
    height: 400px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(0,212,255,0.06) 0%, transparent 70%);
    pointer-events: none;
    z-index: 0;
    transform: translate(-50%, -50%);
    transition: left 0.15s ease, top 0.15s ease;
  `;
  document.body.appendChild(glow);

  document.addEventListener('mousemove', (e) => {
    glow.style.left = e.clientX + 'px';
    glow.style.top  = e.clientY + 'px';
  });
})();
