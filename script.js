const apiKey = "7d5e74e7b112e34001dc87b79a2fc7c3";
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

const searchBox = document.querySelector(".search input");
const searchBtn = document.querySelector(".search button");
const weatherIcon = document.querySelector(".weather-icon");
const weatherSection = document.querySelector(".weather");
const errorBox = document.querySelector(".error");
const errorText = document.querySelector(".error p");
const cityEl = document.querySelector(".city");
const tempEl = document.querySelector(".temp");
const humidityEl = document.querySelector(".humidity");
const windEl = document.querySelector(".wind");
const dateTimeEl = document.querySelector(".datetime");

function showError(message) {
  errorText.textContent = message;
  errorBox.style.display = "block";
  weatherSection.style.display = "none";
}

async function checkWeather(city) {
  const trimmedCity = city.trim();

  if (!trimmedCity) {
    showError("Please enter a city name.");
    return;
  }

  try {
    const response = await fetch(
      `${apiUrl}${encodeURIComponent(trimmedCity)}&appid=${apiKey}`
    );

    if (!response.ok) {
      if (response.status === 404) {
        showError("Invalid city name.");
      } else if (response.status === 401) {
        showError("API key is invalid or inactive.");
      } else {
        showError("Unable to fetch weather data. Please try again.");
      }
      return;
    }

    const data = await response.json();

    cityEl.textContent = data.name;

    tempEl.textContent = `${Math.round(data.main.temp)}°C `;
    const conditionSpan = document.createElement("span");
    conditionSpan.className = "condition";
    conditionSpan.textContent = data.weather[0].main;
    tempEl.appendChild(conditionSpan);

    humidityEl.textContent = `${data.main.humidity}%`;
    windEl.textContent = `${Math.round(data.wind.speed * 3.6)} km/h`;

    const iconCode = data.weather[0].icon;
    weatherIcon.src = `img/${iconCode}.png`;
    weatherIcon.alt = data.weather[0].description;

    weatherSection.style.display = "block";
    errorBox.style.display = "none";
  } catch (error) {
    showError("Network error. Check your internet connection.");
  }
}

function updateDateTime() {
  const now = new Date();
  const options = { day: "numeric", month: "long", year: "numeric" };
  const date = now.toLocaleDateString("en-GB", options);

  let hours = now.getHours();
  const minutes = String(now.getMinutes()).padStart(2, "0");
  const ampm = hours >= 12 ? "pm" : "am";
  hours = hours % 12 || 12;

  dateTimeEl.textContent = `${date} | ${hours}:${minutes} ${ampm}`;
}

searchBtn.addEventListener("click", () => {
  checkWeather(searchBox.value);
});

searchBox.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    checkWeather(searchBox.value);
  }
});

updateDateTime();
setInterval(updateDateTime, 60000);