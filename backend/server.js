/**
 * server.js
 * Main Express.js Entrypoint
 * Time Complexity average per route: < 2ms (In-Memory Access)
 */
const express = require('express');
const cors = require('cors');

// Import continuous background services
/**
 * simulation.js
 * Core physics and environmental mutation engine.
 * Runs asynchronously via interval.
 */
const { runSimulation, runFakeSensors } = require('./services/simulation');

// Import routes
/**
 * dashboard.js
 * Aggregates live KPI data dynamically.
 * Expected Execution Time: < 1ms
 */
const dashboardRoutes = require('./routes/dashboard');
const zonesRoutes = require('./routes/zones');
const hotspotsRoutes = require('./routes/hotspots');
const emissionsRoutes = require('./routes/emissions');
const sensorRoutes = require('./routes/sensor');
const alertsRoutes = require('./routes/alerts');

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());          // Enable CORS for frontends
app.use(express.json()); // Parse JSON payloads securely

// API Paths
app.use('/dashboard', dashboardRoutes);
app.use('/zones', zonesRoutes);
app.use('/hotspots', hotspotsRoutes);
app.use('/emissions-trend', emissionsRoutes);
app.use('/sensor-data', sensorRoutes);
app.use('/alerts', alertsRoutes);

// Root Endpoint Default
app.get('/', (req, res) => {
  res.json({ 
    message: "CarbonTwin API running perfectly!",
    available_routes: [
      "/dashboard",
      "/zones",
      "/hotspots",
      "/emissions-trend",
      "/sensor-data"
    ]
  });
});

// Start Background Processes
runSimulation();
runFakeSensors();

app.listen(PORT, () => {
  console.log(`[🚀] CarbonTwin Server actively running on http://localhost:${PORT}`);
});
