// Smart Agriculture - Weather Monitoring System

const weatherForm = document.getElementById("weatherForm");

const cityInput = document.getElementById("city");

const weatherResult = document.getElementById("weatherResult");

const message = document.getElementById("message");

const searchButton = document.getElementById("searchButton");

// Display current year
document.getElementById("year").textContent =
    new Date().getFullYear();


// Convert weather codes into descriptions
function getWeatherCondition(code) {

    if (code === 0) return "Clear Sky ☀️";

    if ([1, 2, 3].includes(code)) return "Partly Cloudy 🌤️";

    if ([45, 48].includes(code)) return "Foggy 🌫️";

    if ([51, 53, 55, 56, 57].includes(code)) return "Drizzle 🌦️";

    if ([61, 63, 65, 66, 67].includes(code)) return "Rainy 🌧️";

    if ([71, 73, 75, 77].includes(code)) return "Snowy ❄️";

    if ([80, 81, 82].includes(code)) return "Rain Showers 🌧️";

    if ([85, 86].includes(code)) return "Snow Showers ❄️";

    if ([95, 96, 99].includes(code)) return "Thunderstorm ⛈️";

    return "Weather information unavailable";
}


// Listen for form submission
weatherForm.addEventListener("submit", async function(event) {

    event.preventDefault();

    const city = cityInput.value.trim();

    if (!city) {
        message.textContent = "Please enter a city name.";
        return;
    }

    searchButton.disabled = true;
    searchButton.textContent = "Loading...";

    message.textContent = "Fetching weather information...";

    weatherResult.innerHTML = "";

    try {

        // Step 1: Find the city coordinates
        const geoURL =
            "https://geocoding-api.open-meteo.com/v1/search?name=" +
            encodeURIComponent(city) +
            "&count=1&language=en&format=json";

        const geoResponse = await fetch(geoURL);

        if (!geoResponse.ok) {
            throw new Error("Unable to find the location.");
        }

        const geoData = await geoResponse.json();

        if (!geoData.results || geoData.results.length === 0) {
            throw new Error("City not found. Please try another city.");
        }

        const location = geoData.results[0];

        const latitude = location.latitude;
        const longitude = location.longitude;

        // Step 2: Get current weather information
        const weatherURL =
            "https://api.open-meteo.com/v1/forecast?latitude=" +
            latitude +
            "&longitude=" +
            longitude +
            "&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,wind_speed_10m,weather_code" +
            "&timezone=auto";

        const weatherResponse = await fetch(weatherURL);

        if (!weatherResponse.ok) {
            throw new Error("Unable to retrieve weather data.");
        }

        const weatherData = await weatherResponse.json();

        const current = weatherData.current;

        if (!current) {
            throw new Error("Current weather data is unavailable.");
        }

        // Step 3: Display the weather
        const condition = getWeatherCondition(current.weather_code);

        const locationName =
            [location.name, location.admin1, location.country]
                .filter(Boolean)
                .join(", ");

        weatherResult.innerHTML = `
            <div class="weather-card">

                <h2>Weather in ${locationName}</h2>

                <div class="weather-main">

                    <p class="temperature">
                        ${current.temperature_2m} °C
                    </p>

                    <p class="condition">
                        ${condition}
                    </p>

                </div>

                <div class="weather-grid">

                    <div class="weather-item">
                        <h3>💧 Humidity</h3>
                        <p>${current.relative_humidity_2m}%</p>
                    </div>

                    <div class="weather-item">
                        <h3>🌡️ Feels Like</h3>
                        <p>${current.apparent_temperature} °C</p>
                    </div>

                    <div class="weather-item">
                        <h3>🌧️ Precipitation</h3>
                        <p>${current.precipitation} mm</p>
                    </div>

                    <div class="weather-item">
                        <h3>💨 Wind Speed</h3>
                        <p>${current.wind_speed_10m} km/h</p>
                    </div>

                </div>

            </div>
        `;

        message.textContent =
            "Weather information updated successfully!";

    } catch (error) {

        message.textContent = error.message;

    } finally {

        searchButton.disabled = false;
        searchButton.textContent = "Check Weather";

    }

});

console.log("Weather Monitoring System Loaded Successfully!");