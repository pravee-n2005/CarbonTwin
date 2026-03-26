// routes/emissions.js
const express = require('express');
const router = express.Router();
const { emissionsHistory } = require('../services/dataStore');

// GET /emissions-trend -> (handled by standard export logic)
// Returns the past points stored representing totals
router.get('/', (req, res) => {
  res.json(emissionsHistory);
});

module.exports = router;
