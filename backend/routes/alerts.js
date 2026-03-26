const express = require('express');
const router = express.Router();
const { zones } = require('../services/dataStore');

// GET /alerts
// Return all zones currently > 400 CO2
router.get('/', (req, res) => {
  const alerts = zones
    .filter(z => z.co2 > 400)
    .map(z => ({
      zone_id: z.zone_id,
      name: z.name,
      co2: Math.round(z.co2)
    }));
    
  res.json(alerts);
});

module.exports = router;
