// routes/dashboard.js
const express = require('express');
const router = express.Router();
const { zones } = require('../services/dataStore');
const { predictCarbonNeutralYear } = require('../services/prediction');

// GET /dashboard
router.get('/', (req, res) => {
  let transport_emissions = 0;
  let industrial_emissions = 0;
  let residential_emissions = 0;
  let total_emissions = 0;

  // Accumulate emissions by category
  zones.forEach(z => {
    total_emissions += z.co2;
    if (z.category === 'transport') transport_emissions += z.co2;
    if (z.category === 'industrial') industrial_emissions += z.co2;
    if (z.category === 'residential') residential_emissions += z.co2;
  });

  const carbon_neutral_year = predictCarbonNeutralYear();

  res.json({
    total_emissions: Math.round(total_emissions),
    transport_emissions: Math.round(transport_emissions),
    industrial_emissions: Math.round(industrial_emissions),
    residential_emissions: Math.round(residential_emissions),
    carbon_neutral_year
  });
});

module.exports = router;
