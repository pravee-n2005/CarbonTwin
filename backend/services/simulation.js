// services/simulation.js
const { zones, zoneAdjacency, emissionsHistory } = require('./dataStore');
const { getRandomArbitrary, checkThreshold } = require('../utils/helpers');

// Run core simulation loop
const runSimulation = () => {
  setInterval(() => {
    let totalCO2 = 0;
    const now = Date.now();

    // 5. CLEAN CODE: Helper function for clean category rules
    const getCategoryChange = (zone) => {
      if (zone.category === 'industrial') {
        const baselineCorrection = zone.co2 < 700 ? 5 : 0; // Always high baseline
        return getRandomArbitrary(0.5, 3) + baselineCorrection; // Slowly increasing
      } 
      if (zone.category === 'transport') {
        return getRandomArbitrary(-25, 25); // High fluctuation (random spikes)
      } 
      if (zone.category === 'residential') {
        return getRandomArbitrary(-1, 1); // Stable, low variation
      }
      return 0;
    };

    zones.forEach(zone => {
      // 4. SENSOR PRIORITY: 10 seconds timeout DO NOT override
      const isRecentlyUpdatedBySensor = (now - zone.last_updated) < 10000;
      
      if (!isRecentlyUpdatedBySensor) {
        let change = getCategoryChange(zone);

        // 3. ENVIRONMENT EFFECT: Temperature increases CO2
        if (zone.temperature > 20) {
          change += (zone.temperature - 20) * 0.2; // Slight increase logic
        }

        // 1. CO2 SPREAD: Each zone affects neighbors (+/- 5% variation)
        const neighbors = zoneAdjacency[zone.zone_id] || [];
        neighbors.forEach(neighborId => {
          const neighbor = zones.find(z => z.zone_id === neighborId);
          if (neighbor) {
             const diff = neighbor.co2 - zone.co2;
             change += diff * getRandomArbitrary(0.01, 0.05); // small +/- 5% spread dynamic
          }
        });

        // Apply change and ensure limits
        zone.co2 = Math.max(300, zone.co2 + change); 
        
        // Randomly fluctuate temperature and humidity slightly along with logic
        zone.temperature += getRandomArbitrary(-0.5, 0.5);
        zone.humidity = Math.max(0, Math.min(100, zone.humidity + getRandomArbitrary(-1, 1)));
        
        zone.last_updated = now;
      }

      // Alert System (Bonus Feature)
      checkThreshold(zone.name, zone.co2, 400); 
      
      totalCO2 += zone.co2;
    });

    // Update emissions history
    emissionsHistory.push({
      time: new Date().toISOString(),
      total_co2: Math.round(totalCO2)
    });

    // Limit history to 50 points (as requested)
    if (emissionsHistory.length > 50) {
      emissionsHistory.shift();
    }

  }, 5000); // Trigger every 5 seconds
};

// Fake sensor generator (Bonus Feature)
const runFakeSensors = () => {
  setInterval(() => {
    // Pick a random zone
    const randomZone = zones[Math.floor(Math.random() * zones.length)];
    
    // Call internal update realistically matching POST /sensor-data
    randomZone.co2 = getRandomArbitrary(300, 500);
    randomZone.temperature = getRandomArbitrary(25, 40);
    randomZone.humidity = getRandomArbitrary(40, 80);
    randomZone.last_updated = Date.now();
    
    console.log(`[SENSOR] Updating ${randomZone.name}`);
  }, 10000); // Every 10 seconds
};

module.exports = {
  runSimulation,
  runFakeSensors
};
