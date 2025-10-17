import { fetchWeatherData } from './api.js';
import { displayWeatherInfo, displayError, showLoading } from './ui.js';

const cityInput = document.getElementById('city-input');
const searchBtn = document.getElementById('search-btn');

async function handleSearch() {
    const city = cityInput.value.trim();

    if (!city) {
        displayError('Please enter a city name.');
        return;
    }

    showLoading();

    try {
        const weatherData = await fetchWeatherData(city);
        displayWeatherInfo(weatherData);
    } catch (error) {
        displayError(error.message);
    }
}

searchBtn.addEventListener('click', handleSearch);

cityInput.addEventListener('keyup', (event) => {
    if (event.key === 'Enter') {
        handleSearch();
    }
});