/**
 * ═══════════════════════════════════════════════════════
 * FIREWORKS - Fuegos artificiales en canvas
 * ═══════════════════════════════════════════════════════
 */

export class Fireworks {
    constructor(selector) {
        this.canvas = document.querySelector(selector);
        this.ctx = this.canvas?.getContext('2d');
        this.particles = [];
        this.animationId = null;

        if (this.canvas) {
            this.init();
        }

        // Escuchar evento de lanzamiento
        window.addEventListener('launchFireworks', () => this.launch());
    }

    init() {
        this.resize();
        window.addEventListener('resize', () => this.resize());
    }

    resize() {
        if (!this.canvas) return;
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }

    launch() {
        this.resize();
        this.createFirework();
        this.animate();

        // Detener después de 5 segundos
        setTimeout(() => {
            cancelAnimationFrame(this.animationId);
            if (this.ctx) {
                this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
            }
        }, 5000);
    }

    createFirework() {
        const x = Math.random() * this.canvas.width;
        const y = Math.random() * (this.canvas.height / 2);
        const colors = ['#991930', '#f0f2f7', '#dae0ec', '#ff6b8a'];

        for (let i = 0; i < 50; i++) {
            const angle = (Math.PI * 2 * i) / 50;
            const velocity = Math.random() * 5 + 2;

            this.particles.push({
                x,
                y,
                vx: Math.cos(angle) * velocity,
                vy: Math.sin(angle) * velocity,
                life: 1,
                color: colors[Math.floor(Math.random() * colors.length)],
                size: Math.random() * 3 + 1
            });
        }
    }

    animate() {
        if (!this.ctx) return;

        this.ctx.fillStyle = 'rgba(0, 0, 0, 0.1)';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

        this.particles.forEach((p, index) => {
            p.x += p.vx;
            p.y += p.vy;
            p.vy += 0.1; // Gravedad
            p.life -= 0.02;

            if (p.life <= 0) {
                this.particles.splice(index, 1);
            } else {
                this.ctx.beginPath();
                this.ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                this.ctx.fillStyle = p.color;
                this.ctx.globalAlpha = p.life;
                this.ctx.fill();
            }
        });

        if (this.particles.length > 0) {
            this.animationId = requestAnimationFrame(() => this.animate());
        }
    }
}