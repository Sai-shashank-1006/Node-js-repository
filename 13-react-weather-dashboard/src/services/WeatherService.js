import axios from "axios";

const API_KEY = "YOUR_OPENWEATHERMAP_API_KEY";
const BASE_URL = "https://api.openweathermap.org/data/2.5";

export function getCurrentWeather(city) {
  return axios.get(`${BASE_URL}/weather?q=${city}&appid=${API_KEY}&units=metric`);
}

export function getForecast(city) {
  return axios.get(`${BASE_URL}/forecast?q=${city}&appid=${API_KEY}&units=metric`);
}
