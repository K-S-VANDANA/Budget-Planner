function generateDayTitle(dayLocations, dayNumber, totalDays, destinationName) {
  if (dayNumber === 1) {
    return `Arrival & Exploring ${destinationName}`;
  }
  if (dayNumber === totalDays) {
    return 'Final Exploration & Return Journey';
  }

  // Determine title based on matched interests first, then fall back to tags.
  let tagsCount = {};
  dayLocations.forEach(loc => {
    const titleTags = loc.matchedInterests && loc.matchedInterests.length > 0
      ? loc.matchedInterests
      : loc.tags;

    titleTags.forEach(tag => {
      tagsCount[tag] = (tagsCount[tag] || 0) + 1;
    });
  });

  const sortedTags = Object.entries(tagsCount).sort((a, b) => b[1] - a[1]);
  const mainTheme = sortedTags.length > 0 ? sortedTags[0][0] : 'Heritage';
  
  const clusterNames = [...new Set(dayLocations.map(l => l.cluster))];
  let clusterTheme = clusterNames.length > 0 ? clusterNames[0].split('-').pop() : 'Wonders';
  clusterTheme = clusterTheme.charAt(0).toUpperCase() + clusterTheme.slice(1);

  return `${mainTheme} and ${clusterTheme} Discovery`;
}

function getLocationsPerDayLimit(travelStyle) {
  if (travelStyle === 'Relaxed') return 3;
  if (travelStyle === 'Exploration Heavy') return 5;
  return 4;
}

function distributeLocationsAcrossDays(orderedLocations, days, travelStyle) {
  const maxPerDay = getLocationsPerDayLimit(travelStyle);
  const dayGroups = [];
  let cursor = 0;

  for (let day = 1; day <= days; day++) {
    const remainingLocations = orderedLocations.length - cursor;
    const remainingDays = days - day + 1;

    if (remainingLocations <= 0) {
      dayGroups.push([]);
      continue;
    }

    const minimumForFutureDays = Math.min(remainingDays - 1, remainingLocations - 1);
    const maxAllowedToday = remainingLocations - minimumForFutureDays;
    const balancedCount = Math.ceil(remainingLocations / remainingDays);
    const count = Math.min(maxPerDay, maxAllowedToday, balancedCount);

    dayGroups.push(orderedLocations.slice(cursor, cursor + count));
    cursor += count;
  }

  return dayGroups;
}

function buildSlotsForDay(dayLocations, day, totalDays, fromCity, destination) {
  const slots = [];
  let slotNumber = 1;

  const addTravelSlot = (time, info) => {
    slots.push({
      id: `day-${day}-slot-${slotNumber++}`,
      time,
      type: 'travel',
      info,
      activity: info
    });
  };

  const addLocationSlot = (time, location) => {
    slots.push({
      id: `day-${day}-slot-${slotNumber++}`,
      time,
      type: 'location',
      location
    });
  };

  if (day === 1) {
    addTravelSlot('Morning', `Travel from ${fromCity.name} to ${destination.name}`);
  }

  const availableTimes = day === 1
    ? ['Afternoon', 'Evening']
    : day === totalDays
      ? ['Morning', 'Afternoon']
      : ['Morning', 'Afternoon', 'Evening'];

  dayLocations.forEach((location, index) => {
    addLocationSlot(availableTimes[index % availableTimes.length], location);
  });

  if (day === totalDays && totalDays > 1) {
    addTravelSlot('Evening', `Return journey to ${fromCity.name}`);
  }

  return slots;
}

function buildTimeSlots(slots) {
  return slots.map(slot => {
    if (slot.type === 'location') {
      return {
        time: slot.time,
        type: 'location',
        locations: [slot.location]
      };
    }

    return {
      time: slot.time,
      activity: slot.info,
      type: 'travel'
    };
  });
}

function generateItinerary(orderedLocations, days, travelStyle, fromCity, destination) {
  const itinerary = [];
  const dayGroups = distributeLocationsAcrossDays(orderedLocations, days, travelStyle);

  for (let day = 1; day <= days; day++) {
    const dayLocs = dayGroups[day - 1] || [];
    const slots = buildSlotsForDay(dayLocs, day, days, fromCity, destination);
    const title = generateDayTitle(dayLocs, day, days, destination.name);

    itinerary.push({
      day,
      title,
      locations: dayLocs,
      slots,
      timeSlots: buildTimeSlots(slots)
    });
  }

  return itinerary;
}

module.exports = {
  generateItinerary,
  generateDayTitle,
  distributeLocationsAcrossDays
};
