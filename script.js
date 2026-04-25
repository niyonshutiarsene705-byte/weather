const API_KEY = "abd04adfe4cf25be69725a078c379f22";

const weatherDiv = document.getElementById("weather");
const errorDiv = document.getElementById("error");
const loading = document.getElementById("loading");

async function getWeather() {
  const city = document.getElementById("cityInput").value;

  if (!city) return;

  loading.classList.remove("hidden");
  errorDiv.textContent = "";
  weatherDiv.classList.add("hidden");

  try {
    const res = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
    );

    if (!res.ok) throw new Error("City not found");

    const data = await res.json();

    displayWeather(data);

    // Save last city
    localStorage.setItem("lastCity", city);

  } catch (err) {
    errorDiv.textContent = "Location not found. Try again.";
  }

  loading.classList.add("hidden");
}

function displayWeather(data) {
  weatherDiv.classList.remove("hidden");

  document.getElementById("cityName").textContent =
    data.name + ", " + data.sys.country;

  document.getElementById("temp").textContent =
    "🌡 Temp: " + data.main.temp + "°C";

  document.getElementById("condition").textContent =
    "☁️ " + data.weather[0].description;

  document.getElementById("humidity").textContent =
    "💧 Humidity: " + data.main.humidity + "%";

  document.getElementById("wind").textContent =
    "💨 Wind: " + data.wind.speed + " m/s";

  document.getElementById("feels").textContent =
    "🤔 Feels like: " + data.main.feels_like + "°C";
}

// Load last searched city
window.onload = () => {
  const lastCity = localStorage.getItem("lastCity");
  if (lastCity) {
    document.getElementById("cityInput").value = lastCity;
    getWeather();
  }
};