import moment from "moment-timezone";
import { t } from "../store/i18n";

function HistoricalData({ historyData }) {
  if (!historyData) return <div>Loading historical data...</div>;

  return (
    <>
    <div className="col-12 col-xl-5">
        <div className="card card-body h-100">
            <h6 className="fw-bold">{t("historicalData")}</h6>
            <table className="table table-sm mb-0">
            <thead>
                <tr>
                  <th>{t("date")}</th>
                  <th className="text-center">{t("temperature")} (°C)</th>
                  <th className="text-center">{t("humidity")}</th>
                </tr>
            </thead>
            <tbody>
              {historyData.map((day, i) => {
                return (
                  <tr key={i}>
                    <td>{moment(day.datetime).tz("Asia/Dhaka").format("M-D-YYYY")}</td>
                    <td className="text-center">{day.temp}</td>
                    <td className="text-center">{day.humidity}</td>
                  </tr>
                )
              })}
            </tbody>
            </table>
        </div>
    </div>
    </>
  )
}

export default HistoricalData;