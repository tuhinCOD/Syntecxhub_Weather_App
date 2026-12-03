import { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";

import Header from "./components/Header";
import AreaData from "./components/AreaData";
import AirConditionData from "./components/AirConditionData";
import TodayData from "./components/TodayData.jsx";
import Form from "./components/Form";
import CompareData from "./components/CompareData";
import HistoricalData from "./components/HistoricalData";
import MapData from "./components/MapData";
import ApiAiChart from "./components/ApiAiChart";
import TableData from "./components/TableData";
import ConsentModal from "./components/ConsentModel.jsx";
import { getData } from "./store/dash/dashapi.js";
import { generateAIForecast } from "./store/aiForecastData.js";

function App() {
  import("./assets/custom.js");
  
  const dispatch = useDispatch();
  const weather = useSelector((state) => state.dash.weather);
  const airPollution = useSelector((state) => state.dash.airPollution);
  const hourlyData = useSelector((state) => state.dash.hourlyData);
  const historyData = useSelector((state) => state.dash.historyData);

  const lang = useSelector((state) => state.lang.value);

  useEffect(() => {
    dispatch(getData());
  }, [dispatch, lang]);

  const handleSearch = (city, coords) => {
    dispatch(getData(coords || city));
  };

  const aiForecast = generateAIForecast(hourlyData);

  const [consentGiven, setConsentGiven] = useState(() =>
    localStorage.getItem("userConsent") === "accepted"
  );

  const handleConsent = (accepted) => {
    setConsentGiven(accepted);
    if (accepted) {
      console.log("User accepted consent.");
    } else {
      console.log("User declined consent.");
    }
  };

  return (
    <>
      <div id="app">
        <ConsentModal onConsent={handleConsent} />
        <Header onSearch={handleSearch}/>
        <div className="main-body">
          <div className="container mt-3 pb-3">
            <div className="row g-2">
              <div className="col-12 col-lg-6 col-xl-4">
                <div className="card card-body h-100 p-0 border-0">
                  <AreaData weatherData={weather} />
                  
                  <AirConditionData airData={airPollution} />
                  
                  <TodayData hourlyData={hourlyData}/>
                  <div className="card card-body mt-2">
                    <Form />
                  </div>
                </div>
              </div>
              <div className="col-12 col-lg-6 col-xl-8">
                <div className="card card-body h-100 p-0 border-0">
                  <CompareData aiForecast={aiForecast} hourlyData={hourlyData}/>
                  <div className="row g-2">
                    <HistoricalData historyData={historyData}/>
                    <MapData weatherData={weather}/>
                  </div>
                  <ApiAiChart hourlyData={hourlyData} aiForecast={aiForecast}/>
                  <TableData hourlyData={hourlyData} aiForecast={aiForecast}/>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
