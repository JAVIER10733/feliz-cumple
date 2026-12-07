/**
 * ═══════════════════════════════════════════════════════
 * KEYBOARD - Teclado interactivo
 * ═══════════════════════════════════════════════════════
 */

export class Keyboard {
    constructor(gridSelector, outputSelector) {
        this.grid = document.querySelector(gridSelector);
        this.output = document.querySelector(outputSelector);
        this.keys = this.grid?.querySelectorAll('.key');
        this.clearBtn = document.getElementById('keyboardClear');

        if (this.grid) {
            this.init();
        }
    }

    init() {
        this.keys?.forEach(key => {
            key.addEventListener('click', () => this.pressKey(key));
        });

        this.clearBtn?.addEventListener('click', () => this.clear());

        // Soporte para teclado físico
        document.addEventListener('keydown', (e) => this.handlePhysicalKey(e));
    }

    pressKey(key) {
        const value = key.dataset.key;
        
        if (value === '⌫') {
            this.deleteLast();
        } else {
            this.appendText(value);
        }

        // Efecto visual
        key.classList.add('key--pressed');
        setTimeout(() => key.classList.remove('key--pressed'), 100);
    }

    appendText(text) {
        if (this.output) {
            this.output.textContent += text;
        }
    }

    deleteLast() {
        if (this.output) {
            this.output.textContent = this.output.textContent.slice(0, -1);
        }
    }

    clear() {
        if (this.output) {
            this.output.textContent = '';
        }
    }

    handlePhysicalKey(e) {
        const key = e.key.toUpperCase();
        const keyElement = this.grid?.querySelector(`[data-key="${key}"]`);
        
        if (keyElement) {
            this.pressKey(keyElement);
        } else if (e.key === 'Backspace') {
            this.deleteLast();
        } else if (e.key === ' ') {
            this.appendText(' ');
        }
    }
}