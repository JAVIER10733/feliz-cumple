/**
 * ═══════════════════════════════════════════════════════
 * TOAST - Notificaciones
 * ═══════════════════════════════════════════════════════
 */

export class Toast {
    constructor(containerSelector) {
        this.container = document.querySelector(containerSelector);
    }

    show(message, type = 'success', duration = 3000) {
        if (!this.container) return;

        const toast = document.createElement('div');
        toast.className = `toast toast--${type}`;
        toast.textContent = message;

        this.container.appendChild(toast);

        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transform = 'translateX(100%)';
            setTimeout(() => toast.remove(), 300);
        }, duration);
    }

    success(message) {
        this.show(message, 'success');
    }

    error(message) {
        this.show(message, 'error');
    }
}