/* ============================================================
   RENTHUB — home-premium.js v3.0  (Particle Canvas + Effects)
   ============================================================ */

'use strict';

/* ── 1. PARTICLE CANVAS ── */
(function initParticles() {
    const canvas = document.getElementById('particles-canvas');
    if (!canvas) return;

    const ctx    = canvas.getContext('2d');
    let W, H, particles = [];

    const COLORS = [
        'rgba(13,148,136,', 'rgba(16,185,129,', 'rgba(99,102,241,', 'rgba(20,184,166,'
    ];

    function resize() {
        W = canvas.width  = window.innerWidth;
        H = canvas.height = window.innerHeight;
    }

    function Particle() {
        this.reset();
    }

    Particle.prototype.reset = function () {
        this.x     = Math.random() * W;
        this.y     = Math.random() * H;
        this.r     = Math.random() * 1.5 + 0.5;
        this.vx    = (Math.random() - 0.5) * 0.4;
        this.vy    = (Math.random() - 0.5) * 0.4;
        this.alpha = Math.random() * 0.4 + 0.1;
        this.color = COLORS[Math.floor(Math.random() * COLORS.length)];
        this.life  = 0;
        this.maxL  = Math.random() * 400 + 200;
    };

    Particle.prototype.update = function () {
        this.x += this.vx;
        this.y += this.vy;
        this.life++;

        if (this.x < 0 || this.x > W || this.y < 0 || this.y > H || this.life > this.maxL) {
            this.reset();
        }
    };

    Particle.prototype.draw = function () {
        const fade = Math.min(this.life / 40, 1) * Math.min((this.maxL - this.life) / 40, 1);
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
        ctx.fillStyle = this.color + (this.alpha * fade) + ')';
        ctx.fill();
    };

    function makeParticles(n) {
        particles = [];
        for (let i = 0; i < n; i++) particles.push(new Particle());
    }

    function loop() {
        ctx.clearRect(0, 0, W, H);

        // Draw faint connecting lines
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx   = particles[i].x - particles[j].x;
                const dy   = particles[i].y - particles[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < 120) {
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.strokeStyle = `rgba(13,148,136,${0.04 * (1 - dist / 120)})`;
                    ctx.lineWidth   = 0.5;
                    ctx.stroke();
                }
            }
            particles[i].update();
            particles[i].draw();
        }

        requestAnimationFrame(loop);
    }

    resize();
    makeParticles(80);
    loop();

    window.addEventListener('resize', () => { resize(); }, { passive: true });
})();

/* ── 2. TICKER DUPLICATION ── */
(function initTicker() {
    const track = document.querySelector('.ticker-track');
    if (!track) return;
    // Clone children for seamless scroll
    const clone = track.cloneNode(true);
    track.parentElement.appendChild(clone);
})();

/* ── 3. CATEGORY CARD COLORS ── */
(function initCatColors() {
    // Map of category icon colors, applied to .cat-icon via data-cat
    const colorMap = {
        property:    { bg: 'rgba(16,185,129,0.15)',  color: '#10b981' },
        vehicles:    { bg: 'rgba(99,102,241,0.15)',  color: '#6366f1' },
        electronics: { bg: 'rgba(139,92,246,0.15)',  color: '#8b5cf6' },
        tools:       { bg: 'rgba(245,158,11,0.15)',  color: '#f59e0b' },
        furniture:   { bg: 'rgba(6,182,212,0.15)',   color: '#06b6d4' },
        sports:      { bg: 'rgba(132,204,22,0.15)',  color: '#84cc16' },
        books:       { bg: 'rgba(251,191,36,0.15)',  color: '#fbbf24' }
    };

    document.querySelectorAll('.cat-icon[data-cat]').forEach(el => {
        const cat = el.dataset.cat;
        if (colorMap[cat]) {
            el.style.background = colorMap[cat].bg;
            el.style.color      = colorMap[cat].color;
            el.style.border     = `1px solid ${colorMap[cat].color}40`;
        }
    });
})();

/* ── 4. SMOOTH HOVER TILT on cards ── */
(function initTilt() {
    const cards = document.querySelectorAll('.item-card, .cat-card, .test-card');
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect   = card.getBoundingClientRect();
            const cx     = rect.left + rect.width  / 2;
            const cy     = rect.top  + rect.height / 2;
            const dx     = (e.clientX - cx) / (rect.width  / 2);
            const dy     = (e.clientY - cy) / (rect.height / 2);
            card.style.transform = `translateY(-6px) rotateX(${-dy * 3}deg) rotateY(${dx * 3}deg)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = '';
        });
    });
})();

/* ── 5. NAV SEARCH AUTO-REDIRECT ── */
(function initNavSearch() {
    const navInput = document.querySelector('.nav-search input');
    if (!navInput) return;

    navInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            const q = navInput.value.trim();
            window.location.href = q ? `browse.html?q=${encodeURIComponent(q)}` : 'browse.html';
        }
    });
})();
