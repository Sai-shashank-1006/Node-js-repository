const API_KEY = "YOUR_OPENWEATHERMAP_API_KEY";
const cityInput = document.getElementById("cityInput");
const result = document.getElementById("result");
const searchBtn = document.getElementById("searchBtn");
const chartCtx = document.getElementById("weatherChart");

let weatherChart;

const buildMockSeries = (baseTemp = 30) =>
  ["06:00", "09:00", "12:00", "15:00", "18:00", "21:00"].map((time, index) => ({
    time,
    temp: baseTemp + Math.round(Math.sin(index) * 4)
  }));

const renderChart = (series) => {
  const config = {
    type: "line",
    data: {
      labels: series.map((point) => point.time),
      datasets: [
        {
          label: "Temperature (C)",
          data: series.map((point) => point.temp),
          borderColor: "#0d6efd",
          backgroundColor: "rgba(13,110,253,0.2)",
          tension: 0.3,
          fill: true
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false
    }
  };

  if (weatherChart) {
    weatherChart.destroy();
  }

  weatherChart = new Chart(chartCtx, config);
};

const renderWeather = ({ name, main, weather, wind }) => {
  result.innerHTML = `
    <h2>${name}</h2>
    <p><strong>Temperature:</strong> ${main.temp} C</p>
    <p><strong>Humidity:</strong> ${main.humidity}%</p>
    <p><strong>Condition:</strong> ${weather[0].description}</p>
    <p><strong>Wind Speed:</strong> ${wind.speed} m/s</p>
  `;
};

const fetchWeather = async () => {
  const city = cityInput.value.trim();
  if (!city) {
    result.innerHTML = "<p>Please enter a city name.</p>";
    return;
  }

  if (API_KEY === "YOUR_OPENWEATHERMAP_API_KEY") {
    const mockWeather = {
      name: city,
      main: { temp: 31, humidity: 62 },
      weather: [{ description: "clear sky" }],
      wind: { speed: 4.1 }
    };
    renderWeather(mockWeather);
    renderChart(buildMockSeries(mockWeather.main.temp));
    return;
  }

  try {
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`
    );
    if (!response.ok) {
      throw new Error("Weather request failed");
    }
    const data = await response.json();
    renderWeather(data);
    renderChart(buildMockSeries(Math.round(data.main.temp)));
  } catch (error) {
    result.innerHTML = `<p>${error.message}</p>`;
  }
};

searchBtn.addEventListener("click", fetchWeather);
