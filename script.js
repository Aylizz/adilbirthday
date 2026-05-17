function openEnvelope() {
    const envelope = document.getElementById('envelope');
    envelope.classList.add('open');
    
    setTimeout(() => {
        const emailStage = document.getElementById('email-stage');
        const celebStage = document.getElementById('celebration-stage');
        
        emailStage.style.opacity = '0';
        emailStage.style.visibility = 'hidden';
        
        celebStage.style.opacity = '1';
        celebStage.style.visibility = 'visible';
    }, 800);
}

function triggerCelebration() {
    startConfetti();

    // 1. Hide the assembled cake smoothly
    const mainCake = document.getElementById('main-cake');
    mainCake.style.transform = 'scale(0)';
    mainCake.style.opacity = '0';
    mainCake.style.transition = 'all 0.5s ease';

    // 2. Automatically targets and clears all 4 side photos
    const sidePhotos = document.querySelectorAll('.side-photo');
    sidePhotos.forEach(photo => {
        photo.style.transform = 'scale(0)';
        photo.style.opacity = '0';
    });

    // 3. Slide the photo letter card right into focus
    setTimeout(() => {
        document.getElementById('letter-stage').classList.add('reveal');
    }, 600);
}

// --- Confetti Canvas System ---
const canvas = document.getElementById('confetti-canvas');
const ctx = canvas.getContext('2d');
let confetti = [];

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

class ConfettiParticle {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * -canvas.height - 20;
        this.size = Math.random() * 8 + 6;
        this.color = 'hsl(' + (Math.random() * 360) + ', 80%, 60%)';
        this.speedX = Math.random() * 4 - 2;
        this.speedY = Math.random() * 5 + 4;
        this.rotation = Math.random() * 360;
        this.rotationSpeed = Math.random() * 4 - 2;
    }
    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        this.rotation += this.rotationSpeed;
    }
    draw() {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate((this.rotation * Math.PI) / 180);
        ctx.fillStyle = this.color;
        ctx.fillRect(-this.size / 2, -this.size / 2, this.size, this.size);
        ctx.restore();
    }
}

function startConfetti() {
    for (let i = 0; i < 180; i++) {
        confetti.push(new ConfettiParticle());
    }
    
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        confetti.forEach((p, index) => {
            p.update();
            p.draw();
            if (p.y > canvas.height) confetti.splice(index, 1);
        });

        if (confetti.length > 0) {
            requestAnimationFrame(animate);
        }
    }
    animate();
    
    
}