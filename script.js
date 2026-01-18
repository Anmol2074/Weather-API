const apiKey = "17f5e269d2155ebb76e735c49504fc52";
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric";

const searchBox = document.querySelector(".search input");
const searchBtn = document.querySelector(".search button");
const weatherIcon = document.querySelector(".weather-icon");
const card = document.querySelector(".card");

async function checkWeather(city) {
  const response = await fetch(`${apiUrl}&q=${city}&appid=${apiKey}`);

  if (!response.ok) {
    alert("City not found!");
    return;
  }

  const data = await response.json();

  // TEXT DATA
  document.querySelector(".city").innerHTML = data.name;
  document.querySelector(".temp").innerHTML =
    Math.round(data.main.temp) + "°C";
  document.querySelector(".humidity").innerHTML =
    data.main.humidity + "%";
  document.querySelector(".wind").innerHTML =
    data.wind.speed + " km/h";

  const main = data.weather[0].main;

  // RESET
  weatherIcon.className = "fa-solid weather-icon";

  // 🌤 WEATHER BASED ICON + BACKGROUND
  if (main === "Clear") {
    weatherIcon.classList.add("fa-sun");
    weatherIcon.style.color = "#f9d423";

    card.style.background =
      "linear-gradient(180deg, #fceabb, #f8b500)";
  } 
  else if (main === "Clouds") {
    weatherIcon.classList.add("fa-cloud");
    weatherIcon.style.color = "#90a4ae";

    card.style.background =
      "linear-gradient(180deg, #d7d2cc, #304352)";
  } 
  else if (main === "Rain") {
    weatherIcon.classList.add("fa-cloud-rain");
    weatherIcon.style.color = "#4facfe";

    card.style.background =
      "linear-gradient(180deg, #89f7fe, #66a6ff)";
  } 
  else if (main === "Drizzle") {
    weatherIcon.classList.add("fa-cloud-showers-heavy");
    weatherIcon.style.color = "#00c6ff";

    card.style.background =
      "linear-gradient(180deg, #74ebd5, #acb6e5)";
  } 
  else if (main === "Mist") {
    weatherIcon.classList.add("fa-smog");
    weatherIcon.style.color = "#b0bec5";

    card.style.background =
      "linear-gradient(180deg, #e0eafc, #cfdef3)";
  } 
  else {
    weatherIcon.classList.add("fa-cloud-sun");
    weatherIcon.style.color = "#ffb347";

    card.style.background =
      "linear-gradient(180deg, #e3efff, #edf4ff)";
  }

  document.querySelector(".weather").style.display = "block";
}

// 🔍 Search button
searchBtn.addEventListener("click", () => {
  const city = searchBox.value.trim();
  if (city !== "") checkWeather(city);
  else alert("Please enter a city name!");
});

// ⌨️ Enter key
searchBox.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    const city = searchBox.value.trim();
    if (city !== "") checkWeather(city);
    else alert("Please enter a city name!");
  }
});
