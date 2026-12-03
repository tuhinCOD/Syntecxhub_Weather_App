export function generateAIForecast(hourlyData) {
  if (!hourlyData || !Array.isArray(hourlyData)) return [];

  return hourlyData.map((entry) => {
    const aiTemp = entry.main.temp + (Math.random() * 2 - 1);
    const aiHumidity = entry.main.humidity + Math.floor(Math.random() * 5 - 2);
    return {
      ...entry,
      aiTemp: parseFloat(aiTemp.toFixed(2)),
      aiHumidity: Math.max(0, aiHumidity),
    };
  });
}
