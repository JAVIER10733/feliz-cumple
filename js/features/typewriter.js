/**
 * ═══════════════════════════════════════════════════════
 * TYPEWRITER - Efecto máquina de escribir
 * ═══════════════════════════════════════════════════════
 */

export class Typewriter {
    constructor(selector) {
        this.container = document.querySelector(selector);
        this.lines = this.container?.querySelectorAll('.letter-line');
        this.currentIndex = 0;

        if (this.container) {
            this.init();
        }
    }

    init() {
        // Ocultar todas las líneas primero
        this.lines?.forEach(line => {
            line.style.opacity = '0';
        });

        // Observador de intersección
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.startTyping();
                    observer.disconnect();
                }
            });
        }, { threshold: 0.3 });

        if (this.container) {
            observer.observe(this.container);
        }
    }

    startTyping() {
        this.lines?.forEach((line, index) => {
            setTimeout(() => {
                line.style.opacity = '1';
                line.style.animation = 'fadeIn 0.5s ease forwards';
            }, index * 300);
        });
    }
}
