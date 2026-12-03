import moment from "moment-timezone";
import { t } from "../store/i18n";

function AreaData({ weatherData }) {
  if (!weatherData) return <div>Loading weather...</div>;

  const {
    name,
    country,
    date,
    icon,
    temperature,
    sunrise,
    sunset,
    feelslike,
    main,
    description,
    humidity,
    pressure,
    visibility,
    windSpeed,
  } = weatherData;

  const formattedDate = moment.unix(date).tz("Asia/Dhaka").format("MMM D, hh:mm A");
  const formatTime = (timestamp) => moment.unix(timestamp).tz("Asia/Dhaka").format("hh:mm");

  return (
    <>
    <div className="today-short card card-body">
      <div className="row">
        <div className="col-8">
          <div className="d-flex align-items-center mb-3">
            <div className="fs-3"><i className="bi bi-geo-alt"></i></div>
            <h5 className="fw-bold m-0">
              <div><span>{name}</span>, <span>{country}</span></div>
              <div className="fw-normal fs-6">
                <span><i className="bi bi-calendar"></i></span>
                <span>{formattedDate}</span>
              </div>
            </h5>
          </div>
          <div>
            <span className="h2 m-0 fw-bold">
              <img src={`https://openweathermap.org/img/w/${icon}.png`} alt={description} />
            </span>
            <span>
              <span className="h2 m-0 fw-bold">{temperature}</span>
              <span>°C</span>
            </span>
          </div>
        </div>
        <div className="col-4">
          <div className="sunrise d-flex align-items-center">
            <span className="h1 m-0"><i className="bi bi-sunrise"></i></span>
            <div className="ms-2">
              <p className="m-0">{t("sunrise")}</p>
              <p className="m-0">{formatTime(sunrise)}AM</p>
            </div>
          </div>
          <div className="sunrise d-flex align-items-center">
            <span className="h1 m-0"><i className="bi bi-sunset"></i></span>
            <div className="ms-2">
              <p className="m-0">{t("sunset")}</p>
              <p className="m-0">{formatTime(sunset)}PM</p>
            </div>
          </div>
        </div>
      </div>
      <div className="mt-2">
        <p className="mb-2">
          {t("feels_like")} <i className="bi bi-thermometer-half"></i> {feelslike}°C. {main}. {description}.
        </p>
        <div className="row">
          <div className="col-6">
            <i className="bi bi-droplet"></i> {t("humidity")}: {humidity}%
          </div>
          <div className="col-6">
            <i className="bi bi-compass"></i> {t("pressure")}: {pressure} hPa
          </div>
          <div className="col-6">
            <i className="bi bi-eye"></i> {t("visibility")}: {visibility} km
          </div>
          <div className="col-6">
            <i className="bi bi-cursor"></i> {t("wind_speed")}: {windSpeed} m/s
          </div>
        </div>
      </div>
    </div>
    </>
  );
}

export default AreaData;
