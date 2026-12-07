/**
 * ═══════════════════════════════════════════════════════
 * GAME - Botón que huye
 * ═══════════════════════════════════════════════════════
 */

export class Game {
    constructor(selector) {
        this.container = document.querySelector(selector);
        this.btnYes = this.container?.querySelector('#btnYes');
        this.btnNo = this.container?.querySelector('#btnNo');
        this.successEl = this.container?.querySelector('#gameSuccess');
        this.buttonsEl = this.container?.querySelector('.game-buttons');
        this.questionEl = this.container?.querySelector('#gameQuestion');

        if (this.container) {
            this.init();
        }
    }

    init() {
        // Botón Sí
        this.btnYes?.addEventListener('click', () => this.showSuccess());

        // Botón No que huye
        this.btnNo?.addEventListener('mouseover', () => this.moveButton());
        this.btnNo?.addEventListener('touchstart', (e) => {
            e.preventDefault();
            this.moveButton();
        });
    }

    moveButton() {
        if (!this.btnNo) return;

        const containerRect = this.container.getBoundingClientRect();
        const btnRect = this.btnNo.getBoundingClientRect();

        const maxX = containerRect.width - btnRect.width - 20;
        const maxY = containerRect.height - btnRect.height - 20;

        const randomX = Math.random() * maxX - (maxX / 2);
        const randomY = Math.random() * maxY - (maxY / 2);

        this.btnNo.style.transform = `translate(${randomX}px, ${randomY}px)`;
        this.btnNo.style.transition = 'transform 0.3s ease';
    }

    showSuccess() {
        if (this.buttonsEl) this.buttonsEl.style.display = 'none';
        if (this.questionEl) this.questionEl.style.display = 'none';
        if (this.successEl) this.successEl.style.display = 'block';

        // Lanzar fuegos artificiales
        this.launchFireworks();
    }

    launchFireworks() {
        const canvas = document.getElementById('fireworksCanvas');
        if (canvas) {
            const event = new CustomEvent('launchFireworks');
            window.dispatchEvent(event);
        }
    }
}