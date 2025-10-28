import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
const getIconByMagnitude = (mag) => {
  let color = 'green';
  if (mag >= 6) color = 'red';
  else if (mag >= 5) color = 'orange';

  return L.icon({
    iconUrl: `https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-${color}.png`,
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.3.4/images/marker-shadow.png',
    shadowSize: [41, 41],
  });
};

function EarthquakeMap() {
  const [earthquakes, setEarthquakes] = useState([]);

  useEffect(() => {
    fetch(
      'https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/significant_week.geojson'
    )
      .then((res) => res.json())
      .then((data) => {
        setEarthquakes(data.features);
      });
  }, []);

  return (
    <MapContainer center={[20, 0]} zoom={2} style={{ height: '100vh', width: '100%' }}>
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution="© OpenStreetMap contributors"
      />
      {earthquakes.map((eq) => (
       <Marker
             key={eq.id}
             position={[
               eq.geometry.coordinates[1],
               eq.geometry.coordinates[0]
             ]}
             icon={getIconByMagnitude(eq.properties.mag)}
        >

          <Popup>
            <strong>{eq.properties.place}</strong><br />
            Magnitude: {eq.properties.mag}
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}

export default EarthquakeMap;
