const heritageTypeAliases = {
  'Ancient Temples': 'Ancient Temple',
  Forts: 'Fort',
  Palaces: 'Palace',
  'Archaeological Sites': 'Archaeological Site',
  Museums: 'Museum',
  'Cultural Sites': 'Cultural Site',
  'Natural Heritage': 'Natural Heritage'
};

function normalizeHeritageTypes(heritageTypes = []) {
  return heritageTypes.map(type => heritageTypeAliases[type] || type);
}

function calculateRecommendationScore(location, preferences) {
  const { interests = [], heritageTypes = [], travelStyle = 'Balanced' } = preferences;
  const normalizedHeritageTypes = normalizeHeritageTypes(heritageTypes);
  let score = 0;
  const matchedInterests = [];
  const matchedHeritageTypes = [];
  const reasons = [];

  // Interest match: +10 for each matching interest tag
  location.tags.forEach(tag => {
    if (interests.includes(tag)) {
      score += 10;
      matchedInterests.push(tag);
    }
  });
  if (matchedInterests.length > 0) {
    reasons.push(`Matches your interest in ${matchedInterests.join(', ')}.`);
  }

  // Heritage type match: +5 if heritageType matches any of user's heritageTypes
  if (normalizedHeritageTypes.includes(location.heritageType)) {
    score += 5;
    matchedHeritageTypes.push(location.heritageType);
    reasons.push(`A great example of ${location.heritageType}, which you like.`);
  }

  // Importance bonus: location.importance (1-10)
  score += location.importance;
  if (location.importance >= 9) {
    reasons.push(`Must-see location with very high historical importance.`);
  }

  // Photography bonus: +photographyScore if Photography in interests
  if (interests.includes('Photography')) {
    score += location.photographyScore;
    if (location.photographyScore >= 9) {
      reasons.push(`Excellent for photography.`);
    }
  }

  // Family friendly bonus: +8 if Family Friendly in interests and location.familyFriendly
  if (interests.includes('Family Friendly') && location.familyFriendly) {
    score += 8;
    reasons.push(`Very family-friendly and easy to navigate.`);
  }

  // Accessibility bonus: +3 for easy access if Relaxed travel style
  if (travelStyle === 'Relaxed' && location.accessibilityLevel === 'easy') {
    score += 3;
    reasons.push(`Easy to access, fitting your relaxed travel style.`);
  }
  
  if (travelStyle === 'Exploration Heavy' && location.importance >= 7) {
    score += 3;
    reasons.push(`Great for deep exploration.`);
  }

  if (reasons.length === 0) {
    reasons.push(`A wonderful location that adds value to your overall experience.`);
  }

  return { score, matchedInterests, matchedHeritageTypes, reasons };
}

function rankLocations(locations, preferences) {
  const ranked = locations.map(loc => {
    const { score, matchedInterests, matchedHeritageTypes, reasons } = calculateRecommendationScore(loc, preferences);
    return { ...loc, score, matchedInterests, matchedHeritageTypes, reasons };
  });

  // Sort by score descending, then by importance
  return ranked.sort((a, b) => b.score - a.score || b.importance - a.importance);
}

function selectLocationsForTrip(rankedLocations, days, travelStyle) {
  let minPerDay, maxPerDay;

  switch (travelStyle) {
    case 'Relaxed':
      minPerDay = 2; maxPerDay = 3;
      break;
    case 'Exploration Heavy':
      minPerDay = 4; maxPerDay = 5;
      break;
    case 'Balanced':
    default:
      minPerDay = 3; maxPerDay = 4;
      break;
  }

  // Active minutes per day: approx 8 hours = 480 mins
  const maxActiveMinutesPerDay = 480;
  const travelDayMaxMinutes = 240; // less time on first and last days

  const selected = [];
  let currentDayMinutes = 0;
  let currentDayCount = 0;
  let dayIndex = 1;

  for (const loc of rankedLocations) {
    if (dayIndex > days) break;

    const limitMinutes = (dayIndex === 1 || dayIndex === days) ? travelDayMaxMinutes : maxActiveMinutesPerDay;

    if (currentDayMinutes + loc.estimatedVisitMinutes <= limitMinutes && currentDayCount < maxPerDay) {
      selected.push(loc);
      currentDayMinutes += loc.estimatedVisitMinutes;
      currentDayCount++;
    } else {
      dayIndex++;
      if (dayIndex > days) break;
      selected.push(loc);
      currentDayMinutes = loc.estimatedVisitMinutes;
      currentDayCount = 1;
    }
  }

  return selected;
}

module.exports = {
  calculateRecommendationScore,
  rankLocations,
  selectLocationsForTrip,
  normalizeHeritageTypes
};
