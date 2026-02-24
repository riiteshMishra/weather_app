const body = document.querySelector("body");
const inputField = document.querySelector("#search-input");
const searchBtn = document.querySelector(".search-icon-wrapper");
const locationBtn = document.querySelector(".location-icon-wrapper");
const API_KEY = "b3af3bcc7511be7ed7799617f61998a7";

// SEARCH
searchBtn.addEventListener("click", () => {
  const value = inputField.value.trim();
  if (value) fetchLoactionDetails(value);
});

// ENTER KEY SUPPORT
inputField.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    const value = inputField.value.trim();
    if (value) fetchLoactionDetails(value);
  }
});

function displayWeather(data) {
  const {
    name,
    sys: { country, sunrise, sunset },
    main: { temp, temp_min, temp_max, humidity, feels_like },
    wind: { speed },
    weather,
    visibility,
  } = data;

  const tempC = (temp - 273.15).toFixed(1);
  const minC = (temp_min - 273.15).toFixed(1);
  const maxC = (temp_max - 273.15).toFixed(1);
  const feelsLikeC = (feels_like - 273.15).toFixed(1);
  const windKmH = (speed * 3.6).toFixed(1);

  const sunriseTime = new Date(sunrise * 1000).toLocaleTimeString();
  const sunsetTime = new Date(sunset * 1000).toLocaleTimeString();
  const visibilityKm = (visibility / 1000).toFixed(1);

  const description = weather[0].description;
  const icon = weather[0].icon;

  // UI UPDATE
  document.querySelector("#city").innerText = `${name}, ${country}`;
  document.querySelector("#temp").innerText = `${tempC}°C`;
  document.querySelector("#desc").innerText = description;
  document.querySelector("#feels-like").innerText =
    `Feels like: ${feelsLikeC}°C`;
  document.querySelector("#humidity").innerText = `Humidity: ${humidity}%`;
  document.querySelector("#wind").innerText = `Wind: ${windKmH} km/h`;
  document.querySelector("#min-temp").innerText = `Min: ${minC}°C`;
  document.querySelector("#max-temp").innerText = `Max: ${maxC}°C`;
  document.querySelector("#sunrise").innerText = `Sunrise: ${sunriseTime}`;
  document.querySelector("#sunset").innerText = `Sunset: ${sunsetTime}`;
  document.querySelector("#visibility").innerText =
    `Visibility: ${visibilityKm} km`;

  document.querySelector("#weather-icon").src =
    `https://openweathermap.org/img/wn/${icon}@2x.png`;
}

async function fetchLoactionDetails(param = "balua") {
  try {
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${param}&appid=${API_KEY}`,
    );

    const weatherData = await response.json();

    if (weatherData.cod !== 200) {
      alert("City not found");
      return;
    }

    displayWeather(weatherData);
  } catch (error) {
    console.log(error);
  }
}

// FETCH LOCATION BY COORDS
async function fetchWeatherByCoords(lat, lon) {
  try {
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}`,
    );

    const data = await response.json();

    if (data.cod !== 200) {
      alert("Unable to fetch weather");
      return;
    }

    displayWeather(data);
  } catch (error) {
    console.log(error);
  }
}
// FETCH LAT AND LONG
locationBtn.addEventListener("click", () => {
  if (navigator.geolocation) {
    // GET CURRENT POSITION
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;

        console.log("Lat:", latitude);
        console.log("Lon:", longitude);

        fetchWeatherByCoords(latitude, longitude);
      },
      (error) => {
        alert("Location access denied");
        console.log(error);
      },
    );
  } else {
    alert("Geolocation not supported in this browser");
  }
});

window.addEventListener("load", () => {
  fetchLoactionDetails();
});
