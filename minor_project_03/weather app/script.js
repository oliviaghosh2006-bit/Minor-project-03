// ==============================
// OpenWeather API Key
// ==============================

const apiKey = "98075d3f5092fe013366b793abddff2c";

// ==============================
// DOM Elements
// ==============================

const cityInput = document.getElementById("city");
const searchBtn = document.getElementById("searchBtn");

const loader = document.getElementById("loader");
const error = document.getElementById("error");

const weatherIcon = document.getElementById("weatherIcon");
const cityName = document.getElementById("cityName");
const temp = document.getElementById("temp");
const condition = document.getElementById("condition");

const feelsLike = document.getElementById("feelsLike");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const visibility = document.getElementById("visibility");
const country = document.getElementById("country");
const pressure = document.getElementById("pressure");
const sunrise = document.getElementById("sunrise");
const sunset = document.getElementById("sunset");

// ==============================
// Event Listeners
// ==============================

searchBtn.addEventListener("click", getWeather);

cityInput.addEventListener("keypress", (event) => {
    if (event.key === "Enter") {
        getWeather();
    }
});

// ==============================
// Convert Unix Time
// ==============================

const formatTime = (time) => {

    return new Date(time * 1000).toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit"
    });

};

// ==============================
// Fetch Weather
// ==============================

async function getWeather() {

    const city = cityInput.value.trim();

    error.textContent = "";

    if (city === "") {

        error.textContent = "Please enter a city name.";

        return;

    }

    loader.style.display = "block";

    try {

        const url =
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

        const response = await fetch(url);

        if (!response.ok) {

            throw new Error("City not found!");

        }

        const data = await response.json();

        // ES6 Destructuring
        const {
            name,
            weather,
            main,
            wind: windData,
            visibility: visibilityData,
            sys
        } = data;

        // Weather Icon
        weatherIcon.src =
            `https://openweathermap.org/img/wn/${weather[0].icon}@2x.png`;

        cityName.textContent = name;

        temp.textContent =
            `${Math.round(main.temp)}°C`;

        condition.textContent =
            weather[0].description;

        // Change background according to weather
       const weatherMain=weather[0].main.toLowerCase();
       const container= document.querySelector(".container");
       console.log(container);
       container.classList.remove(
        "clear",
        "clouds",
        "rain",
        "drizzle",
        "thunderstorm",
        "snow",
        "mist",
        "haze",
        "fog"
       );
       container.classList.add(weatherMain);
        feelsLike.textContent =
            `${Math.round(main.feels_like)}°C`;

        humidity.textContent =
            `${main.humidity}%`;

        wind.textContent =
            `${windData.speed} m/s`;

        visibility.textContent =
            `${visibilityData / 1000} km`;

        pressure.textContent =
            `${main.pressure} hPa`;

        country.textContent =
            sys.country;

        sunrise.textContent =
            formatTime(sys.sunrise);

        sunset.textContent =
            formatTime(sys.sunset);
        document.getElementById("weatherCard").style.display = "block";
    }

    catch (err) {

        error.textContent = err.message;
        document.getElementById("weatherCard").style.display = "none";


    }

    finally {

        loader.style.display = "none";

    }

}