// Particle System
const particlePool = [];
const maxParticles = 50;

function createParticle() {
    let particle = particlePool.find(p => !p.active) || document.createElement('div');
    particle.className = 'particle';
    particle.style.left = Math.random() * 100 + 'vw';
    particle.style.animationDelay = Math.random() * 2 + 's';
    particle.active = true;
    particle.style.display = 'block';
    document.body.appendChild(particle);
    particlePool.push(particle);

    setTimeout(() => {
        particle.active = false;
        particle.style.display = 'none';
    }, 12000);

    if (particlePool.length > maxParticles) {
        const oldParticle = particlePool.shift();
        oldParticle.remove();
    }
}

setInterval(createParticle, 300);

// Smooth Scrolling for Navigation
document.querySelectorAll('.nav a').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const target = document.querySelector(targetId);
        
        if (target) {
            const offsetTop = target.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
        this.blur();
    });
});

// Card Hover Effects
document.querySelectorAll('.holo-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = (y - centerY) / 10;
        const rotateY = (centerX - x) / 10;
        card.style.transform = `translateY(-20px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0) rotateX(0) rotateY(0)';
    });
});

// FAB Click and Keyboard Interaction
document.querySelector('.fab').addEventListener('click', () => {
    document.querySelector('#contact').scrollIntoView({ behavior: 'smooth' });
    const fab = document.querySelector('.fab');
    fab.style.animation = 'none';
    fab.offsetHeight;
    fab.style.animation = 'fabPulse 0.3s ease-in-out';
});

document.querySelector('.fab').addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        document.querySelector('#contact').scrollIntoView({ behavior: 'smooth' });
    }
});

// Parallax Effect
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallax = document.querySelector('.quantum-grid');
    const speed = scrolled * 0.5;
    parallax.style.transform = `translateY(${speed}px)`;
});

// Dynamic Background Color Change
let hue = 0;
setInterval(() => {
    hue = (hue + 1) % 360;
    document.body.style.background = `linear-gradient(135deg, 
        hsl(${hue}, 100%, 5%) 0%, 
        hsl(${(hue + 60) % 360}, 80%, 10%) 50%, 
        hsl(${(hue + 120) % 360}, 100%, 3%) 100%)`;
}, 100);

// Intersection Observer for Animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.8s ease-out forwards';
        }
    });
}, observerOptions);

document.querySelectorAll('.holo-card').forEach(card => {
    observer.observe(card);
});

// Spline Viewer Lazy Loading
document.addEventListener('DOMContentLoaded', () => {
    const splineViewer = document.querySelector('spline-viewer');
    if (splineViewer) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    splineViewer.setAttribute('url', 'https://prod.spline.design/EyRfm7WfXjYpLCde/scene.splinecode');
                    observer.unobserve(splineViewer);
                }
            });
        }, { threshold: 0.1 });
        observer.observe(splineViewer);

        splineViewer.addEventListener('error', () => {
            document.querySelector('.spline-fallback').style.display = 'block';
            splineViewer.style.display = 'none';
        });

        if (!customElements.get('spline-viewer')) {
            document.querySelector('.spline-fallback').style.display = 'block';
            splineViewer.style.display = 'none';
        }
    }
});

// Form Validation
document.querySelector('.contact-form form').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.querySelector('#name').value;
    const email = document.querySelector('#email').value;
    const subject = document.querySelector('#subject').value;
    const message = document.querySelector('#message').value;

    if (!name || !email || !subject || !message) {
        alert('Please fill out all fields.');
        return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        alert('Please enter a valid email address.');
        return;
    }

    alert('Form submitted successfully!'); // Replace with actual backend call
    e.target.reset();
});

// Custom Cursor Movement
document.addEventListener('mousemove', (e) => {
    const cursorGlow = document.querySelector('.cursor-glow');
    cursorGlow.style.left = (e.clientX - 10) + 'px';
    cursorGlow.style.top = (e.clientY - 10) + 'px';
});