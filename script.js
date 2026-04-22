document.addEventListener('DOMContentLoaded', () => {
    const state = {
        activeFilter: 'all',
        isModalOpen: false,
        lastScroll: 0
    };

    // --- Dynamic Bioluminescence Background ---
    const bgContainer = document.createElement('div');
    bgContainer.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;z-index:-1;background:radial-gradient(circle at 50% 50%, #0a0e1a 0%, #020408 100%);overflow:hidden;';
    document.body.prepend(bgContainer);

    const createFloatingParticle = () => {
        const particle = document.createElement('div');
        const size = Math.random() * 150 + 50;
        const color = Math.random() > 0.5 ? 'rgba(0, 255, 242, 0.15)' : 'rgba(191, 0, 255, 0.15)';
        
        particle.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            background: radial-gradient(circle, ${color} 0%, transparent 70%);
            border-radius: 50%;
            top: ${Math.random() * 100}%;
            left: ${Math.random() * 100}%;
            filter: blur(20px);
            pointer-events: none;
        `;
        
        bgContainer.appendChild(particle);

        const duration = Math.random() * 30000 + 20000;
        particle.animate([
            { transform: 'translate(0, 0) scale(1)', opacity: 0.3 },
            { transform: `translate(${Math.random() * 200 - 100}px, ${Math.random() * 200 - 100}px) scale(1.5)`, opacity: 0.7 },
            { transform: 'translate(0, 0) scale(1)', opacity: 0.3 }
        ], {
            duration: duration,
            iterations: Infinity,
            easing: 'ease-in-out'
        });
    };

    for (let i = 0; i < 15; i++) createFloatingParticle();

    // --- Custom Cursor Glow ---
    const cursorGlow = document.createElement('div');
    cursorGlow.style.cssText = 'position:fixed;width:400px;height:400px;background:radial-gradient(circle, rgba(0, 255, 242, 0.05) 0%, transparent 70%);border-radius:50%;pointer-events:none;z-index:9999;transform:translate(-50%, -50%);transition: width 0.3s, height 0.3s;';
    document.body.appendChild(cursorGlow);

    window.addEventListener('mousemove', (e) => {
        cursorGlow.style.left = e.clientX + 'px';
        cursorGlow.style.top = e.clientY + 'px';
    });

    // --- Interactive Creature Cards ---
    const creatureCards = document.querySelectorAll('.creature-card');
    
    creatureCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            cursorGlow.style.width = '600px';
            cursorGlow.style.height = '600px';
            card.style.transform = 'translateY(-10px) scale(1.02)';
            card.style.boxShadow = '0 20px 40px rgba(0, 255, 242, 0.2)';
        });

        card.addEventListener('mouseleave', () => {
            cursorGlow.style.width = '400px';
            cursorGlow.style.height = '400px';
            card.style.transform = 'translateY(0) scale(1)';
            card.style.boxShadow = 'none';
        });

        card.addEventListener('click', () => {
            const creatureName = card.querySelector('.creature-name').innerText;
            openAdoptionPortal(creatureName);
        });
    });

    // --- Filtering Logic ---
    const filterButtons = document.querySelectorAll('.filter-btn');
    
    filterButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const filter = e.target.dataset.filter;
            state.activeFilter = filter;

            filterButtons.forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');

            creatureCards.forEach(card => {
                const category = card.dataset.category;
                if (filter === 'all' || category === filter) {
                    card.style.display = 'block';
                    card.animate([
                        { opacity: 0, transform: 'scale(0.95)' },
                        { opacity: 1, transform: 'scale(1)' }
                    ], { duration: 400, fill: 'forwards' });
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });

    // --- Adoption Portal Modal Logic ---
    const openAdoptionPortal = (name) => {
        const modal = document.getElementById('adoption-portal');
        const titlePlaceholder = modal.querySelector('.portal-creature-name');
        if (titlePlaceholder) titlePlaceholder.innerText = name;
        
        modal.style.display = 'flex';
        modal.animate([
            { opacity: 0, backdropFilter: 'blur(0px)' },
            { opacity: 1, backdropFilter: 'blur(20px)' }
        ], { duration: 500, fill: 'forwards' });
        
        state.isModalOpen = true;
        document.body.style.overflow = 'hidden';
    };

    const closeModal = () => {
        const modal = document.getElementById('adoption-portal');
        modal.animate([
            { opacity: 1, backdropFilter: 'blur(20px)' },
            { opacity: 0, backdropFilter: 'blur(0px)' }
        ], { duration: 300, fill: 'forwards' }).onfinish = () => {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
            state.isModalOpen = false;
        };
    };

    document.querySelectorAll('.close-portal').forEach(btn => {
        btn.addEventListener('click', closeModal);
    });

    // --- Form Logic: Salinity & Luxury Verification ---
    const adoptionForm = document.getElementById('adoption-form');
    if (adoptionForm) {
        adoptionForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const submitBtn = adoptionForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerText;
            
            submitBtn.disabled = true;
            submitBtn.innerText = 'CALIBRATING HABITAT...';
            
            // Artificial delay for "luxury" processing feel
            setTimeout(() => {
                submitBtn.innerText = 'VERIFYING STABILIZATION...';
                setTimeout(() => {
                    submitBtn.style.background = '#00ff73';
                    submitBtn.innerText = 'ADOPTION SECURED';
                    
                    const successMsg = document.createElement('div');
                    successMsg.style.cssText = 'color:#00ff73;margin-top:20px;text-align:center;font-family:serif;font-style:italic;';
                    successMsg.innerText = "A private courier will arrive at your estate within two lunar cycles with your specimen's pressure-regulated transport unit.";
                    adoptionForm.appendChild(successMsg);
                    
                    setTimeout(() => {
                        closeModal();
                        submitBtn.disabled = false;
                        submitBtn.innerText = originalText;
                        submitBtn.style.background = '';
                        successMsg.remove();
                    }, 4000);
                }, 2000);
            }, 1500);
        });
    }

    // --- Parallax Scrolling Effect for Navigation ---
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        const nav = document.querySelector('nav');
        
        if (currentScroll > state.lastScroll && currentScroll > 100) {
            nav.style.transform = 'translateY(-100%)';
        } else {
            nav.style.transform = 'translateY(0)';
            nav.style.background = currentScroll > 50 ? 'rgba(2, 4, 8, 0.95)' : 'transparent';
        }
        state.lastScroll = currentScroll;
    });

    // --- Creature Stat Bars Animation on View ---
    const observerOptions = { threshold: 0.5 };
    const statObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const bars = entry.target.querySelectorAll('.stat-fill');
                bars.forEach(bar => {
                    const targetWidth = bar.dataset.level || '100%';
                    bar.style.width = targetWidth;
                });
            }
        });
    }, observerOptions);

    creatureCards.forEach(card => statObserver.observe(card));

    // --- Soundscape (Optional/Ambient trigger) ---
    // Note: Most browsers block autoplay. This triggers on first click.
    const initAmbientSound = () => {
        console.log("Hydro-acoustic atmosphere initialized...");
        document.removeEventListener('click', initAmbientSound);
    };
    document.addEventListener('click', initAmbientSound);
});