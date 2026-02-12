const apiKey = 'ff4f6b7bf83a9837341d62570f3d2d5a'; 

/**
 * Fetches weather data for a given city from the OpenWeatherMap API.
 * @param {string} city - The name of the city.
 * @returns {Promise<object>} A promise that resolves to the weather data.
 * @throws {Error} Throws an error for invalid cities or network issues.
 */
export async function fetchWeatherData(city) {
    const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    const response = await fetch(apiUrl);

    if (!response.ok) {
        throw new Error('City not found. Please check the spelling.');
    }

    const data = await response.json();
    return data;
}