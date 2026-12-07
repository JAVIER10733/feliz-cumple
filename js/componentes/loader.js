/**
 * ═══════════════════════════════════════════════════════
 * LOADER - Pantalla de carga
 * ═══════════════════════════════════════════════════════
 */

export class Loader {
    constructor(selector) {
        this.loader = document.querySelector(selector);
    }

    show() {
        this.loader?.classList.remove('hidden');
    }

    hide() {
        this.loader?.classList.add('hidden');
        setTimeout(() => {
            this.loader?.remove();
        }, 800);
    }

    updateProgress(percent) {
        const bar = this.loader?.querySelector('.loader__bar-fill');
        if (bar) {
            bar.style.width = `${percent}%`;
        }
    }
}