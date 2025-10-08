export class WeatherData {
    constructor() {
        this.weatherOptions = [
            { icon: '☀️', temp: 25, desc: 'Солнечно' },
            { icon: '🌤️', temp: 22, desc: 'Переменная облачность' },
            { icon: '🌧️', temp: 16, desc: 'Дождь' },
            { icon: '🌩️', temp: 18, desc: 'Гроза' },
            { icon: '❄️', temp: -2, desc: 'Снег' },
            { icon: '🌫️', temp: 8, desc: 'Туман' }
        ];
    }

    getRandomWeather() {
        const randomIndex = Math.floor(Math.random() * this.weatherOptions.length);
        return this.weatherOptions[randomIndex];
    }

    getWeatherForTime(isNight) {
        const weather = this.getRandomWeather();
        if (isNight) {
            return { icon: '🌙', temp: weather.temp - 2, desc: 'Ясная ночь' };
        }
        return weather;
    }

    getCurrentWeather() {
        return this.getRandomWeather();
    }
}