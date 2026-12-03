import { useEffect, useRef } from "react";
import Chart from "chart.js/auto";
import { t } from "../store/i18n";

function ApiAiChart({ hourlyData, aiForecast }) {
  const chartRef = useRef(null);
  const chartInstanceRef = useRef(null);

  useEffect(() => {
    if (!hourlyData || !aiForecast) return;

    const ctx = chartRef.current.getContext("2d");

    if (chartInstanceRef.current) {
      chartInstanceRef.current.destroy();
    }

    const labels = hourlyData.map((item) =>
      new Date(item.dt_txt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    );

    const tempAPI = hourlyData.map((item) => item.main.temp);
    const tempAI = aiForecast.map((item) => item.aiTemp);
    const humidityAPI = hourlyData.map((item) => item.main.humidity);
    const humidityAI = aiForecast.map((item) => item.aiHumidity);

    chartInstanceRef.current = new Chart(ctx, {
      type: "line",
      data: {
        labels,
        datasets: [
          {
            label: "API Temp (°C)",
            data: tempAPI,
            borderColor: "rgba(54, 162, 235, 1)",
            backgroundColor: "rgba(54, 162, 235, 0.2)",
            tension: 0.4,
            yAxisID: "temp",
          },
          {
            label: "AI Temp (°C)",
            data: tempAI,
            borderColor: "rgba(75, 192, 192, 1)",
            backgroundColor: "rgba(75, 192, 192, 0.2)",
            tension: 0.4,
            yAxisID: "temp",
          },
          {
            label: "API Humidity (%)",
            data: humidityAPI,
            borderColor: "rgba(255, 159, 64, 1)",
            backgroundColor: "rgba(255, 159, 64, 0.2)",
            tension: 0.4,
            yAxisID: "humidity",
          },
          {
            label: "AI Humidity (%)",
            data: humidityAI,
            borderColor: "rgba(255, 99, 132, 1)",
            backgroundColor: "rgba(255, 99, 132, 0.2)",
            tension: 0.4,
            yAxisID: "humidity",
          },
        ],
      },
      options: {
        responsive: true,
        interaction: {
          mode: "index",
          intersect: false,
        },
        stacked: false,
        plugins: {
          title: {
            display: true,
            text: "Official vs AI Forecast",
          },
          legend: {
            position: "bottom",
          },
        },
        scales: {
          temp: {
            type: "linear",
            position: "left",
            title: {
              display: true,
              text: "Temperature (°C)",
            },
          },
          humidity: {
            type: "linear",
            position: "right",
            title: {
              display: true,
              text: "Humidity (%)",
            },
            grid: {
              drawOnChartArea: false,
            },
          },
        },
      },
    });
  }, [hourlyData, aiForecast]);

  return (
    <div className="card card-body mt-2">
      <h5 className="mb-3">{t("chart")} (Chart.js)</h5>
      <canvas ref={chartRef} height="200"/>
    </div>
  );
}

export default ApiAiChart;
