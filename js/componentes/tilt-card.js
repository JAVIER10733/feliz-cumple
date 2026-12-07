/**
 * ═══════════════════════════════════════════════════════
 * TILT CARD - Efecto 3D al mover el mouse
 * ═══════════════════════════════════════════════════════
 */

export class TiltCard {
    constructor(element) {
        this.el = element;
        this.maxTilt = 15;
        this.init();
    }

    init() {
        this.el.addEventListener('mousemove', (e) => this.onMouseMove(e));
        this.el.addEventListener('mouseleave', () => this.onMouseLeave());
    }

    onMouseMove(e) {
        const rect = this.el.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = ((y - centerY) / centerY) * -this.maxTilt;
        const rotateY = ((x - centerX) / centerX) * this.maxTilt;

        this.el.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    }

    onMouseLeave() {
        this.el.style.transform = 'perspective(1000px) rotateX(0) rotateY(0)';
    }
}