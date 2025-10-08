import { WeatherData } from './weatherData.js';
import { ThemeManager } from './themeManager.js';

export class WeatherCard {
    constructor() {
        this.data = new WeatherData();
        this.theme = new ThemeManager();

        this.iconEl = document.getElementById('weatherIcon');
        this.tempEl = document.getElementById('weatherTemp');
        this.descEl = document.getElementById('weatherDesc');
        this.refreshBtn = document.getElementById('refreshBtn');
    }

    init() {
        this.theme.init();
        this.bindEvents();
        this.updateWeather();

        document.addEventListener('keydown', (e) => {
            if (e.code === 'Space') {
                e.preventDefault();
                this.updateWeather();
            }
        });
    }

    bindEvents() {
        if (this.refreshBtn) {
            this.refreshBtn.addEventListener('click', () => this.updateWeather());
        }
    }

    updateWeather() {
        const weather = this.data.getWeatherForTime(this.theme.isNight);
        this.animateWeatherChange(weather);
    }

    animateWeatherChange(weather) {
        this.iconEl.classList.add('fade');
        this.tempEl.classList.add('fade');
        this.descEl.classList.add('fade');

        setTimeout(() => {
            this.iconEl.textContent = weather.icon;
            this.tempEl.textContent = `${weather.temp}°C`;
            this.descEl.textContent = weather.desc;

            this.iconEl.classList.remove('fade');
            this.tempEl.classList.remove('fade');
            this.descEl.classList.remove('fade');
        }, 300);
    }
}