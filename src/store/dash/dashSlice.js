import { createSlice } from "@reduxjs/toolkit";
import { getData } from "./dashapi";

const initialState = {
  loading: false,
  weather: null,
  airPollution: null,
  hourlyData: null,
  historyData: null,
};

export const dashSlice = createSlice({
  name: "dash",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getData.pending, (state, _) => {
        state.loading = true;
      })
      .addCase(getData.fulfilled, (state, action) => {
        state.loading = false;
        state.weather = action.payload.weather;
        state.airPollution = action.payload.airPollution;
        state.hourlyData = action.payload.hourlyData;
        state.historyData = action.payload.historyData;
      })
      .addCase(getData.rejected, (state, _) => {
        state.loading = false;
      });
  },
});

export const { setLang } = dashSlice.actions;

export default dashSlice.reducer;
