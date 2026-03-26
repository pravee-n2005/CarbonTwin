// routes/hotspots.js
const express = require('express');
const router = express.Router();
const { zones } = require('../services/dataStore');

// GET /hotspots
// Return top zones sorted by CO2 internally, highest at the top (descending)
router.get('/', (req, res) => {
  // Create a copy of the zones array & sort it to avoid changing original references
  const sortedZones = [...zones].sort((a, b) => b.co2 - a.co2);
  res.json(sortedZones);
});

module.exports = router;
