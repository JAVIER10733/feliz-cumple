/**
 * ═══════════════════════════════════════════════════════
 * POEM GENERATOR - Generador de Poemas Aleatorios
 * Temática: Amor + Metáforas de Carros 🏎️💖
 * ═══════════════════════════════════════════════════════
 */

export class PoemGenerator {
    /**
     * @param {string} containerSelector - Selector del contenedor principal
     * @param {string} displaySelector - Selector donde se mostrará el poema
     * @param {string} buttonSelector - Selector del botón para generar
     */
    constructor(containerSelector, displaySelector, buttonSelector) {
        this.container = document.querySelector(containerSelector);
        this.display = document.querySelector(displaySelector);
        this.button = document.querySelector(buttonSelector);
        
        // Estado
        this.isGenerating = false;

        // Banco de versos (Fácil de editar y expandir)
        this.verses = {
            starts: [
                "En la autopista de mis sentimientos,",
                "Como un motor que arranca con tu nombre,",
                "Bajo el cielo de nuestras promesas,",
                "En el garaje de mi corazón,",
                "Cuando el semáforo de la vida se pone en verde,"
            ],
            middles: [
                "Acelero cada vez que me sonríes,",
                "Tu voz es el combustible de mis días,",
                "Navegamos juntos sin necesidad de mapa,",
                "Mis latidos suben de revoluciones,",
                "Eres el turbo que impulsa mi alma,"
            ],
            ends: [
                "Y aunque el mundo gire en reversa, te elegiré.",
                "Porque contigo, el viaje nunca termina, Chocomilk.",
                "Eres mi destino final, mi única ruta.",
                "Contigo, cada kilómetro es un recuerdo.",
                "Y prometo cuidarte como a mi motor favorito."
            ]
        };

        if (this.container) {
            this.init();
        }
    }

    /**
     * Inicializa los eventos del generador
     */
    init() {
        if (this.button) {
            this.button.addEventListener('click', () => this.generate());
        }
    }

    /**
     * Genera y muestra un nuevo poema
     */
    generate() {
        if (this.isGenerating) return;
        this.isGenerating = true;

        // Estado de carga en el botón
        if (this.button) {
            const originalText = this.button.innerHTML;
            this.button.innerHTML = '<span>Generando magia... ✨</span>';
            this.button.disabled = true;
        }

        // Simular un pequeño delay para el efecto "premium"
        setTimeout(() => {
            const poem = this.buildPoem();
            this.displayPoem(poem);

            // Restaurar botón
            if (this.button) {
                this.button.innerHTML = '<span>Generar otro poema ✨</span>';
                this.button.disabled = false;
            }
            
            this.isGenerating = false;
        }, 600);
    }

    /**
     * Construye el poema seleccionando versos aleatorios
     * @returns {Object} - Objeto con las 3 partes del poema
     */
    buildPoem() {
        const getRandom = (array) => array[Math.floor(Math.random() * array.length)];
        
        return {
            start: getRandom(this.verses.starts),
            middle: getRandom(this.verses.middles),
            end: getRandom(this.verses.ends)
        };
    }

    /**
     * Muestra el poema en el DOM con animación
     * @param {Object} poem - Las partes del poema
     */
    displayPoem(poem) {
        if (!this.display) return;

        // Limpiar display actual
        this.display.innerHTML = '';

        // Crear estructura del poema
        const poemHTML = `
            <div class="poem-verse poem-verse--start fade-in-up">${poem.start}</div>
            <div class="poem-verse poem-verse--middle fade-in-up">${poem.middle}</div>
            <div class="poem-verse poem-verse--end fade-in-up">${poem.end}</div>
        `;

        this.display.innerHTML = poemHTML;

        // Aplicar animaciones escalonadas
        const verses = this.display.querySelectorAll('.poem-verse');
        verses.forEach((verse, index) => {
            verse.style.animationDelay = `${index * 0.4}s`;
        });
    }
}
