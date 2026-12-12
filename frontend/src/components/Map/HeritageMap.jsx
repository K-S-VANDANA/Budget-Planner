import React, { useEffect, useState } from 'react';

import {
  APIProvider,
  Map,
  Marker,
  InfoWindow,
  Polyline,
  useMap,
} from '@vis.gl/react-google-maps';

function MapController({ locations, highlightedLocationId }) {
  const map = useMap();

  useEffect(() => {
    if (!map || !locations || locations.length === 0) return;

    const lats = locations.map((loc) => Number(loc.lat));
    const lngs = locations.map((loc) => Number(loc.lng));

    const bounds = {
      north: Math.max(...lats),
      south: Math.min(...lats),
      east: Math.max(...lngs),
      west: Math.min(...lngs),
    };

    map.fitBounds(bounds, 50);
  }, [locations, map]);

  useEffect(() => {
    if (!map || !highlightedLocationId || !locations) return;

    const loc = locations.find(
      (location) => location.id === highlightedLocationId
    );

    if (loc) {
      map.panTo({
        lat: Number(loc.lat),
        lng: Number(loc.lng),
      });

      map.setZoom(15);
    }
  }, [highlightedLocationId, locations, map]);

  return null;
}

function HeritageMapContent({
  locations,
  highlightedLocationId,
}) {
  const [selectedLocation, setSelectedLocation] = useState(null);

  if (!locations || locations.length === 0) {
    return (
      <div className="w-full h-full bg-stone-200 animate-pulse" />
    );
  }

  const polylinePath = locations.map((loc) => ({
    lat: Number(loc.lat),
    lng: Number(loc.lng),
  }));

  const defaultCenter = {
    lat: Number(locations[0].lat),
    lng: Number(locations[0].lng),
  };

  return (
    <Map
      defaultCenter={defaultCenter}
      defaultZoom={12}
      className="w-full h-full"
      gestureHandling="greedy"
      mapTypeControl={false}
      streetViewControl={false}
      fullscreenControl={false}
    >
      <Polyline
        path={polylinePath}
        options={{
          strokeColor: '#b45309',
          strokeOpacity: 0.6,
          strokeWeight: 3,
        }}
      />

      {locations.map((loc, index) => {
        const position = {
          lat: Number(loc.lat),
          lng: Number(loc.lng),
        };

        const isHighlighted =
          loc.id === highlightedLocationId;

        return (
          <React.Fragment key={loc.id}>
            <Marker
              position={position}
              label={{
                text: String(index + 1),
                color: '#ffffff',
                fontWeight: '700',
                fontSize: '13px',
              }}
              zIndex={isHighlighted ? 1000 : index}
              onClick={() => setSelectedLocation(loc)}
            />

            {selectedLocation?.id === loc.id && (
              <InfoWindow
                position={position}
                onCloseClick={() => setSelectedLocation(null)}
              >
                <div className="p-1 min-w-[200px] max-w-[280px]">
                  <div className="text-xs font-bold text-orange-600 mb-1 uppercase tracking-wider">
                    {loc.type}
                  </div>

                  <h3 className="font-bold text-stone-900 text-base mb-2 leading-tight">
                    {loc.name}
                  </h3>

                  <p className="text-sm text-stone-600">
                    {loc.reason ||
                      'A beautiful heritage site selected for your journey.'}
                  </p>
                </div>
              </InfoWindow>
            )}
          </React.Fragment>
        );
      })}

      <MapController
        locations={locations}
        highlightedLocationId={highlightedLocationId}
      />
    </Map>
  );
}

export default function HeritageMap({
  locations,
  highlightedLocationId,
}) {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;

  if (!apiKey) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-stone-100 p-6">
        <div className="text-center">
          <h3 className="font-bold text-stone-800 mb-2">
            Google Maps API Key Missing
          </h3>

          <p className="text-sm text-stone-600">
            Please add VITE_GOOGLE_MAPS_API_KEY to frontend/.env
          </p>
        </div>
      </div>
    );
  }

  return (
    <APIProvider apiKey={apiKey}>
      <HeritageMapContent
        locations={locations}
        highlightedLocationId={highlightedLocationId}
      />
    </APIProvider>
  );
}