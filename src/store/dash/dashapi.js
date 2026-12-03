import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

// set your own api key from openweathermap
const ApiKey = "";
// set your own api key from weather visualcrossing
const anotherApikey = "";

const baseUrl = `https://api.openweathermap.org/data/2.5/weather?appid=${ApiKey}&units=metric`;
const airPollutionUrl = `https://api.openweathermap.org/data/2.5/air_pollution?appid=${ApiKey}`;
const forecastUrl = `https://api.openweathermap.org/data/2.5/forecast?appid=${ApiKey}&units=metric`;
const defaultCity = "dhaka,bd";

export const getData = createAsyncThunk("getData",async (cityOrCoords, { getState }) => {
    try {
      const lang = getState().lang.value;

      let weatherUrl = `${baseUrl}&lang=${lang}`;
      let lat, lon, place;

      if (cityOrCoords?.latitude && cityOrCoords?.longitude) {
        lat = cityOrCoords.latitude;
        lon = cityOrCoords.longitude;
        place = `${lat},${lon}`;
        weatherUrl += `&lat=${lat}&lon=${lon}`;
      } else if (typeof cityOrCoords === "string") {
        place = cityOrCoords;
        weatherUrl += `&q=${cityOrCoords}`;
      } else {
        place = defaultCity;
        weatherUrl += `&q=${defaultCity}`;
      }

      const { data: weatherRes } = await axios.get(weatherUrl);

      const weather = {
        icon: weatherRes.weather[0].icon,
        name: weatherRes.name,
        country: weatherRes.sys.country,
        main: weatherRes.weather[0].main,
        description: weatherRes.weather[0].description,
        temperature: weatherRes.main.temp,
        feelslike: weatherRes.main.feels_like,
        pressure: weatherRes.main.pressure,
        humidity: weatherRes.main.humidity,
        visibility: weatherRes.visibility / 1000,
        windSpeed: weatherRes.wind.speed,
        sunrise: weatherRes.sys.sunrise,
        sunset: weatherRes.sys.sunset,
        date: weatherRes.dt,
        coord: weatherRes.coord,
      };

      lat = weather.coord.lat;
      lon = weather.coord.lon;

      const { data: airRes } = await axios.get(`${airPollutionUrl}&lat=${lat}&lon=${lon}`);
      const airPollution = {
        nh3: airRes.list[0].components.nh3,
        no2: airRes.list[0].components.no2,
        no: airRes.list[0].components.no,
        o3: airRes.list[0].components.o3,
        co: airRes.list[0].components.co,
        so2: airRes.list[0].components.so2,
        pm10: airRes.list[0].components.pm10,
        pm2_5: airRes.list[0].components.pm2_5,
      };

      let forUrl = `${forecastUrl}&lang=${lang}`;
      forUrl += `&lat=${lat}&lon=${lon}`;
      const { data: forecastRes } = await axios.get(forUrl);
      const hourlyData = forecastRes.list.slice(0, 9);

      const today = new Date();
      const endDate = today.toISOString().split('T')[0];
      const startDate = new Date(today.setDate(today.getDate() - 4)).toISOString().split('T')[0];
      const historyUrl = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${place}/${startDate}/${endDate}?key=${anotherApikey}&unitGroup=metric&include=days`;
      const { data: historyRes } = await axios.get(historyUrl);
      const historyData = historyRes.days;

      return { weather, airPollution, hourlyData, historyData };
    } catch (err) {
      console.error(err);
      throw err;
    }
  }
);
