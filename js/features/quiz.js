/**
 * ═══════════════════════════════════════════════════════
 * QUIZ - Test del Amor
 * ═══════════════════════════════════════════════════════
 */

export class Quiz {
    constructor(selector) {
        this.container = document.querySelector(selector);
        this.questionEl = this.container?.querySelector('#quizQuestion h3');
        this.optionsEl = this.container?.querySelector('#quizOptions');
        this.progressBar = this.container?.querySelector('#quizProgressBar');
        this.resultEl = this.container?.querySelector('#quizResult');
        this.resultText = this.container?.querySelector('#quizResultText');
        this.restartBtn = this.container?.querySelector('#quizRestart');

        this.questions = [
            {
                text: '¿Qué es lo que más te gusta de tu pequeña?',
                options: ['Todo, absolutamente todo', 'Su sonrisa y su forma de ser', 'Que me aguante los chistes', 'Que es el amor de mi vida']
            },
            {
                text: '¿Cuánto me extrañas cuando no estamos juntos?',
                options: ['Cada segundo que pasa', 'Demasiado, es un dolor físico', 'Un poquito, pero se pasa', 'Mi alma te busca constantemente']
            },
            {
                text: '¿Qué harías si te doy un beso sorpresa?',
                options: ['Devolverlo con el doble de amor', 'Sonreír como tonto y abrazarte', 'Me sorprendería un poco', 'Pedir uno más, y otro, y otro...']
            },
            {
                text: '¿Cómo definirías nuestro amor en una palabra?',
                options: ['Incondicional', 'Eterno', 'Mágico', 'Bonito']
            },
            {
                text: '¿Estás listo para muchos años más juntos?',
                options: ['Sí, toda la vida y más', 'Por supuesto, mi pequeña', 'Claro que sí, te amo', 'No puedo esperar a envejecer contigo']
            }
        ];

        this.currentQuestion = 0;
        this.score = 0;

        if (this.container) {
            this.init();
        }
    }

    init() {
        this.showQuestion();
        this.restartBtn?.addEventListener('click', () => this.restart());
    }

    showQuestion() {
        const q = this.questions[this.currentQuestion];
        if (this.questionEl) this.questionEl.textContent = q.text;
        
        if (this.optionsEl) {
            this.optionsEl.innerHTML = '';
            q.options.forEach((option, index) => {
                const btn = document.createElement('button');
                btn.className = 'quiz-option';
                btn.textContent = option;
                btn.addEventListener('click', () => this.selectOption(index));
                this.optionsEl.appendChild(btn);
            });
        }

        this.updateProgress();
    }

    selectOption(index) {
        this.score += 10;
        this.currentQuestion++;

        if (this.currentQuestion < this.questions.length) {
            this.showQuestion();
        } else {
            this.showResult();
        }
    }

    updateProgress() {
        const progress = (this.currentQuestion / this.questions.length) * 100;
        if (this.progressBar) {
            this.progressBar.style.width = `${progress}%`;
        }
    }

    showResult() {
        if (this.optionsEl) this.optionsEl.style.display = 'none';
        if (this.questionEl) this.questionEl.style.display = 'none';
        
        let message = '';
        if (this.score >= 40) {
            message = '¡Eres el amor de mi vida! 💖🏎️';
        } else if (this.score >= 30) {
            message = '¡Me amas muchísimo! 💖';
        } else {
            message = '¡Aún puedes mejorar! 😜💖';
        }

        if (this.resultText) this.resultText.textContent = `${message} (Puntuación: ${this.score}/50)`;
        if (this.resultEl) this.resultEl.style.display = 'block';
    }

    restart() {
        this.currentQuestion = 0;
        this.score = 0;
        
        if (this.optionsEl) this.optionsEl.style.display = 'flex';
        if (this.questionEl) this.questionEl.style.display = 'block';
        if (this.resultEl) this.resultEl.style.display = 'none';
        
        this.showQuestion();
    }
}