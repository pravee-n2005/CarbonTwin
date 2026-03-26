// routes/zones.js
const express = require('express');
const router = express.Router();
const { zones } = require('../services/dataStore');

// GET /zones
// Returns all zones currently in memory (ideal for updating a Map/Heatmap on the frontend)
router.get('/', (req, res) => {
  res.json(zones);
});

module.exports = router;
