/**
 * ═══════════════════════════════════════════════════════
 * CONSTELLATION - Constelación de recuerdos
 * ═══════════════════════════════════════════════════════
 */

export class Constellation {
    constructor(selector) {
        this.container = document.querySelector(selector);
        this.canvas = this.container?.querySelector('.constellation-canvas');
        this.ctx = this.canvas?.getContext('2d');
        this.stars = this.container?.querySelectorAll('.star-node');

        if (this.container) {
            this.init();
        }
    }

    init() {
        this.resize();
        window.addEventListener('resize', () => this.resize());
        this.drawLines();
        this.initStarInteractions();
    }

    resize() {
        if (!this.canvas || !this.container) return;
        this.canvas.width = this.container.offsetWidth;
        this.canvas.height = this.container.offsetHeight;
        this.drawLines();
    }

    drawLines() {
        if (!this.ctx || !this.stars) return;

        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        this.ctx.strokeStyle = 'rgba(153, 25, 48, 0.3)';
        this.ctx.lineWidth = 1;

        const positions = Array.from(this.stars).map(star => ({
            x: (parseFloat(star.dataset.x) / 100) * this.canvas.width,
            y: (parseFloat(star.dataset.y) / 100) * this.canvas.height
        }));

        // Conectar estrellas cercanas
        for (let i = 0; i < positions.length; i++) {
            for (let j = i + 1; j < positions.length; j++) {
                const distance = Math.hypot(
                    positions[i].x - positions[j].x,
                    positions[i].y - positions[j].y
                );

                if (distance < 200) {
                    this.ctx.beginPath();
                    this.ctx.moveTo(positions[i].x, positions[i].y);
                    this.ctx.lineTo(positions[j].x, positions[j].y);
                    this.ctx.stroke();
                }
            }
        }
    }

    initStarInteractions() {
        this.stars?.forEach(star => {
            star.addEventListener('mouseenter', () => {
                star.classList.add('star--active');
            });

            star.addEventListener('mouseleave', () => {
                star.classList.remove('star--active');
            });
        });
    }
}