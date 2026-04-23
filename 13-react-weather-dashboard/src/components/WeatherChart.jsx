import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend
} from "chart.js";
import { Line } from "react-chartjs-2";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend);

export default function WeatherChart({ data }) {
  const chartData = {
    labels: data.map((item) => item.dt_txt),
    datasets: [
      {
        label: "Temperature (C)",
        data: data.map((item) => item.main.temp),
        borderColor: "#0d6efd",
        backgroundColor: "rgba(13,110,253,0.2)",
        fill: true,
        tension: 0.3
      }
    ]
  };

  if (!data.length) {
    return <p>Forecast chart will appear here after fetching weather data.</p>;
  }

  return <Line data={chartData} />;
}
