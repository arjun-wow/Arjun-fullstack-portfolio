const weatherDisplay = document.getElementById('weather-display');

/**
 * Renders the weather information to the page.
 * @param {object} data - The weather data object from the API.
 */
export function displayWeatherInfo(data) {
    const { name, main, weather } = data;
    const temp = main.temp;
    const description = weather[0].description;
    const icon = weather[0].icon;

    const weatherHTML = `
        <h2>${name}</h2>
        <img src="https://openweathermap.org/img/wn/${icon}@2x.png" alt="Weather icon">
        <p class="temperature">${temp.toFixed(1)}°C</p>
        <p class="description">${description}</p>
    `;
    weatherDisplay.innerHTML = weatherHTML;
}

/**
 * Displays an error message in the weather widget.
 * @param {string} message - The error message to display.
 */
export function displayError(message) {
    weatherDisplay.innerHTML = `<p class="error-message">${message}</p>`;
}

/**
 * Displays a loading message in the weather widget.
 */
export function showLoading() {
    weatherDisplay.innerHTML = `<p>Fetching weather...</p>`;
}