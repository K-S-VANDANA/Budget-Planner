function calculateDistance(coord1, coord2) {
  const R = 6371; // Radius of the Earth in km
  const dLat = (coord2.lat - coord1.lat) * Math.PI / 180;
  const dLon = (coord2.lng - coord1.lng) * Math.PI / 180;
  
  const a = 
    Math.sin(dLat/2) * Math.sin(dLat/2) +
    Math.cos(coord1.lat * Math.PI / 180) * Math.cos(coord2.lat * Math.PI / 180) * 
    Math.sin(dLon/2) * Math.sin(dLon/2);
    
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a)); 
  return R * c; // Distance in km
}

function groupByCluster(locations) {
  const clusters = {};
  locations.forEach(loc => {
    if (!clusters[loc.cluster]) {
      clusters[loc.cluster] = [];
    }
    clusters[loc.cluster].push(loc);
  });
  return clusters;
}

function optimizeRoute(selectedLocations, startingCity, destinationCoords) {
  // 1. Group by cluster
  const clustered = groupByCluster(selectedLocations);
  const clusterKeys = Object.keys(clustered);
  
  // Find cluster centers (average coords)
  const clusterCenters = {};
  clusterKeys.forEach(key => {
    const clusterLocs = clustered[key];
    const avgLat = clusterLocs.reduce((sum, l) => sum + l.coordinates.lat, 0) / clusterLocs.length;
    const avgLng = clusterLocs.reduce((sum, l) => sum + l.coordinates.lng, 0) / clusterLocs.length;
    clusterCenters[key] = { lat: avgLat, lng: avgLng };
  });

  // 2. Order clusters by proximity starting from destination center (simplified logic for demo)
  // For a real app, this would be a TSP problem.
  let orderedClusters = [...clusterKeys];
  if (destinationCoords) {
    orderedClusters.sort((a, b) => {
      const distA = calculateDistance(destinationCoords, clusterCenters[a]);
      const distB = calculateDistance(destinationCoords, clusterCenters[b]);
      return distA - distB;
    });
  }

  // 3. Within each cluster, keep recommendation score ahead of generic importance.
  let orderedLocations = [];
  orderedClusters.forEach(key => {
    const locsInCluster = clustered[key];
    locsInCluster.sort((a, b) => (b.score || 0) - (a.score || 0) || b.importance - a.importance);
    orderedLocations = orderedLocations.concat(locsInCluster);
  });

  // Return ordered list with route metadata
  return {
    orderedLocations,
    clusters: orderedClusters
  };
}

module.exports = {
  optimizeRoute,
  calculateDistance,
  groupByCluster
};
