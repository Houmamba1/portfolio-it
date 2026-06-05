document.addEventListener('DOMContentLoaded', () => {
    // Initialize functions
    initCustomCursor();
    initSpaceBackground();
    initScrollEffects();
    initTypewriter();
    initBentoCardEffects();
    initLightbox();
    initProjectHub();
    initVideoHoverPlay();
    
    // Awwwards Premium Additions
    initAwwwardsTextScrambler();
    initAwwwardsCardBordersGlow();
    initAwwwardsMagneticElements();
});

/* ==========================================================================
   1. Multi-State Magnetic Custom Cursor
   ========================================================================== */
function initCustomCursor() {
    const cursorDot = document.getElementById('custom-cursor');
    const cursorRing = document.getElementById('custom-cursor-ring');
    
    if (!cursorDot || !cursorRing) return;

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    
    let dotX = mouseX;
    let dotY = mouseY;
    let ringX = mouseX;
    let ringY = mouseY;

    // Track mouse coordinates
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        
        // Immediate position for inner dot
        dotX = mouseX;
        dotY = mouseY;
        cursorDot.style.left = `${dotX}px`;
        cursorDot.style.top = `${dotY}px`;
    });

    // Interpolation loop for smooth outer ring drag
    function renderCursor() {
        const easing = 0.15; // smooth delay coefficient
        
        ringX += (mouseX - ringX) * easing;
        ringY += (mouseY - ringY) * easing;
        
        cursorRing.style.left = `${ringX}px`;
        cursorRing.style.top = `${ringY}px`;
        
        requestAnimationFrame(renderCursor);
    }
    renderCursor();

    // Mouse states (magnetic interactions on hover)
    const hoverTargets = 'a, button, input, textarea, select, .bento-card, .marquee-item, .vid-card, .club-dock-item, .cert-bento, .close-modal, .lightbox-arrow';
    
    document.addEventListener('mouseover', (e) => {
        const target = e.target.closest(hoverTargets);
        if (target) {
            // Expansion morph
            cursorRing.style.width = '55px';
            cursorRing.style.height = '55px';
            cursorRing.style.borderColor = 'var(--color-secondary)';
            cursorRing.style.backgroundColor = 'rgba(168, 85, 247, 0.08)';
            
            cursorDot.style.width = '6px';
            cursorDot.style.height = '6px';
            cursorDot.style.backgroundColor = 'var(--color-accent)';

            // Magnetic attraction effect if it's a social/icon button
            if (target.classList.contains('club-dock-item') || target.classList.contains('contact-card-link') || target.classList.contains('btn')) {
                const rect = target.getBoundingClientRect();
                const targetX = rect.left + rect.width / 2;
                const targetY = rect.top + rect.height / 2;
                
                // Pull ring closer to target center
                mouseX = targetX;
                mouseY = targetY;
            }
        }
    });

    document.addEventListener('mouseout', (e) => {
        const target = e.target.closest(hoverTargets);
        if (target) {
            // Reset to default
            cursorRing.style.width = '36px';
            cursorRing.style.height = '36px';
            cursorRing.style.borderColor = 'var(--color-primary)';
            cursorRing.style.backgroundColor = 'transparent';
            
            cursorDot.style.width = '10px';
            cursorDot.style.height = '10px';
            cursorDot.style.backgroundColor = 'var(--color-secondary)';
        }
    });

    // Press states
    document.addEventListener('mousedown', () => {
        cursorRing.style.transform = 'translate(-50%, -50%) scale(0.75)';
        cursorDot.style.transform = 'translate(-50%, -50%) scale(1.5)';
    });

    document.addEventListener('mouseup', () => {
        cursorRing.style.transform = 'translate(-50%, -50%) scale(1)';
        cursorDot.style.transform = 'translate(-50%, -50%) scale(1)';
    });

    // Hide cursor if it goes off-screen
    document.addEventListener('mouseleave', () => {
        cursorDot.style.opacity = '0';
        cursorRing.style.opacity = '0';
    });
    
    document.addEventListener('mouseenter', () => {
        cursorDot.style.opacity = '1';
        cursorRing.style.opacity = '1';
    });
}

/* ==========================================================================
   2. Interactive Space Nebula Particle Background
   ========================================================================== */
function initSpaceBackground() {
    const canvas = document.getElementById('space-canvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;
    
    let particles = [];
    let mouse = { x: null, y: null, radius: 140 };

    window.addEventListener('resize', () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    });

    // Detect mouse positioning on window (for particle collision repulsion)
    window.addEventListener('mousemove', (e) => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
    });

    window.addEventListener('mouseleave', () => {
        mouse.x = null;
        mouse.y = null;
    });

    class SpaceParticle {
        constructor() {
            this.x = Math.random() * width;
            this.y = Math.random() * height;
            this.vx = (Math.random() - 0.5) * 0.4;
            this.vy = (Math.random() - 0.5) * 0.4;
            this.radius = Math.random() * 1.5 + 0.5;
            this.baseAlpha = Math.random() * 0.4 + 0.15;
            this.alpha = this.baseAlpha;
            this.color = Math.random() > 0.5 ? '168, 85, 247' : '99, 102, 241'; // Purple or Indigo
        }

        update() {
            // Drift movement
            this.x += this.vx;
            this.y += this.vy;

            // Bounce back boundaries
            if (this.x < 0 || this.x > width) this.vx = -this.vx;
            if (this.y < 0 || this.y > height) this.vy = -this.vy;

            // Mouse interaction (repulsion)
            if (mouse.x !== null && mouse.y !== null) {
                const dx = this.x - mouse.x;
                const dy = this.y - mouse.y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                
                if (dist < mouse.radius) {
                    const force = (mouse.radius - dist) / mouse.radius;
                    const forceX = dx / dist * force * 1.8;
                    const forceY = dy / dist * force * 1.8;
                    
                    this.x += forceX;
                    this.y += forceY;
                    this.alpha = Math.min(this.baseAlpha + force * 0.5, 0.9);
                } else {
                    if (this.alpha > this.baseAlpha) {
                        this.alpha -= 0.01;
                    }
                }
            }
        }

        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(${this.color}, ${this.alpha})`;
            ctx.fill();
        }
    }

    // Set particle density depending on device size
    const particleMultiplier = width < 768 ? 40000 : 18000;
    const count = Math.min(Math.floor((width * height) / particleMultiplier), 100);

    for (let i = 0; i < count; i++) {
        particles.push(new SpaceParticle());
    }

    function animateSpace() {
        ctx.clearRect(0, 0, width, height);

        // Draw connections
        for (let i = 0; i < particles.length; i++) {
            particles[i].update();
            particles[i].draw();

            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);

                // Max connection distance
                if (dist < 115) {
                    const alpha = (1 - dist / 115) * 0.15 * Math.min(particles[i].alpha, particles[j].alpha);
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.strokeStyle = `rgba(99, 102, 241, ${alpha})`;
                    ctx.lineWidth = 0.5;
                    ctx.stroke();
                }
            }
        }
        requestAnimationFrame(animateSpace);
    }
    
    // Disable background rendering on ultra-small mobile screen sizes to save battery
    if (width > 480) {
        animateSpace();
    }
}

/* ==========================================================================
   3. Scroll Observers (Scroll Spy, Stat Counter, Milestone fill)
   ========================================================================== */
function initScrollEffects() {
    // 3.1 Sticky Navigation pill resizing
    const navbar = document.querySelector('.header-nav');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 3.2 Scroll Reveal element animator
    const revealItems = document.querySelectorAll('.reveal');
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                revealObserver.unobserve(entry.target); // Reveal once
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    revealItems.forEach(item => revealObserver.observe(item));

    // 3.3 Dynamic Stats Counter Observer
    const statNums = document.querySelectorAll('.stat-number');
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;
                const targetVal = parseInt(target.getAttribute('data-val'));
                let currentVal = 0;
                const speed = 1500; // Total ms duration
                const increment = Math.max(Math.ceil(targetVal / (speed / 30)), 1);

                const timer = setInterval(() => {
                    currentVal += increment;
                    if (currentVal >= targetVal) {
                        target.textContent = targetVal + (target.id === 'stat-projects' ? '+' : '');
                        clearInterval(timer);
                    } else {
                        target.textContent = currentVal + (target.id === 'stat-projects' ? '+' : '');
                    }
                }, 30);
                counterObserver.unobserve(target);
            }
        });
    }, { threshold: 0.5 });

    statNums.forEach(num => {
        const textVal = parseInt(num.textContent);
        num.setAttribute('data-val', textVal);
        num.textContent = '0';
        counterObserver.observe(num);
    });

    // 3.4 Roadmap Timeline Fill on Scroll
    const roadmapSection = document.getElementById('timeline');
    const roadmapBackboneFill = document.querySelector('.roadmap-backbone-fill');
    const roadmapNodes = document.querySelectorAll('.roadmap-node');

    if (roadmapSection && roadmapBackboneFill) {
        const roadmapNodeObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('passed');
                }
            });
        }, { threshold: 0.3 });

        roadmapNodes.forEach(node => roadmapNodeObserver.observe(node));

        window.addEventListener('scroll', () => {
            const rect = roadmapSection.getBoundingClientRect();
            const viewHeight = window.innerHeight;
            
            // Calculate how far into timeline we've scrolled
            const startScroll = rect.top - viewHeight * 0.4;
            const timelineHeight = rect.height;
            
            if (startScroll < 0) {
                const percentage = Math.min(Math.max((-startScroll / (timelineHeight * 0.8)) * 100, 0), 100);
                roadmapBackboneFill.style.height = `${percentage}%`;
            } else {
                roadmapBackboneFill.style.height = `0%`;
            }
        });
    }

    // 3.5 Scroll Spy navigation linkage
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-links li a');

    const scrollSpyObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const currentId = entry.target.getAttribute('id');
                
                // Group nested/sub-sections logically
                let matchId = currentId;
                if (currentId === 'about') matchId = 'hero';
                if (['photography', 'videography', 'outils'].includes(currentId)) {
                    matchId = 'brands'; // Map design segments to design menu item (07)
                }
                if (currentId === 'academic') {
                    matchId = 'projects'; // Map academic core to projects menu item (04)
                }


                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${matchId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, { threshold: 0.2, rootMargin: '-20% 0px -50% 0px' });

    sections.forEach(sec => scrollSpyObserver.observe(sec));
}

/* ==========================================================================
   4. Hero Typewriter Role Simulator
   ========================================================================== */
function initTypewriter() {
    const roles = ['GIIA Engineering Student', 'Creative Graphic Designer', 'Cinematic Video Editor', 'AI & Software Explorer', 'Problem Solver'];
    const target = document.getElementById('typewriter-text');
    if (!target) return;

    let roleIdx = 0;
    let charIdx = 0;
    let deleting = false;
    let timeSpeed = 100;

    function runType() {
        const text = roles[roleIdx];
        
        if (deleting) {
            target.textContent = text.substring(0, charIdx - 1);
            charIdx--;
            timeSpeed = 50; // Deletes faster
        } else {
            target.textContent = text.substring(0, charIdx + 1);
            charIdx++;
            timeSpeed = 100; // Natural typing speed
        }

        // Typing finished
        if (!deleting && charIdx === text.length) {
            timeSpeed = 2200; // Pause at end of line
            deleting = true;
        } 
        // Deleting finished
        else if (deleting && charIdx === 0) {
            deleting = false;
            roleIdx = (roleIdx + 1) % roles.length;
            timeSpeed = 500; // Brief pause before typing next role
        }

        setTimeout(runType, timeSpeed);
    }
    
    // Launch after short delay
    setTimeout(runType, 800);
}

/* ==========================================================================
   5. Bento Cards & Avatar 3D tilt effects
   ========================================================================== */
function initBentoCardEffects() {
    const tiltTargets = '.bento-card, .vid-card, .cert-bento, .roadmap-content, .project-card, .club-dock-item, .contact-card-link, .contact-form';
    const cards = document.querySelectorAll(tiltTargets);
    
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            
            // Calculate coordinates relative to container center
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            // Degrees of rotation cap
            const angleVal = 10;
            const rotateX = ((centerY - y) / centerY) * angleVal;
            const rotateY = ((x - centerX) / centerX) * angleVal;
            
            // Speed up transformation execution
            card.style.transition = 'transform 0.1s cubic-bezier(0.16, 1, 0.3, 1)';
            card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
        });

        card.addEventListener('mouseleave', () => {
            // Clean restore
            card.style.transition = 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)';
            card.style.transform = 'perspective(800px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
        });
    });

    // 3D Tilt for Hero Avatar Frame
    const avatarWrapper = document.querySelector('.avatar-wrapper');
    const avatarCard = document.querySelector('.avatar-3d-card');
    
    if (avatarWrapper && avatarCard) {
        avatarWrapper.addEventListener('mousemove', (e) => {
            const rect = avatarWrapper.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = ((centerY - y) / centerY) * 15; // Deeper tilt angle
            const rotateY = ((x - centerX) / centerX) * 15;
            
            avatarCard.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.04, 1.04, 1.04)`;
        });
        
        avatarWrapper.addEventListener('mouseleave', () => {
            avatarCard.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
        });
    }
}

/* ==========================================================================
   6. Premium Lightbox Gallery functionality
   ========================================================================== */
const galleryDb = {
    'houmam': [
        "les projets/Houmam Design portfolio/Screenshot 2026-05-07 211041.png",
        "les projets/Houmam Design portfolio/Screenshot 2026-05-07 211121.png",
        "les projets/Houmam Design portfolio/Screenshot 2026-05-07 211133.png",
        "les projets/Houmam Design portfolio/Screenshot 2026-05-07 211156.png"
    ],
    'certificates': [
        "certficates/WhatsApp Image 2026-05-07 at 21.36.13.jpeg",
        "certficates/WhatsApp Image 2026-05-07 at 21.36.30.jpeg",
        "certficates/WhatsApp Image 2026-05-07 at 21.36.43.jpeg",
        "certficates/certficate injazz.jpeg"
    ],
    'milestones': [
        "miltsones/ecocollect.jpeg",
        "miltsones/gitex%20africa.jpeg",
        "miltsones/waterforfutur.jpeg",
        "miltsones/injazz.jpeg"
    ],
    'photography-cat': [
        "photography/cat photography/1111.jpeg",
        "photography/cat photography/6.jpeg",
        "photography/cat photography/8.jpeg",
        "photography/cat photography/dfnbhmfbhfb.jpeg",
        "photography/cat photography/ycbhdschjdcs.jpeg"
    ],
    'photography-portrait': [
        "photography/portrait photography/5.jpeg",
        "photography/portrait photography/9.jpeg",
        "photography/portrait photography/WhatsApp Image 2026-05-07 at 23.17.14.jpeg",
        "photography/portrait photography/WhatsApp Image 2026-05-07 at 23.17.15.jpeg",
        "photography/portrait photography/WhatsApp Image 2026-05-07 at 23.17.16.jpeg",
        "photography/portrait photography/WhatsApp Image 2026-05-07 at 23.17.17.jpeg",
        "photography/portrait photography/WhatsApp Image 2026-05-07 at 23.17.19.jpeg",
        "photography/portrait photography/WhatsApp Image 2026-06-05 at 20.39.55 (1).jpeg"
    ],
    'photography-sunset': [
        "photography/sunset/WhatsApp Image 2026-06-05 at 20.37.25 (1).jpeg",
        "photography/sunset/WhatsApp Image 2026-06-05 at 20.38.14.jpeg",
        "photography/sunset/WhatsApp Image 2026-06-05 at 20.45.13.jpeg",
        "photography/sunset/WhatsApp Image 2026-06-05 at 20.46.02.jpeg"
    ],
    'videography-documentary': [
        "videography/documentary video/ikgai.mp4",
        "videography/documentary video/rachid yazami.mp4",
        "videography/documentary video/مجلس.mp4"
    ],
    'videography-short': [
        "videography/short video/WhatsApp Video 2025-12-07 at 19.54.42_5fea350e.mp4",
        "videography/short video/WhatsApp Video 2025-12-07 at 19.55.06_602a1a7c.mp4",
        "videography/short video/WhatsApp Video 2025-12-07 at 19.55.08_4c3c2e14.mp4",
        "videography/short video/WhatsApp Video 2025-12-07 at 19.59.54_39d0ffe8.mp4",
        "videography/short video/WhatsApp Video 2025-12-07 at 20.00.06_72262845.mp4"
    ],
    'videography-creative': [
        "videography/videographz video/WhatsApp Video 2025-12-07 at 19.55.10_09ed60ec.mp4"
    ]
};

let currentGalleryCategory = '';
let currentGalleryIndex = 0;

function initLightbox() {
    const overlay = document.getElementById('lightbox-overlay');
    const closeBtn = document.querySelector('.close-lightbox');
    const prevBtn = document.querySelector('.lightbox-arrow.prev');
    const nextBtn = document.querySelector('.lightbox-arrow.next');

    if (!overlay) return;

    // Attach click global trigger
    window.openLightbox = function(category, index = 0) {
        currentGalleryCategory = category;
        currentGalleryIndex = index;
        
        overlay.style.display = 'flex';
        setTimeout(() => overlay.classList.add('active'), 10);
        updateLightboxContent();
        
        // Block window scrolling
        document.body.style.overflow = 'hidden';
    };

    function closeLightbox() {
        overlay.classList.remove('active');
        setTimeout(() => overlay.style.display = 'none', 300);
        document.body.style.overflow = '';
        
        // Stop playing video inside lightbox
        const video = document.getElementById('lightbox-video');
        if (video) {
            video.pause();
            video.src = '';
        }
    }

    if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
    
    // Close on click outside media box
    overlay.addEventListener('click', (e) => {
        if (e.target === overlay || e.target.classList.contains('lightbox-content')) {
            closeLightbox();
        }
    });

    if (prevBtn) prevBtn.addEventListener('click', () => slideGallery(-1));
    if (nextBtn) nextBtn.addEventListener('click', () => slideGallery(1));

    // Keyboard support
    document.addEventListener('keydown', (e) => {
        if (!overlay.classList.contains('active')) return;
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft') slideGallery(-1);
        if (e.key === 'ArrowRight') slideGallery(1);
    });
}

function slideGallery(direction) {
    const list = galleryDb[currentGalleryCategory];
    if (!list) return;
    
    currentGalleryIndex += direction;
    
    if (currentGalleryIndex >= list.length) currentGalleryIndex = 0;
    if (currentGalleryIndex < 0) currentGalleryIndex = list.length - 1;
    
    updateLightboxContent();
}

function updateLightboxContent() {
    const list = galleryDb[currentGalleryCategory];
    const item = list[currentGalleryIndex];
    
    const imgEl = document.getElementById('lightbox-img');
    const vidEl = document.getElementById('lightbox-video');
    const capEl = document.getElementById('lightbox-caption');
    
    if (item.endsWith('.mp4')) {
        imgEl.style.display = 'none';
        
        vidEl.src = item;
        vidEl.style.display = 'block';
        vidEl.play().catch(e => console.log('Autoplay blocked:', e));
    } else {
        vidEl.style.display = 'none';
        vidEl.pause();
        vidEl.src = '';
        
        imgEl.src = item;
        imgEl.style.display = 'block';
    }
    
    capEl.textContent = `${item.endsWith('.mp4') ? 'Video' : 'Image'} ${currentGalleryIndex + 1} / ${list.length}`;
}

/* ==========================================================================
   7. Bento Project Hub Modal Dashboard Control
   ========================================================================== */
const projectHubDb = {
    'safi': {
        title: 'SAFI IMMO',
        media: [
            "les projets/SAFI IMMO/WhatsApp Image 2026-05-07 at 20.49.17.jpeg",
            "les projets/SAFI IMMO/WhatsApp Image 2026-05-07 at 20.51.58.jpeg",
            "les projets/SAFI IMMO/WhatsApp Image 2026-05-07 at 20.52.45.jpeg",
            "les projets/SAFI IMMO/WhatsApp Image 2026-05-07 at 20.53.04.jpeg"
        ],
        document: 'les projets/SAFI IMMO/rapport_Safi_Immo.pdf',
        docName: 'rapport_Safi_Immo.pdf',
        docDesc: 'Complete Safi Immo technical report including MVC architecture design, UML use cases modeling, and database SQL specifications.',
        presentation: 'https://canva.link/8d0ujl50a41is95',
        githubCmd: 'git clone https://github.com/Houmamba1/safi-immo-mini-projet.git',
        gitV1: 'https://github.com/Houmamba1/safi-immo-mini-projet.git',
        gitV2: null
    },
    'moustakbali': {
        title: 'Moustakbali',
        media: [
            "les projets/Moustakbali/video injazz.mp4",
            "les projets/Moustakbali/WhatsApp Image 2026-05-07 at 17.56.56.jpeg",
            "les projets/Moustakbali/WhatsApp Image 2026-05-07 at 17.57.12.jpeg",
            "les projets/Moustakbali/WhatsApp Image 2026-05-07 at 17.57.48.jpeg",
            "les projets/Moustakbali/WhatsApp Image 2026-05-07 at 17.58.19.jpeg",
            "les projets/Moustakbali/WhatsApp Image 2026-05-07 at 17.59.06.jpeg",
            "les projets/Moustakbali/WhatsApp Image 2026-05-07 at 18.00.14.jpeg",
            "les projets/Moustakbali/WhatsApp Image 2026-05-07 at 18.00.48.jpeg",
            "les projets/Moustakbali/WhatsApp Image 2026-05-07 at 18.00.59.jpeg",
            "les projets/Moustakbali/WhatsApp Image 2026-05-07 at 18.01.27.jpeg"
        ],
        document: null,
        presentation: null,
        githubCmd: 'git clone https://github.com/Houmamba1/Moustakbali-project-version-2.git',
        gitV1: 'https://github.com/Houmamba1/Moustakbali-project-version-1.git',
        gitV2: 'https://github.com/Houmamba1/Moustakbali-project-version-2.git'
    },
    'houmam': {
        title: 'Houmam Design',
        media: [
            "les projets/Houmam Design portfolio/Screenshot 2026-05-07 211041.png",
            "les projets/Houmam Design portfolio/Screenshot 2026-05-07 211121.png",
            "les projets/Houmam Design portfolio/Screenshot 2026-05-07 211133.png",
            "les projets/Houmam Design portfolio/Screenshot 2026-05-07 211156.png"
        ],
        document: null,
        presentation: null,
        githubCmd: 'git clone https://github.com/Houmamba1',
        gitV1: 'https://github.com/Houmamba1',
        gitV2: null
    }
};

let activeHubProjectId = '';
let activeHubMediaIdx = 0;

function initProjectHub() {
    const hubOverlay = document.getElementById('project-hub-modal');
    const closeBtn = hubOverlay ? hubOverlay.querySelector('.close-modal') : null;
    
    if (!hubOverlay) return;

    window.openProjectHub = function(projectId) {
        activeHubProjectId = projectId;
        activeHubMediaIdx = 0;
        
        hubOverlay.style.display = 'block';
        setTimeout(() => hubOverlay.classList.add('active'), 10);
        document.body.style.overflow = 'hidden';

        // Load project specific content
        const projectData = projectHubDb[projectId];
        document.getElementById('hub-title').textContent = `${projectData.title} - Project Hub`;

        // Render tab panels visibility depending on database
        const tabDocs = document.getElementById('tab-btn-docs');
        if (projectData.document) {
            tabDocs.style.display = 'flex';
            document.getElementById('hub-doc-filename').textContent = projectData.docName;
            document.getElementById('hub-doc-desc').textContent = projectData.docDesc;
            document.getElementById('hub-doc-btn-view').href = projectData.document;
        } else {
            tabDocs.style.display = 'none';
        }

        const tabPres = document.getElementById('tab-btn-presentation');
        if (projectData.presentation) {
            tabPres.style.display = 'flex';
            document.getElementById('hub-presentation-link').href = projectData.presentation;
        } else {
            tabPres.style.display = 'none';
        }

        // Github Code Tab Setup
        document.getElementById('hub-git-clone-cmd').textContent = projectData.githubCmd;
        document.getElementById('hub-code-btn-v1').href = projectData.gitV1;
        
        const gitV2Btn = document.getElementById('hub-code-btn-v2');
        if (projectData.gitV2) {
            gitV2Btn.style.display = 'inline-flex';
            gitV2Btn.href = projectData.gitV2;
            document.getElementById('hub-code-btn-v1').innerHTML = '<i class="fab fa-github"></i> Version 1';
            gitV2Btn.innerHTML = '<i class="fab fa-github"></i> Version 2';
        } else {
            gitV2Btn.style.display = 'none';
            document.getElementById('hub-code-btn-v1').innerHTML = '<i class="fab fa-github"></i> GitHub Repository';
        }

        // Set active tab to Media on open
        switchHubTab('media');
    };

    window.closeProjectHub = function() {
        hubOverlay.classList.remove('active');
        setTimeout(() => hubOverlay.style.display = 'none', 450);
        document.body.style.overflow = '';
        
        // Pause active players
        const video = document.getElementById('hub-media-video');
        if (video) {
            video.pause();
            video.src = '';
        }
    };

    if (closeBtn) closeBtn.addEventListener('click', closeProjectHub);
    
    hubOverlay.addEventListener('click', (e) => {
        if (e.target === hubOverlay) {
            closeProjectHub();
        }
    });

    // Control tabs switching
    window.switchHubTab = function(tabName) {
        document.querySelectorAll('.hub-tab-btn').forEach(btn => btn.classList.remove('active'));
        document.querySelectorAll('.hub-pane').forEach(pane => pane.classList.remove('active'));

        const targetBtn = document.getElementById(`tab-btn-${tabName}`);
        if (targetBtn) targetBtn.classList.add('active');

        const targetPane = document.getElementById(`hub-tab-${tabName}`);
        if (targetPane) targetPane.classList.add('active');

        // Stop media streaming if switching tabs
        const video = document.getElementById('hub-media-video');
        if (tabName !== 'media' && video) {
            video.pause();
        } else if (tabName === 'media') {
            updateHubMedia();
        }
    };

    // Media Gallery controls
    window.prevHubMedia = function() {
        const data = projectHubDb[activeHubProjectId];
        activeHubMediaIdx--;
        if (activeHubMediaIdx < 0) {
            activeHubMediaIdx = data.media.length - 1;
        }
        updateHubMedia();
    };

    window.nextHubMedia = function() {
        const data = projectHubDb[activeHubProjectId];
        activeHubMediaIdx++;
        if (activeHubMediaIdx >= data.media.length) {
            activeHubMediaIdx = 0;
        }
        updateHubMedia();
    };
}

function updateHubMedia() {
    const data = projectHubDb[activeHubProjectId];
    const mediaItem = data.media[activeHubMediaIdx];
    
    const img = document.getElementById('hub-media-img');
    const video = document.getElementById('hub-media-video');
    const counter = document.getElementById('hub-media-counter');

    if (mediaItem.endsWith('.mp4')) {
        img.style.display = 'none';
        video.src = mediaItem;
        video.style.display = 'block';
        video.play().catch(e => console.log('Autoplay blocked:', e));
    } else {
        video.style.display = 'none';
        video.pause();
        video.src = '';
        
        img.src = mediaItem;
        img.style.display = 'block';
    }

    counter.textContent = `${mediaItem.endsWith('.mp4') ? 'Video' : 'Image'} ${activeHubMediaIdx + 1} / ${data.media.length}`;
}

/* ==========================================================================
   8. Performing Video Hover Playback
   ========================================================================== */
function initVideoHoverPlay() {
    const cards = document.querySelectorAll('.vid-card, .project-card');
    cards.forEach(card => {
        const video = card.querySelector('video');
        if (!video) return;

        card.addEventListener('mouseenter', () => {
            // Smoothly play video on card hover
            video.play().catch(e => console.log('Hover play blocked:', e));
        });

        card.addEventListener('mouseleave', () => {
            // Pause and reset
            video.pause();
            video.currentTime = 0;
        });
    });
}

/* ==========================================================================
   Awwwards Premium Interactivity Enhancements
   ========================================================================== */

// 1. Text Scramble Engine
class TextScrambler {
    constructor(el) {
        this.el = el;
        this.chars = '!<>-_\\/[]{}—=+*^?#________';
        this.update = this.update.bind(this);
    }
    setText(newText) {
        const oldText = this.el.innerText;
        const length = Math.max(oldText.length, newText.length);
        const promise = new Promise((resolve) => this.resolve = resolve);
        this.queue = [];
        for (let i = 0; i < length; i++) {
            const from = oldText[i] || '';
            const to = newText[i] || '';
            const start = Math.floor(Math.random() * 25);
            const end = start + Math.floor(Math.random() * 25);
            this.queue.push({ from, to, start, end });
        }
        cancelAnimationFrame(this.frameRequest);
        this.frame = 0;
        this.update();
        return promise;
    }
    update() {
        let output = '';
        let complete = 0;
        for (let i = 0, n = this.queue.length; i < n; i++) {
            let { from, to, start, end, char } = this.queue[i];
            if (this.frame >= end) {
                complete++;
                output += to;
            } else if (this.frame >= start) {
                if (!char || Math.random() < 0.28) {
                    char = this.randomChar();
                    this.queue[i].char = char;
                }
                output += `<span class="scramble-char">${char}</span>`;
            } else {
                output += from;
            }
        }
        this.el.innerHTML = output;
        if (complete === this.queue.length) {
            this.resolve();
        } else {
            this.frameRequest = requestAnimationFrame(this.update);
            this.frame++;
        }
    }
    randomChar() {
        return this.chars[Math.floor(Math.random() * this.chars.length)];
    }
}

function initAwwwardsTextScrambler() {
    // 1. General Elements (Buttons, Tags, Stat Names)
    const generalSelectors = '.btn, .roadmap-tag, .stat-name';
    const generalElements = document.querySelectorAll(generalSelectors);
    
    generalElements.forEach(el => {
        const originalText = el.textContent.trim();
        let scrambler = null;
        
        el.addEventListener('mouseenter', () => {
            if (!scrambler) {
                const textNodes = Array.from(el.childNodes).filter(node => node.nodeType === Node.TEXT_NODE);
                if (textNodes.length > 0) {
                    scrambler = new TextScrambler(textNodes[0]);
                } else {
                    scrambler = new TextScrambler(el);
                }
            }
            scrambler.setText(originalText);
        });
    });

    // 2. Navigation Links (Scramble label text only, keep number static)
    const navLinks = document.querySelectorAll('.nav-links li a');
    navLinks.forEach(link => {
        const navTextEl = link.querySelector('.nav-text');
        if (!navTextEl) return;
        
        const originalText = navTextEl.textContent.trim();
        let scrambler = null;
        
        link.addEventListener('mouseenter', () => {
            if (!scrambler) {
                scrambler = new TextScrambler(navTextEl);
            }
            scrambler.setText(originalText);
        });
    });
}


// 3. Dynamic Card Borders Mouse Hover Glow
function initAwwwardsCardBordersGlow() {
    const glowTargets = '.bento-card, .vid-card, .cert-bento, .project-card, .contact-form, .roadmap-content';
    const cards = document.querySelectorAll(glowTargets);
    
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            // Set mouse coordinates variables for card gradients border mask
            card.style.setProperty('--mouse-x', `${x}px`);
            card.style.setProperty('--mouse-y', `${y}px`);
        });
    });
}

// 4. Spring-based Magnetic Attraction on UI Elements
function initAwwwardsMagneticElements() {
    const magneticSelectors = '.btn, .nav-links li a, .club-dock-item, .contact-card-link, .scroll-indicator, .close-modal';
    const elements = document.querySelectorAll(magneticSelectors);
    
    elements.forEach(el => {
        el.classList.add('magnetic-item');
        
        el.addEventListener('mousemove', (e) => {
            const rect = el.getBoundingClientRect();
            
            // Calculate coordinates relative to center
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            
            // Apply slight displacement (magnetic attraction force)
            const strength = 0.32;
            el.style.transform = `translate3d(${x * strength}px, ${y * strength}px, 0)`;
        });
        
        el.addEventListener('mouseleave', () => {
            // Restore position with CSS transition
            el.style.transform = 'translate3d(0, 0, 0)';
        });
    });
}
