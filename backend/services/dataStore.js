// services/dataStore.js
// In-memory data store for the application

// Initialize zones
const zones = [
  {
    zone_id: "ind_1",
    name: "Industrial District",
    co2: 850,
    temperature: 30,
    humidity: 45,
    category: "industrial",
    last_updated: Date.now()
  },
  {
    zone_id: "trans_1",
    name: "Highway Corridor",
    co2: 650,
    temperature: 28,
    humidity: 50,
    category: "transport",
    last_updated: Date.now()
  },
  {
    zone_id: "urb_1",
    name: "Urban Center",
    co2: 550,
    temperature: 26,
    humidity: 55,
    category: "residential",
    last_updated: Date.now()
  },
  {
    zone_id: "res_1",
    name: "Residential Area",
    co2: 400,
    temperature: 22,
    humidity: 60,
    category: "residential",
    last_updated: Date.now()
  }
];

// Zone adjacency map (bonus feature)
const zoneAdjacency = {
  "ind_1": ["trans_1", "urb_1"],
  "trans_1": ["ind_1", "urb_1", "res_1"],
  "urb_1": ["ind_1", "trans_1", "res_1"],
  "res_1": ["trans_1", "urb_1"]
};

// Initial emissions history (Pre-populated to ensure charts never load empty)
const emissionsHistory = [];
const startupTime = Date.now();
let baselineTrack = 2450;

for (let i = 49; i >= 0; i--) {
  emissionsHistory.push({
    time: new Date(startupTime - i * 5000).toISOString(),
    total_co2: baselineTrack
  });
  // Add slight noise to fake past data realistically
  baselineTrack += Math.round((Math.random() * 20) - 10);
}

module.exports = {
  zones,
  zoneAdjacency,
  emissionsHistory
};
