/**
 * ═══════════════════════════════════════════════════════
 * MODAL - Modal reutilizable
 * ═══════════════════════════════════════════════════════
 */

export class Modal {
    constructor(selector) {
        this.modal = document.querySelector(selector);
        this.body = this.modal?.querySelector('.modal__body');
        this.closeBtns = this.modal?.querySelectorAll('[data-modal-close]');

        if (this.modal) {
            this.init();
        }
    }

    init() {
        this.closeBtns?.forEach(btn => {
            btn.addEventListener('click', () => this.close());
        });

        // Cerrar con ESC
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.isOpen()) {
                this.close();
            }
        });
    }

    open(content = '') {
        if (this.body && content) {
            this.body.innerHTML = content;
        }
        this.modal?.classList.add('active');
        this.modal?.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
    }

    close() {
        this.modal?.classList.remove('active');
        this.modal?.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    }

    isOpen() {
        return this.modal?.classList.contains('active');
    }
}