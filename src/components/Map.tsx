import React, { useState, useEffect } from 'react';

type MapProps = {
  latitude: number;
  longitude: number;
  zoom?: number;
  className?: string;
};

const MapComponent: React.FC<MapProps> = ({ latitude, longitude, zoom = 13, className }) => {
  const [map, setMap] = useState<google.maps.Map | null>(null);

  useEffect(() => {
    if (!map) {
      const mapOptions = {
        center: { lat: latitude, lng: longitude },
        zoom: zoom,
      };
      const mapElement = document.getElementById('map') as HTMLElement;
      setMap(new google.maps.Map(mapElement, mapOptions));
    }
  }, [latitude, longitude, zoom, map]);

  return <div id="map" className={className} style={{ height: '100%', width: '100%' }} aria-label="map" />;
};

export default MapComponent;
