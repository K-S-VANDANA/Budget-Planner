const { getLocationsByDestination, destinations, startingCities } = require('../data/heritageData');
const { rankLocations, selectLocationsForTrip } = require('../utils/recommendationEngine');
const { optimizeRoute } = require('../utils/routeOptimizer');
const { generateItinerary } = require('../utils/itineraryGenerator');

function normalizeKey(value = '') {
  return String(value).trim().toLowerCase();
}

function normalizeDays(days) {
  const parsedDays = Number.parseInt(days, 10);
  if (Number.isNaN(parsedDays) || parsedDays < 1) return 1;
  return parsedDays;
}

function formatDuration(minutes) {
  if (!minutes) return 'Flexible';
  if (minutes < 60) return `${minutes} mins`;
  if (minutes % 60 === 0) return `${minutes / 60} hour${minutes === 60 ? '' : 's'}`;
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return `${hours} hour${hours === 1 ? '' : 's'} ${mins} mins`;
}

function formatLocationForClient(location) {
  return {
    ...location,
    type: location.heritageType,
    interests: location.tags,
    duration: formatDuration(location.estimatedVisitMinutes),
    lat: location.coordinates.lat,
    lng: location.coordinates.lng
  };
}

function formatItineraryForClient(itinerary) {
  return itinerary.map(dayPlan => ({
    ...dayPlan,
    locations: dayPlan.locations.map(formatLocationForClient),
    slots: dayPlan.slots.map(slot => {
      if (slot.type === 'location') {
        return {
          ...slot,
          location: formatLocationForClient(slot.location)
        };
      }
      return slot;
    }),
    timeSlots: dayPlan.timeSlots.map(slot => {
      if (slot.locations) {
        return {
          ...slot,
          locations: slot.locations.map(formatLocationForClient)
        };
      }
      return slot;
    })
  }));
}

function generateSummary(preferences, selectedLocations, destinationObj, days) {
  const { interests = [], travelStyle = 'Balanced' } = preferences;
  
  const interestText = interests.length > 0 
    ? `focusing on your interests in ${interests.join(', ')}` 
    : 'exploring the rich heritage';

  return `Your personalized ${days}-day ${travelStyle.toLowerCase()} trip to ${destinationObj.name} is ready! We've carefully selected ${selectedLocations.length} locations ${interestText}. Get ready to discover the ${destinationObj.description.toLowerCase()}`;
}

function generateLocationReason(location, preferences, matchDetails) {
  if (matchDetails && matchDetails.reasons && matchDetails.reasons.length > 0) {
    return matchDetails.reasons.join(' ');
  }
  return 'Highly recommended based on your profile.';
}

async function generatePersonalizedTrip(preferences) {
  const from = normalizeKey(preferences.from || preferences.startingPoint || 'bengaluru');
  const to = normalizeKey(preferences.to || preferences.destination || 'hampi');
  const days = normalizeDays(preferences.days || 3);
  const travelStyle = preferences.travelStyle || 'Balanced';

  const normalizedPreferences = {
    ...preferences,
    from,
    to,
    days,
    travelStyle
  };

  const destinationObj = destinations[to];
  const startingCityObj = startingCities[from];

  if (!destinationObj) {
    throw new Error(`Destination '${to}' not found.`);
  }
  if (!startingCityObj) {
    throw new Error(`Starting city '${from}' not found.`);
  }

  // 1. Get locations for the destination
  const destLocations = getLocationsByDestination(to);

  // 2. Rank by user preferences
  const rankedLocations = rankLocations(destLocations, normalizedPreferences);

  // 3. Select appropriate number for trip duration
  const selectedLocations = selectLocationsForTrip(rankedLocations, days, travelStyle);

  // 4. Optimize route
  const routeData = optimizeRoute(selectedLocations, startingCityObj, destinationObj.coordinates);
  
  // Attach reasons to ordered locations
  const orderedLocationsWithReasons = routeData.orderedLocations.map(loc => {
    return {
      ...loc,
      reason: generateLocationReason(loc, normalizedPreferences, { reasons: loc.reasons })
    };
  });

  // 5. Generate itinerary
  const itinerary = generateItinerary(orderedLocationsWithReasons, days, travelStyle, startingCityObj, destinationObj);

  // 6. Generate trip summary
  const summary = generateSummary(normalizedPreferences, selectedLocations, destinationObj, days);

  // 7. Build route for map integration
  const route = orderedLocationsWithReasons.map((loc, index) => ({
    locationId: loc.id,
    name: loc.name,
    latitude: loc.coordinates.lat,
    longitude: loc.coordinates.lng,
    order: index + 1
  }));

  // 8. Return complete trip object
  const formattedRecommendations = orderedLocationsWithReasons.map(loc => ({
    ...formatLocationForClient(loc),
    score: loc.score,
    matchedInterests: loc.matchedInterests,
    reason: loc.reason
  }));

  const reasons = formattedRecommendations.map(loc => ({
    locationName: loc.name,
    matchScore: Math.min(99, Math.max(50, Math.round(loc.score * 3))),
    matchedInterests: loc.matchedInterests || [],
    reasonText: loc.reason
  }));

  const formattedItinerary = formatItineraryForClient(itinerary);

  return {
    from: startingCityObj.name,
    to: destinationObj.name,
    days,
    travellers: preferences.travellers || 1,
    interests: preferences.interests || [],
    travelStyle,
    heritageTypes: preferences.heritageTypes || [],
    locations: formattedRecommendations,
    reasons,
    trip: {
      from: startingCityObj.name,
      destination: destinationObj.name,
      days,
      travellers: preferences.travellers || 1
    },
    preferences: {
      interests: preferences.interests || [],
      travelStyle,
      heritageTypes: preferences.heritageTypes || []
    },
    summary,
    destination: destinationObj,
    startingCity: startingCityObj,
    itinerary: formattedItinerary,
    route,
    recommendations: formattedRecommendations
  };
}

module.exports = {
  generatePersonalizedTrip,
  generateSummary,
  generateLocationReason
};
