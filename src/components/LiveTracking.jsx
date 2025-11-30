import React, { useRef, useEffect, useState } from "react";
import mapboxgl from "mapbox-gl";
import 'mapbox-gl/dist/mapbox-gl.css';

// Set your Mapbox access token from .env
mapboxgl.accessToken = import.meta.env.VITE_MAPBOX_API_KEY;

const defaultCenter = { lat: 28.6139, lng: 77.2090 }; // Default to New Delhi

const LiveTracking = () => {
  const mapContainer = useRef(null);
  const map = useRef(null);
  const marker = useRef(null);
  const [currentPosition, setCurrentPosition] = useState(defaultCenter);

  // Initialize map
  useEffect(() => {
    if (map.current) return;
    map.current = new mapboxgl.Map({
      container: mapContainer.current,
      style: "mapbox://styles/mapbox/streets-v11",
      center: [defaultCenter.lng, defaultCenter.lat],
      zoom: 14,
    });

    marker.current = new mapboxgl.Marker()
      .setLngLat([defaultCenter.lng, defaultCenter.lat])
      .addTo(map.current);

    return () => map.current && map.current.remove();
  }, []);

  // Track user location
  useEffect(() => {
    let watchId;
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((position) => {
        const { latitude, longitude } = position.coords;
        setCurrentPosition({ lat: latitude, lng: longitude });
      });

      watchId = navigator.geolocation.watchPosition((position) => {
        const { latitude, longitude } = position.coords;
        setCurrentPosition({ lat: latitude, lng: longitude });
      });
    }
    return () => {
      if (watchId) navigator.geolocation.clearWatch(watchId);
    };
  }, []);

  // Update marker and center on position change
  useEffect(() => {
    if (marker.current && map.current) {
      marker.current.setLngLat([currentPosition.lng, currentPosition.lat]);
      map.current.setCenter([currentPosition.lng, currentPosition.lat]);
    }
  }, [currentPosition]);

  return (
    <div
      ref={mapContainer}
      style={{ width: "100vw", height: "100vh", position: "absolute", top: 0, left: 0 }}
    />
  );
};

export default LiveTracking;