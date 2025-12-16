
const API_KEY = "063a3de18e08151bfec06366d30c2e10";
const BASE_URL = "https://api.openweathermap.org/data/2.5/weather";

// Elements
const cityName = document.getElementById("cityName");
const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");

const temp = document.getElementById("temp");
const min_temp = document.getElementById("min_temp");
const max_temp = document.getElementById("max_temp");
const humidity = document.getElementById("humidity");
const feels_like = document.getElementById("feels_like");
const wind_speed = document.getElementById("wind_speed");
const wind_deg = document.getElementById("wind_deg");
const sunrise = document.getElementById("sunrise");
const sunset = document.getElementById("sunset");

// Utils
function unixToTime(unix) {
  return new Date(unix * 1000).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });
}

function changeBackground(temp) {
  document.body.className = "";
  if (temp >= 30) document.body.classList.add("hot");
  else if (temp <= 15) document.body.classList.add("cold");
  else document.body.classList.add("mild");
}

// Fetch Weather
async function getWeather(city) {
  try {
    cityName.innerText = city;

    const res = await fetch(
      `${BASE_URL}?q=${city}&units=metric&appid=${API_KEY}`
    );

    if (!res.ok) throw new Error("City not found");

    const data = await res.json();

    temp.innerText = data.main.temp.toFixed(1);
    min_temp.innerText = data.main.temp_min.toFixed(1);
    max_temp.innerText = data.main.temp_max.toFixed(1);
    humidity.innerText = data.main.humidity;
    feels_like.innerText = data.main.feels_like.toFixed(1);

    wind_speed.innerText = data.wind.speed;
    wind_deg.innerText = data.wind.deg ?? "--";

    sunrise.innerText = unixToTime(data.sys.sunrise);
    sunset.innerText = unixToTime(data.sys.sunset);

    changeBackground(data.main.temp);
  } catch (err) {
    alert("❌ City not found or API key inactive");
  }
}

// Events
searchBtn.addEventListener("click", (e) => {
  e.preventDefault();
  if (cityInput.value.trim()) {
    getWeather(cityInput.value.trim());
  }
});

// Default
getWeather("Delhi");