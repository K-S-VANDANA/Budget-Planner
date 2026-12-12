const tripService = require('../services/tripService');
const { heritageLocations } = require('../data/heritageData');

async function generateTrip(req, res) {
  try {
    const preferences = req.body;
    // Accept 'destination' as alias for 'to'
    if (preferences.destination && !preferences.to) {
      preferences.to = preferences.destination;
    }
    // Accept 'startingPoint' from the planner form as alias for 'from'
    if (preferences.startingPoint && !preferences.from) {
      preferences.from = preferences.startingPoint;
    }
    // Basic validation
    if (!preferences || !preferences.to || !preferences.from) {
      return res.status(400).json({ error: 'Missing required fields: from, destination (or to)' });
    }

    const trip = await tripService.generatePersonalizedTrip(preferences);
    res.json(trip);
  } catch (error) {
    console.error('Error generating trip:', error);
    res.status(500).json({ error: error.message || 'Internal server error' });
  }
}

async function getHeritage(req, res) {
  try {
    const destination = req.query.destination;
    if (destination) {
      const filtered = heritageLocations.filter(loc => 
        loc.destination.toLowerCase() === destination.toLowerCase()
      );
      return res.json(filtered);
    }
    res.json(heritageLocations);
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
}

async function getHeritageById(req, res) {
  try {
    const { id } = req.params;
    const location = heritageLocations.find(loc => loc.id === id);
    if (!location) {
      return res.status(404).json({ error: 'Location not found' });
    }
    res.json(location);
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
}

module.exports = {
  generateTrip,
  getHeritage,
  getHeritageById
};
