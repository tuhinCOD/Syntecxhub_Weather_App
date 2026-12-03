import moment from "moment-timezone";
import { t } from "../store/i18n";

function TodayData({ hourlyData }) {
  if (!hourlyData) return <div>Loading today hourly data...</div>;

  return (
    <div className="card card-body mt-2">
      <h4 className="fw-bold">{t("today")}</h4>
      <div className="row g-2">
        {hourlyData.map((hour, i) => {
          const time = moment.unix(hour.dt).tz("Asia/Dhaka").format("hh:mm A");
          const icon = hour.weather[0].icon;
          const temp = hour.main.temp;

          return (
            <div className="col-4" key={i}>
              <div className="card text-center">
                <div className="card-body">
                  <span>{time}</span>
                  <div className="d-block">
                    <img
                      src={`https://openweathermap.org/img/wn/${icon}.png`}
                      alt="icon"
                    />
                    <span>{temp}°C</span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default TodayData;
