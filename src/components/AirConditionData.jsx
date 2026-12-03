import { t } from "../store/i18n";

function AirConditionData({ airData }) {
  if (!airData) return <div>Loading air quality data...</div>;

  const {
    pm2_5,
    pm10,
    so2,
    co,
    no,
    no2,
    nh3,
    o3,
  } = airData;

  return (
    <div className="card card-body mt-2">
      <h4 className="fw-bold">{t("highlight")}</h4>
      <p><i className="bi bi-wind"></i> <span>{t("air")}</span></p>
      <div className="row">
        <div className="col-4 col-sm-3 col-lg-4">
          <span>PM2.5: <span>{pm2_5}</span></span>
        </div>
        <div className="col-4 col-sm-3 col-lg-4">
          <span>PM10: <span>{pm10}</span></span>
        </div>
        <div className="col-4 col-sm-3 col-lg-4">
          <span>SO2: <span>{so2}</span></span>
        </div>
        <div className="col-4 col-sm-3 col-lg-4">
          <span>CO: <span>{co}</span></span>
        </div>
        <div className="col-4 col-sm-3 col-lg-4">
          <span>NO: <span>{no}</span></span>
        </div>
        <div className="col-4 col-sm-3 col-lg-4">
          <span>NO2: <span>{no2}</span></span>
        </div>
        <div className="col-4 col-sm-3 col-lg-4">
          <span>NH3: <span>{nh3}</span></span>
        </div>
        <div className="col-4 col-sm-3 col-lg-4">
          <span>O3: <span>{o3}</span></span>
        </div>
      </div>
    </div>
  );
}

export default AirConditionData;
