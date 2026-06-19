/**
 * A.S EYE OPTICALS — Interaction Script (clean, deduplicated)
 */

document.addEventListener('DOMContentLoaded', () => {

    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    const isReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const cursorGlow = document.querySelector('.cursor-glow');
    const glassCards = document.querySelectorAll('.glass-card');
    const floatCards = document.querySelectorAll('.float-card');
    const heroSection = document.querySelector('.hero');
    const magneticEls = document.querySelectorAll('.magnetic');
    const revealEls = document.querySelectorAll('.reveal');
    const navbar = document.getElementById('navbar');
    const counters = document.querySelectorAll('.counter');
    const mobileBtn = document.getElementById('mobileMenuBtn');
    const navLinks = document.getElementById('navLinks');

    /* ── 1. MOBILE MENU ──────────────────────────────────────── */
    if (mobileBtn && navLinks) {

        // Inject CTA nodes once
        const divider = document.createElement('span');
        divider.className = 'mobile-divider';

        const ctaWrap = document.createElement('div');
        ctaWrap.className = 'mobile-cta';
        ctaWrap.innerHTML = `
    <a href="https://wa.me/917200234432"
       target="_blank"
       rel="noopener"
       class="mobile-cta-wa">
       <i class="ri-whatsapp-line"></i>
       WhatsApp
    </a>

    <a href="tel:+917200234432"
       class="mobile-cta-call">
       <i class="ri-phone-line"></i>
       Call Now
    </a>`;

        navLinks.appendChild(divider);
        navLinks.appendChild(ctaWrap);

        let menuOpen = false;

        const openMenu = () => {
            menuOpen = true;
            navLinks.classList.add('mobile-active');
            document.body.classList.add('menu-open');
            mobileBtn.setAttribute('aria-expanded', 'true');
            mobileBtn.setAttribute('aria-label', 'Close navigation menu');
            const icon = mobileBtn.querySelector('i');
            if (icon) icon.className = 'ri-close-line';
        };

        const closeMenu = () => {
            menuOpen = false;
            navLinks.classList.remove('mobile-active');
            document.body.classList.remove('menu-open');
            mobileBtn.setAttribute('aria-expanded', 'false');
            mobileBtn.setAttribute('aria-label', 'Open navigation menu');
            const icon = mobileBtn.querySelector('i');
            if (icon) icon.className = 'ri-menu-4-line';
        };

        mobileBtn.setAttribute('aria-expanded', 'false');

        mobileBtn.addEventListener('click', () => menuOpen ? closeMenu() : openMenu());

        navLinks.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));

        document.addEventListener('click', (e) => {
            if (!menuOpen) return;
            if (!navLinks.contains(e.target) && !mobileBtn.contains(e.target)) closeMenu();
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && menuOpen) closeMenu();
        });
        window.addEventListener('resize', () => {
            if (window.innerWidth > 768 && menuOpen) {
                closeMenu();
            }
        });
    }

    /* ── 2. CURSOR GLOW + CARD LIGHT + PARALLAX ─────────────── */
    if (isFinePointer && !isReducedMotion) {

        document.addEventListener('mousemove', (e) => {
            const { clientX: cx, clientY: cy } = e;

            if (cursorGlow) {
                cursorGlow.style.transform = `translate(${cx}px, ${cy}px)`;
            }

            glassCards.forEach(card => {
                const r = card.getBoundingClientRect();
                const x = cx - r.left;
                const y = cy - r.top;
                if (x >= 0 && y >= 0 && x <= r.width && y <= r.height) {
                    card.style.setProperty('--mouse-x', `${x}px`);
                    card.style.setProperty('--mouse-y', `${y}px`);
                }
            });

            if (heroSection && floatCards.length) {
                const xP = (cx / window.innerWidth - 0.5) * 12;
                const yP = (cy / window.innerHeight - 0.5) * 12;
                floatCards.forEach((card, i) => {
                    const depth = i === 0 ? 1 : -1;
                    const rot = i === 0 ? -5 : 5;
                    card.style.transform = `translate(${xP * depth}px, ${yP * depth}px) rotate(${rot}deg)`;
                });
            }
        }, { passive: true });

        document.addEventListener('mousedown', () => {
            if (cursorGlow) { cursorGlow.style.width = cursorGlow.style.height = '460px'; }
        });
        document.addEventListener('mouseup', () => {
            if (cursorGlow) { cursorGlow.style.width = cursorGlow.style.height = '400px'; }
        });
    }

    /* ── 3. MAGNETIC BUTTONS ─────────────────────────────────── */
    if (isFinePointer && !isReducedMotion) {
        magneticEls.forEach(el => {
            el.addEventListener('mousemove', (e) => {
                const r = el.getBoundingClientRect();
                const x = (e.clientX - r.left - r.width / 2) * 0.18;
                const y = (e.clientY - r.top - r.height / 2) * 0.18;
                el.style.transform = `translate(${x}px, ${y}px)`;
            });
            el.addEventListener('mouseleave', () => {
                el.style.transform = 'translate(0, 0)';
            });
        });
    }

    /* ── 4. SCROLL REVEAL ────────────────────────────────────── */
    if (!isReducedMotion) {
        const revealObserver = new IntersectionObserver((entries, obs) => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;
                entry.target.classList.add('active');
                obs.unobserve(entry.target);
            });
        }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

        revealEls.forEach(el => revealObserver.observe(el));
    } else {
        revealEls.forEach(el => el.classList.add('active'));
    }

    /* ── 5. STICKY NAVBAR + ACTIVE LINK ─────────────────────── */
    if (navbar) {

        const updateNavbar = () => {
            navbar.classList.toggle('scrolled', window.scrollY > 30);
        };

        updateNavbar();

        let ticking = false;

        window.addEventListener('scroll', () => {

            if (!ticking) {

                requestAnimationFrame(() => {
                    updateNavbar();
                    ticking = false;
                });

                ticking = true;
            }

        }, { passive: true });

    }

    (function initActiveLinks() {

        const sections = document.querySelectorAll('section[id], header[id]');
        const links = document.querySelectorAll('.nav-links a[href^="#"]');

        function updateActiveLink() {

            const scrollPos = window.scrollY + 140;

            let currentSection = '';

            sections.forEach(section => {

                const top = section.offsetTop;
                const height = section.offsetHeight;

                if (
                    scrollPos >= top &&
                    scrollPos < top + height
                ) {
                    currentSection = section.id;
                }

            });

            links.forEach(link => {

                link.classList.remove('active');
                link.removeAttribute('aria-current');

                if (link.getAttribute('href') === `#${currentSection}`) {
                    link.classList.add('active');
                    link.setAttribute('aria-current', 'page');
                }

            });

        }

        updateActiveLink();

        window.addEventListener('scroll', updateActiveLink, {
            passive: true
        });

    })();

    /* ── 6. ANIMATED COUNTERS ────────────────────────────────── */
    const easeOutExpo = x => x === 1 ? 1 : 1 - Math.pow(2, -10 * x);

    if (counters.length) {
        const counterObserver = new IntersectionObserver((entries, obs) => {
            entries.forEach(entry => {
                if (!entry.isIntersecting || entry.target.classList.contains('counted')) return;
                const el = entry.target;
                const target = parseFloat(el.dataset.target || '0');
                const isInt = Number.isInteger(target);
                const start = performance.now();
                const dur = 1800;

                const tick = (now) => {
                    const p = Math.min((now - start) / dur, 1);
                    const v = target * easeOutExpo(p);
                    el.textContent = isInt ? Math.round(v) : v.toFixed(1);
                    if (p < 1) {
                        requestAnimationFrame(tick);
                    } else {
                        el.textContent = isInt ? Math.round(target) : target.toFixed(1);
                        el.classList.add('counted');
                    }
                };
                requestAnimationFrame(tick);
                obs.unobserve(el);
            });
        }, { threshold: 0.45 });

        counters.forEach(c => counterObserver.observe(c));
    }

});

/* ── 7. LUX RIBBON ───────────────────────────────────────────── */
(function initLuxRibbon() {
    const wrap = document.getElementById('luxRibbonWrap');
    const ribbon = document.getElementById('luxRibbon');
    if (!wrap || !ribbon) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        ribbon.style.animationPlayState = 'paused';
        return;
    }


})();

/* ── 8. BRAND RIBBON ─────────────────────────────────────────── */
(function initBrandRibbon() {
    const track = document.getElementById('brandRibbonTrack');
    if (!track) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        track.style.animationPlayState = 'paused';
        return;
    }

    // Resume after tab switch
    document.addEventListener('visibilitychange', () => {
        if (!document.hidden) track.style.animationPlayState = 'running';
    });
})();