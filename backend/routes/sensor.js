// routes/sensor.js
const express = require('express');
const router = express.Router();
const { zones } = require('../services/dataStore');

// POST /sensor-data
// Expected Body: { zone_id, co2, temperature, humidity }
router.post('/', (req, res) => {
  const { zone_id, co2, temperature, humidity } = req.body;

  if (!zone_id || co2 === undefined) {
    return res.status(400).json({ error: "zone_id and co2 are required." });
  }

  const zone = zones.find(z => z.zone_id === zone_id);
  
  if (!zone) {
    return res.status(404).json({ error: "Zone ID not found. Ensure it exists in system." });
  }

  // Update the zone with new physical sensor data
  zone.co2 = co2;
  if (temperature !== undefined) zone.temperature = temperature;
  if (humidity !== undefined) zone.humidity = humidity;
  
  // Update timestamp to ensure simulation respects accurate physical updates
  zone.last_updated = Date.now();

  res.json({ 
    message: "Sensor data updated successfully", 
    zone_state: zone 
  });
});

module.exports = router;
