/**
 * ═══════════════════════════════════════════════════════
 * NAVBAR - Menú de navegación responsive
 * ═══════════════════════════════════════════════════════
 */

export class Navbar {
    constructor(headerSelector, toggleSelector, listSelector) {
        this.header = document.querySelector(headerSelector);
        this.toggle = document.querySelector(toggleSelector);
        this.list = document.querySelector(listSelector);
        this.links = this.list?.querySelectorAll('.nav__link');

        if (this.toggle && this.list) {
            this.init();
        }
    }

    init() {
        // Toggle del menú hamburguesa
        this.toggle.addEventListener('click', () => this.toggleMenu());

        // Cerrar al hacer clic en un link
        this.links?.forEach(link => {
            link.addEventListener('click', () => {
                this.closeMenu();
                this.setActiveLink(link);
            });
        });

        // Cerrar al hacer clic fuera
        document.addEventListener('click', (e) => {
            if (!this.header?.contains(e.target)) {
                this.closeMenu();
            }
        });

        // Scroll spy
        window.addEventListener('scroll', () => this.onScroll());
    }

    toggleMenu() {
        const isOpen = this.list.classList.contains('open');
        if (isOpen) {
            this.closeMenu();
        } else {
            this.openMenu();
        }
    }

    openMenu() {
        this.list.classList.add('open');
        this.toggle.classList.add('active');
        this.toggle.setAttribute('aria-expanded', 'true');
    }

    closeMenu() {
        this.list.classList.remove('open');
        this.toggle.classList.remove('active');
        this.toggle.setAttribute('aria-expanded', 'false');
    }

    setActiveLink(activeLink) {
        this.links?.forEach(link => link.classList.remove('active'));
        activeLink.classList.add('active');
    }

    onScroll() {
        if (window.scrollY > 50) {
            this.header?.classList.add('header--scrolled');
        } else {
            this.header?.classList.remove('header--scrolled');
        }
    }
}