const apiUrl = "https://api.openweathermap.org/data/2.5/weather";
const apiKey = "eb5de9cdbd754e5de85f9ce46b4293e3";
const searchBox = document.querySelector(".search input");
const searchBtn = document.querySelector(".search button");
const weatherIcon = document.querySelector(".weather-icon");
const loader = document.querySelector(".loader");
const weatherDiv = document.querySelector(".weather");
const checkWeather = async (city) => {
  try {
    const res = await fetch(`${apiUrl}?q=${city}&units=metric&appid=${apiKey}`);
    const data = await res.json();

    loader.style.display = "block";
    weatherDiv.style.display = "none";
    if (data.cod === 200) {
      console.log(data);
      if (data.weather[0].main == "Clouds") {
        weatherIcon.src = "./images/cloudy.png";
      } else if (data.weather[0].main == "Clear") {
        weatherIcon.src = "./images/clear.png";
      } else if (data.weather[0].main == "Rain") {
        weatherIcon.src = "./images/heavy-rain.png";
      } else if (data.weather[0].main == "Drizzle") {
        weatherIcon.src = "./images/heavy-rain.png";
      } else if (data.weather[0].main == "Mist") {
        weatherIcon.src = "./images/mist.png";
      }
      document.querySelector(".city").innerHTML = data.name;
      document.querySelector(".temp").innerHTML = `${
        Math.round(data.main.temp) + "°C"
      }`;
      document.querySelector(".humidity").innerHTML = `${
        data.main.humidity + " " + "%"
      }`;
      document.querySelector(".wind").innerHTML = `${
        data.wind.speed + " " + "km/h"
      }`;
      loader.style.display = "none";
      weatherDiv.style.display = "flex";
    } else {
      loader.style.display = "none";
      alert("City not found!");
    }
  } catch (error) {
    console.error(error);
  }
};

window.addEventListener("load", () => {
  checkWeather("Hanoi");
});

searchBtn.addEventListener("click", () => {
  checkWeather(searchBox.value);
  console.log(searchBox.value);
});

searchBox.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    checkWeather(searchBox.value);
  }
});
