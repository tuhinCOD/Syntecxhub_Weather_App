import moment from "moment-timezone";
import { t } from "../store/i18n";

function TableData({ hourlyData, aiForecast }) {
  if (!hourlyData) return <div>Loading today hourly data...</div>;
  return (
    <>
    <div className="card card-body mt-2">
        <div className="row">
          <div className="col-12">
            <div className="table-responsive" style={{maxHeight: "300px", overflowY: "auto"}}>
              <table className="table table-sm table-bordered mb-0 text-center">
                <thead className="sticky-top">
                <tr>
                    <th>{t("time")}</th>
                    <th>API {t("temperature")} (°C)</th>
                    <th>AI {t("temperature")} (°C)</th>
                    <th>{t("difference")}</th>
                    <th>{t("humidity")}</th>
                </tr>
                </thead>
                <tbody>
                {hourlyData.map((hour, idx) => {
                  const time = moment.unix(hour.dt).tz("Asia/Dhaka").format("DD-MM-YYYY hh:mm A");
                  const temp = hour.main.temp;
                  const diff = Math.abs(aiForecast[idx]?.aiTemp - temp).toFixed(1);
                  return (
                    <tr key={hour.dt}>
                      <td>{time}</td>
                      <td>{temp}°C</td>
                      <td>{aiForecast[idx]?.aiTemp}°C</td>
                      <td>{diff}</td>
                      <td>{aiForecast[idx]?.aiHumidity}%</td>
                    </tr>
                  );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
    </div>
    </>
  )
}

export default TableData;