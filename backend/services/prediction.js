// services/prediction.js
const { emissionsHistory } = require('./dataStore');

// Predict Carbon Neutral Year based on recent history
const predictCarbonNeutralYear = () => {
  if (emissionsHistory.length < 2) return 2050;

  // Use the available history (up to last 10 points for a trend)
  const history = emissionsHistory.slice(-10);
  
  const firstPoint = history[0];
  const lastPoint = history[history.length - 1];

  const timeDiffMs = new Date(lastPoint.time).getTime() - new Date(firstPoint.time).getTime();
  const co2Diff = lastPoint.total_co2 - firstPoint.total_co2;

  // If there's no decrease, we can't predict carbon neutrality easily
  if (co2Diff >= 0 || timeDiffMs === 0) {
    return 2050;
  }

  // Calculate rate of decrease (CO2 dropped per millisecond)
  const rateOfDecrease = Math.abs(co2Diff) / timeDiffMs;
  
  // Time required to reach 0 CO2 (in milliseconds) based on linear extrapolation
  const timeToZeroMs = lastPoint.total_co2 / rateOfDecrease;

  // Convert milliseconds into roughly years
  const currentYear = new Date().getFullYear();
  const yearsToZero = timeToZeroMs / (1000 * 60 * 60 * 24 * 365); 
  
  const predictedYear = currentYear + Math.round(yearsToZero);
  
  // Logic specification from prompt: Constraints between 2030 and 2050
  if (predictedYear < 2030) return 2030;
  if (predictedYear > 2050) return 2050;

  return predictedYear;
};

module.exports = {
  predictCarbonNeutralYear
};
