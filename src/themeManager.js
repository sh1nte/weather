export class ThemeManager {
    constructor() {
        this.isNight = false;
        this.body = document.body;
        this.themeToggleBtn = document.getElementById('themeToggle');
        this.themeIcon = this.themeToggleBtn?.querySelector('.theme-icon');
    }

    init() {
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme) {
            this.isNight = savedTheme === 'night';
        } else {
            const hour = new Date().getHours();
            this.isNight = hour < 6 || hour >= 18;
        }
        this.applyTheme();
        this.bindEvents();
    }

    bindEvents() {
        if (this.themeToggleBtn) {
            this.themeToggleBtn.addEventListener('click', () => this.toggleTheme());
        }

        document.addEventListener('keydown', (e) => {
            if (e.key.toLowerCase() === 't') {
                this.toggleTheme();
            }
        });
    }

    toggleTheme() {
        this.isNight = !this.isNight;
        this.applyTheme();
        this.saveTheme();
    }

    applyTheme() {
        if (this.isNight) {
            this.body.classList.add('night');
            if (this.themeIcon) this.themeIcon.textContent = '☀️';
        } else {
            this.body.classList.remove('night');
            if (this.themeIcon) this.themeIcon.textContent = '🌙';
        }
    }

    saveTheme() {
        localStorage.setItem('theme', this.isNight ? 'night' : 'day');
    }
}