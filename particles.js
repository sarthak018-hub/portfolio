const canvas = document.getElementById('hero-canvas');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let shootingStars = [];
let stars = [];

// Static Background Stars
class Star {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2;
        this.opacity = Math.random();
        // Twinkle effect speed
        this.da = (Math.random() - 0.5) * 0.05;
    }

    update() {
        this.opacity += this.da;
        if (this.opacity > 1 || this.opacity < 0) {
            this.da = -this.da;
        }
    }

    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        // Using the primary accent color for visibility on light theme
        // If theme is dark, this still works well.
        ctx.fillStyle = `rgba(2, 132, 199, ${Math.abs(this.opacity)})`;
        ctx.fill();
    }
}

// Shooting Stars
class ShootingStar {
    constructor() {
        this.reset();
    }

    reset() {
        this.x = Math.random() * canvas.width;
        this.y = 0;
        this.len = (Math.random() * 80) + 10;
        this.speed = (Math.random() * 10) + 6;
        this.size = (Math.random() * 1) + 0.1;
        // Angle: move diagonal right-down
        this.waitTime = new Date().getTime() + (Math.random() * 3000) + 500;
        this.active = false;
    }

    update() {
        if (this.active) {
            this.x -= this.speed;
            this.y += this.speed; // Diagonal movement

            if (this.x < 0 || this.y >= canvas.height) {
                this.active = false;
                this.reset();
            }
        } else {
            if (this.waitTime < new Date().getTime()) {
                this.active = true;
                this.x = Math.random() * (canvas.width + 200); // Start possibly offscreen right
            }
        }
    }

    draw() {
        if (this.active) {
            ctx.strokeStyle = 'rgba(2, 132, 199, 1)';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(this.x, this.y);
            ctx.lineTo(this.x + this.len, this.y - this.len);
            ctx.stroke();

            // Star head
            ctx.beginPath();
            ctx.arc(this.x, this.y, 2, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(2, 132, 199, 1)';
            ctx.fill();
        }
    }
}

function init() {
    stars = [];
    shootingStars = [];

    // Create static stars
    for (let i = 0; i < 50; i++) {
        stars.push(new Star());
    }

    // Create pool of shooting stars
    for (let i = 0; i < 5; i++) {
        shootingStars.push(new ShootingStar());
    }
}

function animate() {
    requestAnimationFrame(animate);
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    stars.forEach(star => {
        star.update();
        star.draw();
    });

    shootingStars.forEach(star => {
        star.update();
        star.draw();
    });
}

window.addEventListener('resize', function () {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    init();
});

init();
animate();
