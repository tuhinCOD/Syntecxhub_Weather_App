import { t } from "../store/i18n";
import { speakText } from "../utils/tts";
import { exportToCSV } from "../utils/exportCsv";

function CompareData({hourlyData, aiForecast}) {
  const handleExportCSV = () => {
    if (!hourlyData || hourlyData.length === 0) return;

    const mergedData = hourlyData.map((hour, i) => ({
      time: new Date(hour.dt * 1000).toLocaleTimeString(),
      temperature: hour.main.temp,
      humidity: hour.main.humidity,
      aiTemp: aiForecast[i]?.aiTemp ?? "",
      aiHumidity: aiForecast[i]?.aiHumidity ?? ""
    }));

    exportToCSV(mergedData, "hourly_with_ai.csv");
  };

  const handleSpeak = () => {
    if (!hourlyData?.length || !aiForecast?.length) {
      speakText("No data available to read.");
      return;
    }

    const report = hourlyData.slice(0, 3).map((hour, i) => {
      const ai = aiForecast[i];
      return `At ${new Date(hour.dt * 1000).toLocaleTimeString()}, temperature is ${hour.main.temp} degrees Celsius. 
      AI prediction is ${ai.aiTemp} degrees.`;
    }).join(' ');

    speakText(report);
  };

  return (
    <div className="card card-body mb-2">
      <div className="d-flex align-items-center justify-content-between flex-column flex-xl-row">
        <p className="text-center text-xl-start mb-2 mb-xl-0">
          <span><i className="bi bi-info-circle"></i></span>
          <span>{t("compare")}</span>
        </p>
        <div className="d-flex align-items-center">
          <select
            defaultValue="select"
            className="form-select form-select-sm shadow-none border-secondary w-auto me-2"
            aria-label="Default select example"
          >
            <option value="select">{t("select")}...</option>
            <option value="1">{t("one")}</option>
            <option value="2">{t("two")}</option>
            <option value="3">{t("three")}</option>
          </select>

          <button className="btn btn-sm btn-outline-secondary me-2" onClick={handleSpeak}
            aria-label="Read comparison data aloud">
            {t("listen")}
          </button>

          <button onClick={handleExportCSV} className="btn btn-sm btn-outline-secondary" aria-label="Download comparison data aloud">
            <i className="bi bi-download me-1"></i>
            <span>CSV</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default CompareData;
