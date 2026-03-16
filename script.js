// Register Service Worker for PWA
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js')
            .then(reg => console.log('Service Worker registered'))
            .catch(err => console.log('Service Worker registration failed', err));
    });
}

// Custom Cursor
const cursor = document.getElementById('cursor-glow');
document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
});

// Universe Background (Particle System)
const canvas = document.getElementById('universe-bg');
const ctx = canvas.getContext('2d');
let particles = [];

function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

window.addEventListener('resize', resize);
resize();

class Particle {
    constructor() {
        this.reset();
    }
    reset() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2;
        this.speedX = (Math.random() - 0.5) * 0.2;
        this.speedY = (Math.random() - 0.5) * 0.2;
        this.opacity = Math.random();
    }
    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) {
            this.reset();
        }
    }
    draw() {
        ctx.fillStyle = `rgba(255, 173, 210, ${this.opacity})`;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

for (let i = 0; i < 150; i++) {
    particles.push(new Particle());
}

function animateBackground() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
        p.update();
        p.draw();
    });
    requestAnimationFrame(animateBackground);
}
animateBackground();

// Cherry Blossoms
const blossomContainer = document.getElementById('cherry-blossoms');
function createBlossom() {
    const blossom = document.createElement('div');
    blossom.className = 'blossom';
    blossom.style.left = Math.random() * 100 + 'vw';
    blossom.style.animationDuration = Math.random() * 5 + 10 + 's';
    blossom.style.opacity = Math.random();
    blossom.style.width = blossom.style.height = Math.random() * 10 + 10 + 'px';
    blossomContainer.appendChild(blossom);
    
    setTimeout(() => {
        blossom.remove();
    }, 15000);
}
setInterval(createBlossom, 500);

// CSS for blossoms (dynamically added for convenience or can be in style.css)
const style = document.createElement('style');
style.textContent = `
    .blossom {
        position: absolute;
        top: -50px;
        background: radial-gradient(circle, #ffadd2, #ff85b3);
        border-radius: 50% 0 50% 50%;
        animation: fall linear forwards;
    }
    @keyframes fall {
        0% { transform: translateY(0) rotate(0deg); }
        100% { transform: translateY(110vh) rotate(360deg); }
    }
`;
document.head.appendChild(style);

// Scroll Triggered Animations
const observerOptions = {
    threshold: 0.2
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            entry.target.classList.add('active'); // for sections
        }
    });
}, observerOptions);

document.querySelectorAll('.animate-on-scroll, .story-line, section').forEach(el => {
    observer.observe(el);
});

// Invitation Interactions
const btnYes = document.getElementById('btn-yes');
const btnAlready = document.getElementById('btn-already');
const confirmMsg = document.getElementById('confirmation-msg');
const confettiCanvas = document.getElementById('confetti-canvas');
const confCtx = confettiCanvas.getContext('2d');

function startConfetti() {
    confettiCanvas.width = window.innerWidth;
    confettiCanvas.height = window.innerHeight;
    let particles = [];
    const colors = ['#ffadd2', '#b794f4', '#ffd700', '#ffffff'];

    for (let i = 0; i < 150; i++) {
        particles.push({
            x: Math.random() * confettiCanvas.width,
            y: Math.random() * confettiCanvas.height - confettiCanvas.height,
            size: Math.random() * 10 + 5,
            color: colors[Math.floor(Math.random() * colors.length)],
            speedY: Math.random() * 3 + 2,
            speedX: Math.random() * 2 - 1,
            rotation: Math.random() * 360
        });
    }

    function animate() {
        confCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
        particles.forEach(p => {
            p.y += p.speedY;
            p.x += p.speedX;
            p.rotation += 2;
            
            confCtx.save();
            confCtx.translate(p.x, p.y);
            confCtx.rotate(p.rotation * Math.PI / 180);
            confCtx.fillStyle = p.color;
            confCtx.fillRect(-p.size/2, -p.size/2, p.size, p.size);
            confCtx.restore();
        });
        
        if (particles[0].y < confettiCanvas.height + 100) {
            requestAnimationFrame(animate);
        }
    }
    animate();
}

btnYes.addEventListener('click', () => {
    confirmMsg.innerHTML = "✨ 最好的友谊已确认。✨<br>这个网站将永远庆祝我们的友谊。";
    confirmMsg.classList.remove('hidden');
    startConfetti();
    btnYes.style.display = 'none';
    btnAlready.style.display = 'none';
});

btnAlready.addEventListener('click', () => {
    confirmMsg.innerHTML = "🌸 那么，这个网站就是为了庆祝这份友谊。🌸";
    confirmMsg.classList.remove('hidden');
    btnYes.style.display = 'none';
    btnAlready.style.display = 'none';
});

// Smooth Scroll snap behavior or custom logic can go here
