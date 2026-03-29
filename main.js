/* ============================================================
   RENTHUB — main.js v3.0
   Data Store, Filter Logic, Animations, Scroll Effects
   ============================================================ */

'use strict';

/* ── 1. ITEM DATA STORE ── */
const ITEMS = [
    /* ═══ PROPERTY / GHAR ═══ */
    {
        id: 1, category: 'property', catLabel: 'Property',
        name: 'Luxury Furnished Flat – DHA Lahore',
        desc: 'Fully furnished 3-bed flat in DHA Phase 5. Includes AC, kitchen, parking.',
        price: 12000, unit: 'day', rating: 4.9, reviews: 38, location: 'Lahore',
        badge: 'Verified', img: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&q=80&w=800'
    },
    {
        id: 2, category: 'property', catLabel: 'Property',
        name: 'Studio Room – Gulberg III',
        desc: 'Cozy studio near main boulevard. WiFi, 24hr electricity included.',
        price: 3500, unit: 'day', rating: 4.7, reviews: 21, location: 'Lahore',
        badge: 'Hot Deal', img: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&q=80&w=800'
    },
    {
        id: 3, category: 'property', catLabel: 'Property',
        name: 'Villa with Pool – Bahria Town',
        desc: 'Elegant 5-bed villa with private pool. Perfect for family events.',
        price: 45000, unit: 'day', rating: 5.0, reviews: 14, location: 'Islamabad',
        badge: 'Premium', img: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&q=80&w=800'
    },
    {
        id: 4, category: 'property', catLabel: 'Property',
        name: 'Commercial Office Space – Blue Area',
        desc: 'Furnished office for 10 persons. Conference room, fast internet.',
        price: 8000, unit: 'day', rating: 4.8, reviews: 29, location: 'Islamabad',
        badge: 'Popular', img: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800'
    },
    {
        id: 5, category: 'property', catLabel: 'Property',
        name: 'Room for Rent – Clifton Block 5',
        desc: 'Well-ventilated single room with attached bath. Near sea view.',
        price: 2200, unit: 'day', rating: 4.5, reviews: 44, location: 'Karachi',
        badge: 'New', img: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&q=80&w=800'
    },
    {
        id: 6, category: 'property', catLabel: 'Property',
        name: 'Farmhouse Getaway – Bedian Road',
        desc: 'Spacious farmhouse for group retreats. 2 acres greenery.',
        price: 30000, unit: 'day', rating: 4.9, reviews: 8, location: 'Lahore',
        badge: 'Trending', img: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&q=80&w=800'
    },

    /* ═══ VEHICLES ═══ */
    {
        id: 7, category: 'vehicles', catLabel: 'Vehicles',
        name: 'Toyota Corolla 2022 – Automatic',
        desc: 'Fully insured, GPS-enabled. Ideal for city commutes.',
        price: 5500, unit: 'day', rating: 4.8, reviews: 64, location: 'Karachi',
        badge: 'Verified', img: 'https://images.unsplash.com/photo-1550355291-bbee04a92027?auto=format&fit=crop&q=80&w=800'
    },
    {
        id: 8, category: 'vehicles', catLabel: 'Vehicles',
        name: 'Honda CD 70 Bike',
        desc: 'Well-maintained fuel-efficient bike. Great for short routes.',
        price: 700, unit: 'day', rating: 4.6, reviews: 112, location: 'Lahore',
        badge: 'Popular', img: 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&q=80&w=800'
    },
    {
        id: 9, category: 'vehicles', catLabel: 'Vehicles',
        name: 'Hiace Van – 14 Seater',
        desc: 'Comfortable van for group travel. Driver available optionally.',
        price: 9000, unit: 'day', rating: 4.7, reviews: 33, location: 'Islamabad',
        badge: 'Hot Deal', img: 'https://images.unsplash.com/photo-1464219789935-c2d9d9aba644?auto=format&fit=crop&q=80&w=800'
    },
    {
        id: 10, category: 'vehicles', catLabel: 'Vehicles',
        name: 'Bicycle – Mountain Track',
        desc: 'Shimano 21-gear mountain bicycle. Helmet included.',
        price: 400, unit: 'day', rating: 4.9, reviews: 28, location: 'Islamabad',
        badge: 'New', img: 'https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&q=80&w=800'
    },
    {
        id: 11, category: 'vehicles', catLabel: 'Vehicles',
        name: 'Suzuki Mehran 2020',
        desc: 'Budget-friendly city car. Excellent fuel economy.',
        price: 3000, unit: 'day', rating: 4.5, reviews: 87, location: 'Karachi',
        badge: 'Budget Pick', img: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&q=80&w=800'
    },
    {
        id: 12, category: 'vehicles', catLabel: 'Vehicles',
        name: 'Yamaha YBR 125 – Sports',
        desc: 'Sporty 125cc motorcycle. Perfect for weekend rides.',
        price: 900, unit: 'day', rating: 4.8, reviews: 56, location: 'Lahore',
        badge: 'Trending', img: 'https://images.unsplash.com/photo-1609630875171-b1321377ee65?auto=format&fit=crop&q=80&w=800'
    },

    /* ═══ ELECTRONICS ═══ */
    {
        id: 13, category: 'electronics', catLabel: 'Electronics',
        name: 'MacBook Pro M2 – 14-inch',
        desc: 'Latest Apple silicon. 16GB RAM, 512GB SSD. For dev & design.',
        price: 2500, unit: 'day', rating: 4.9, reviews: 72, location: 'Lahore',
        badge: 'Top Pick', img: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&q=80&w=800'
    },
    {
        id: 14, category: 'electronics', catLabel: 'Electronics',
        name: 'Sony Alpha A7 IV Camera',
        desc: 'Full-frame mirrorless. Includes 50mm & 85mm lenses.',
        price: 3500, unit: 'day', rating: 5.0, reviews: 41, location: 'Karachi',
        badge: 'Verified', img: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&q=80&w=800'
    },
    {
        id: 15, category: 'electronics', catLabel: 'Electronics',
        name: 'Epson 4K Laser Projector',
        desc: '4,000 lumen XGA projector. Ideal for events & presentations.',
        price: 1800, unit: 'day', rating: 4.8, reviews: 35, location: 'Islamabad',
        badge: 'Hot Deal', img: 'https://images.unsplash.com/photo-1578319439584-104c94d37305?auto=format&fit=crop&q=80&w=800'
    },
    {
        id: 16, category: 'electronics', catLabel: 'Electronics',
        name: 'Haier 1.5 Ton Portable AC',
        desc: 'Portable inverter AC. No installation required.',
        price: 1200, unit: 'day', rating: 4.7, reviews: 59, location: 'Lahore',
        badge: 'New', img: 'https://images.unsplash.com/photo-1585338107529-13afc5f02586?auto=format&fit=crop&q=80&w=800'
    },
    {
        id: 17, category: 'electronics', catLabel: 'Electronics',
        name: 'DJI Mini 3 Pro Drone',
        desc: '4K drone with 34-min flight time. Great for aerial shots.',
        price: 4000, unit: 'day', rating: 5.0, reviews: 27, location: 'Lahore',
        badge: 'Premium', img: 'https://images.unsplash.com/photo-1473968512647-3e447244af8f?auto=format&fit=crop&q=80&w=800'
    },
    {
        id: 18, category: 'electronics', catLabel: 'Electronics',
        name: 'Sony Studio Headphones',
        desc: 'Professional WH-1000XM5 noise-cancelling headphones.',
        price: 700, unit: 'day', rating: 4.8, reviews: 88, location: 'Karachi',
        badge: 'Popular', img: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=800'
    },


    /* ═══ TOOLS / EQUIPMENT ═══ */
    {
        id: 25, category: 'tools', catLabel: 'Tools / Equipment',
        name: 'Bosch Drill Machine – Cordless',
        desc: '18V brushless drill with 2 batteries. For home renovation.',
        price: 600, unit: 'day', rating: 4.9, reviews: 94, location: 'Lahore',
        badge: 'Best Seller', img: 'https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&q=80&w=800'
    },
    {
        id: 26, category: 'tools', catLabel: 'Tools / Equipment',
        name: 'Diesel Generator – 10kVA',
        desc: 'Reliable Perkins generator. Includes fuel and cable.',
        price: 5000, unit: 'day', rating: 4.8, reviews: 47, location: 'Karachi',
        badge: 'High Demand', img: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=800'
    },
    {
        id: 27, category: 'tools', catLabel: 'Tools / Equipment',
        name: 'Water Pump – 2 HP Submersible',
        desc: 'QP brand pump for construction or irrigation.',
        price: 1200, unit: 'day', rating: 4.7, reviews: 38, location: 'Islamabad',
        badge: 'Popular', img: 'https://images.unsplash.com/photo-1581092335397-9583eb92d232?auto=format&fit=crop&q=80&w=800'
    },
    {
        id: 28, category: 'tools', catLabel: 'Tools / Equipment',
        name: 'Angle Grinder + Cutter Set',
        desc: 'Makita 4.5-inch angle grinder with blades and guard.',
        price: 450, unit: 'day', rating: 4.8, reviews: 63, location: 'Lahore',
        badge: 'Pro Grade', img: 'https://images.unsplash.com/photo-1572981779307-38b8cabb2407?auto=format&fit=crop&q=80&w=800'
    },
    {
        id: 29, category: 'tools', catLabel: 'Tools / Equipment',
        name: 'Ladder – Aluminum 20ft',
        desc: 'Heavy-duty aluminum extension ladder. 150kg load.',
        price: 500, unit: 'day', rating: 4.6, reviews: 29, location: 'Karachi',
        badge: 'New', img: 'https://images.unsplash.com/photo-1621905251918-48416bd8575a?auto=format&fit=crop&q=80&w=800'
    },
    {
        id: 30, category: 'tools', catLabel: 'Tools / Equipment',
        name: 'Pressure Washer – 2600 PSI',
        desc: 'Karcher K4 power washer. For cars, driveways, rooftops.',
        price: 800, unit: 'day', rating: 4.9, reviews: 71, location: 'Islamabad',
        badge: 'Top Pick', img: 'https://images.unsplash.com/photo-1601362840469-51e4d8d58785?auto=format&fit=crop&q=80&w=800'
    },

    /* ═══ FURNITURE ═══ */
    {
        id: 31, category: 'furniture', catLabel: 'Furniture',
        name: 'L-Shape Sofa – 7 Seater',
        desc: 'Turkish velvet L-shape sofa. Ideal for living rooms & events.',
        price: 3500, unit: 'day', rating: 4.8, reviews: 26, location: 'Lahore',
        badge: 'Premium', img: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&q=80&w=800'
    },
    {
        id: 32, category: 'furniture', catLabel: 'Furniture',
        name: 'King Bed Frame + Mattress',
        desc: 'Orthopedic mattress with wooden bed frame. Delivery available.',
        price: 2000, unit: 'day', rating: 4.7, reviews: 18, location: 'Karachi',
        badge: 'New', img: 'https://images.unsplash.com/photo-1505693314120-0d443867891c?auto=format&fit=crop&q=80&w=800'
    },
    {
        id: 33, category: 'furniture', catLabel: 'Furniture',
        name: 'Dining Table – 8 Seater',
        desc: 'Solid wood dining set with 8 cushioned chairs.',
        price: 2800, unit: 'day', rating: 4.9, reviews: 31, location: 'Islamabad',
        badge: 'Popular', img: 'https://images.unsplash.com/photo-1615066390971-03e4e1c36ddf?auto=format&fit=crop&q=80&w=800'
    },
    {
        id: 34, category: 'furniture', catLabel: 'Furniture',
        name: 'Almari / Wardrobe – 4-Door',
        desc: 'Sliding mirror wardrobe. Free delivery within city.',
        price: 1500, unit: 'day', rating: 4.6, reviews: 22, location: 'Lahore',
        badge: 'Budget Pick', img: 'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&q=80&w=800'
    },
    {
        id: 35, category: 'furniture', catLabel: 'Furniture',
        name: 'Office Workstation – 4-Person',
        desc: 'Modular office desk cluster with cable management.',
        price: 4500, unit: 'day', rating: 4.8, reviews: 14, location: 'Karachi',
        badge: 'Corporate', img: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&q=80&w=800'
    },

    /* ═══ SPORTS / OUTDOOR ═══ */
    {
        id: 36, category: 'sports', catLabel: 'Sports / Outdoor',
        name: 'Cricket Kit – Full Set',
        desc: 'Bat, pads, helmet, gloves, ball. Season-grade quality.',
        price: 1200, unit: 'day', rating: 4.9, reviews: 58, location: 'Karachi',
        badge: 'Top Pick', img: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&q=80&w=800'
    },
    {
        id: 37, category: 'sports', catLabel: 'Sports / Outdoor',
        name: 'Camping Tent – 4 Person',
        desc: 'Waterproof dome tent with sleeping bags. Outdoor ready.',
        price: 1500, unit: 'day', rating: 4.8, reviews: 44, location: 'Islamabad',
        badge: 'Adventure', img: 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&q=80&w=800'
    },
    {
        id: 38, category: 'sports', catLabel: 'Sports / Outdoor',
        name: 'Basketball Court Setup',
        desc: 'Portable hoops + basketball set. Great for outdoor events.',
        price: 900, unit: 'day', rating: 4.7, reviews: 19, location: 'Lahore',
        badge: 'Trending', img: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&q=80&w=800'
    },
    {
        id: 39, category: 'sports', catLabel: 'Sports / Outdoor',
        name: 'Golf Kit – Full Set',
        desc: '14-club set with bag. Callaway irons, Titleist driver.',
        price: 2500, unit: 'day', rating: 5.0, reviews: 12, location: 'Islamabad',
        badge: 'Premium', img: 'https://images.unsplash.com/photo-1535131749006-b7f58c99034b?auto=format&fit=crop&q=80&w=800'
    },
    {
        id: 40, category: 'sports', catLabel: 'Sports / Outdoor',
        name: 'Kayak – Double Paddle',
        desc: 'Sea Eagle inflatable kayak. For lakes and rivers.',
        price: 2000, unit: 'day', rating: 4.8, reviews: 9, location: 'Lahore',
        badge: 'Rare Find', img: 'https://images.unsplash.com/photo-1527269534026-c86f4009eace?auto=format&fit=crop&q=80&w=800'
    },
    {
        id: 41, category: 'sports', catLabel: 'Sports / Outdoor',
        name: 'Gym Equipment Bundle',
        desc: 'Dumbbell set (5-30kg), bench press, pull-up bar. 30-day rental.',
        price: 3500, unit: 'month', rating: 4.7, reviews: 33, location: 'Karachi',
        badge: 'New', img: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&q=80&w=800'
    },

    /* ═══ BOOKS / EDUCATION ═══ */
    {
        id: 42, category: 'books', catLabel: 'Books / Education',
        name: 'FSc Pre-Medical Bundle (2025)',
        desc: 'Complete set of board-standard Bio, Chem, Physics books.',
        price: 300, unit: 'month', rating: 4.9, reviews: 147, location: 'Lahore',
        badge: 'Best Seller', img: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&q=80&w=800'
    },
    {
        id: 43, category: 'books', catLabel: 'Books / Education',
        name: 'MDCAT Preparation Notes',
        desc: 'Comprehensive handwritten notes + MCQ banks.',
        price: 200, unit: 'month', rating: 4.8, reviews: 95, location: 'Karachi',
        badge: 'Hot', img: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&q=80&w=800'
    },
    {
        id: 44, category: 'books', catLabel: 'Books / Education',
        name: 'O-Level / IGCSE Textbooks Set',
        desc: 'Cambridge IGCSE core subjects books (8 subjects).',
        price: 400, unit: 'month', rating: 4.9, reviews: 62, location: 'Islamabad',
        badge: 'Verified', img: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&q=80&w=800'
    },
    {
        id: 45, category: 'books', catLabel: 'Books / Education',
        name: 'Engineering (CS) Course Material',
        desc: 'LUMS / FAST standard DS, OOP, OS, Networking books.',
        price: 350, unit: 'month', rating: 4.7, reviews: 78, location: 'Lahore',
        badge: 'Popular', img: 'https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&q=80&w=800'
    },
    {
        id: 46, category: 'books', catLabel: 'Books / Education',
        name: 'CSS/PMS Complete Study Bundle',
        desc: '30+ books covering all CSS compulsory and optional subjects.',
        price: 500, unit: 'month', rating: 4.9, reviews: 54, location: 'Islamabad',
        badge: 'In Demand', img: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?auto=format&fit=crop&q=80&w=800'
    },
    {
        id: 47, category: 'books', catLabel: 'Books / Education',
        name: 'IELTS / TOEFL Study Pack',
        desc: 'Cambridge, Barron\'s, Official Guide — full set with CD.',
        price: 250, unit: 'month', rating: 4.8, reviews: 116, location: 'Karachi',
        badge: 'Top Pick', img: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&q=80&w=800'
    }
];

/* ── 2. CATEGORIES CONFIG ── */
const CATEGORIES = [
    {
        key: 'property', label: 'Ghar / Property',
        icon: 'fa-house', desc: 'Flat, Room, Villa, Office Space',
        color: 'from-emerald-500 to-teal-600',
        cssColor: 'rgba(16,185,129,0.15)', cssAccent: '#10b981'
    },
    {
        key: 'vehicles', label: 'Vehicles',
        icon: 'fa-car', desc: 'Car, Bike, Van, Bicycle',
        color: 'from-blue-500 to-indigo-600',
        cssColor: 'rgba(99,102,241,0.15)', cssAccent: '#6366f1'
    },
    {
        key: 'electronics', label: 'Electronics',
        icon: 'fa-laptop', desc: 'Laptop, Camera, Projector, AC',
        color: 'from-violet-500 to-purple-600',
        cssColor: 'rgba(139,92,246,0.15)', cssAccent: '#8b5cf6'
    },
    {
        key: 'tools', label: 'Tools / Equipment',
        icon: 'fa-screwdriver-wrench', desc: 'Drill Machine, Generator, Water Pump',
        color: 'from-orange-500 to-amber-600',
        cssColor: 'rgba(245,158,11,0.15)', cssAccent: '#f59e0b'
    },
    {
        key: 'furniture', label: 'Furniture',
        icon: 'fa-couch', desc: 'Sofa, Bed, Table, Almari',
        color: 'from-teal-500 to-cyan-600',
        cssColor: 'rgba(6,182,212,0.15)', cssAccent: '#06b6d4'
    },
    {
        key: 'sports', label: 'Sports / Outdoor',
        icon: 'fa-futbol', desc: 'Cricket Bat, Camping Tent, Sports Gear',
        color: 'from-lime-500 to-green-600',
        cssColor: 'rgba(132,204,22,0.15)', cssAccent: '#84cc16'
    },
    {
        key: 'books', label: 'Books / Education',
        icon: 'fa-book-open', desc: 'Textbooks, Notes, Course Material',
        color: 'from-amber-400 to-yellow-500',
        cssColor: 'rgba(251,191,36,0.15)', cssAccent: '#fbbf24'
    }
];

/* ── 3. COUNTERS ANIMATION ── */
function animateCounters() {
    const els = document.querySelectorAll('[data-target]');
    if (!els.length) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            const el = entry.target;
            const target = parseInt(el.dataset.target);
            const duration = 1800;
            const start = performance.now();

            function tick(now) {
                const progress = Math.min((now - start) / duration, 1);
                const ease = 1 - Math.pow(1 - progress, 3);
                el.textContent = Math.floor(ease * target).toLocaleString();
                if (progress < 1) requestAnimationFrame(tick);
                else el.textContent = target.toLocaleString();
            }
            requestAnimationFrame(tick);
            observer.unobserve(el);
        });
    }, { threshold: 0.5 });

    els.forEach(el => observer.observe(el));
}

/* ── 4. SCROLL REVEAL ── */
function initScrollReveal() {
    const items = document.querySelectorAll('.reveal-up');
    if (!items.length) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    items.forEach(el => observer.observe(el));
}

/* ── 5. NAVBAR SCROLL STYLE ── */
function initNavbarScroll() {
    const nav = document.querySelector('nav');
    if (!nav) return;

    window.addEventListener('scroll', () => {
        if (window.scrollY > 40) nav.classList.add('scrolled');
        else nav.classList.remove('scrolled');
    }, { passive: true });
}

/* ── 6. BACK TO TOP ── */
function initBackToTop() {
    const btn = document.getElementById('backToTop');
    if (!btn) return;

    window.addEventListener('scroll', () => {
        btn.style.display = window.scrollY > 400 ? 'flex' : 'none';
    }, { passive: true });

    btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

/* ── 7. MOBILE NAV ── */
function initMobileNav() {
    const toggle = document.querySelector('.mobile-toggle');
    const navLinks = document.querySelector('.nav-links');
    if (!toggle || !navLinks) return;

    toggle.addEventListener('click', () => {
        navLinks.classList.toggle('mobile-open');
    });

    document.addEventListener('click', (e) => {
        if (!toggle.contains(e.target) && !navLinks.contains(e.target)) {
            navLinks.classList.remove('mobile-open');
        }
    });
}

/* ── 8. HERO SEARCH ── */
function initHeroSearch() {
    const forms = document.querySelectorAll('.search-wrapper');
    forms.forEach(form => {
        const input = form.querySelector('input');
        const btn   = form.querySelector('button, .btn');
        if (!input || !btn) return;

        const go = () => {
            const q = input.value.trim();
            if (q) window.location.href = `browse.html?q=${encodeURIComponent(q)}`;
            else    window.location.href = 'browse.html';
        };

        btn.addEventListener('click', go);
        input.addEventListener('keydown', e => { if (e.key === 'Enter') go(); });
    });
}

/* ── 9. RENDER FEATURED ITEMS on homepage ── */
function renderFeaturedItems() {
    const container = document.getElementById('featured-items');
    if (!container) return;

    // 8 handpicked items from different categories
    const featured = [
        ITEMS[13], // Sony Alpha Camera
        ITEMS[0],  // DHA Flat
        ITEMS[6],  // Toyota Corolla
        ITEMS[17], // Bosch Drill
        ITEMS[24], // L-Shape Sofa
        ITEMS[29]  // Cricket Kit
    ];
    container.innerHTML = featured.map(item => buildItemCard(item)).join('');
    // trigger scroll reveal for newly added cards
    setTimeout(() => {
        container.querySelectorAll('.reveal-up').forEach(el => el.classList.add('visible'));
    }, 100);
}

function renderPopularItems() {
    const container = document.getElementById('popular-items');
    if (!container) return;

    // 8 trending items
    const popular = [
        ITEMS[16], // DJI Drone
        ITEMS[7],  // Honda CD 70
        ITEMS[30], // Camping Tent
        ITEMS[36], // MDCAT Notes
        ITEMS[23], // Pressure Washer
        ITEMS[25]  // King Bed
    ];
    container.innerHTML = popular.map(item => buildItemCard(item)).join('');
    setTimeout(() => {
        container.querySelectorAll('.reveal-up').forEach(el => el.classList.add('visible'));
    }, 100);
}

function buildItemCard(item) {
    return `
    <div class="item-card reveal-up">
        <div class="item-thumb" style="background-image:url('${item.img}'); background-size:cover; background-position:center;">
            <span class="item-badge">${item.badge}</span>
            <div class="item-thumb-overlay">
                <a href="detail.html?id=${item.id}" class="btn btn-primary quick-rent">
                    <i class="fas fa-key"></i> Rent Now
                </a>
            </div>
        </div>
        <div class="item-body">
            <div class="item-head">
                <h3>${item.name}</h3>
                <div class="item-price">Rs.${item.price.toLocaleString()}<span>/${item.unit}</span></div>
            </div>
            <div class="item-meta">
                <div class="meta-info"><i class="fas fa-star" style="color:#f59e0b;"></i> ${item.rating} (${item.reviews})</div>
                <div class="meta-info"><i class="fas fa-location-dot"></i> ${item.location}</div>
                <div class="meta-info"><i class="fas fa-tag"></i> ${item.catLabel}</div>
            </div>
        </div>
    </div>`;
}

/* ── 10. WISHLIST TOGGLE ── */
function initWishlist() {
    document.addEventListener('click', (e) => {
        const btn = e.target.closest('.b-wishlist');
        if (!btn) return;
        btn.classList.toggle('liked');
        const icon = btn.querySelector('i');
        if (btn.classList.contains('liked')) {
            icon.className = 'fas fa-heart';
            icon.style.color = '#ef4444';
        } else {
            icon.className = 'far fa-heart';
            icon.style.color = '';
        }
    });
}

/* ── INIT ── */
document.addEventListener('DOMContentLoaded', () => {
    initNavbarScroll();
    initScrollReveal();
    animateCounters();
    initBackToTop();
    initMobileNav();
    initHeroSearch();
    renderFeaturedItems();
    renderPopularItems();
    initWishlist();
});
