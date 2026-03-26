// utils/helpers.js

// Generate a random number between min and max
const getRandomArbitrary = (min, max) => {
  return Math.random() * (max - min) + min;
};

// Check if a value exceeds a threshold and log a warning (Bonus feature)
const checkThreshold = (zoneName, co2Level, threshold = 400) => {
  if (co2Level > threshold) {
    console.warn(`[ALERT] High CO2 in ${zoneName}`);
  }
};

module.exports = {
  getRandomArbitrary,
  checkThreshold
};
