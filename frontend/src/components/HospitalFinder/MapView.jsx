import React from "react";
import { MapContainer, TileLayer, Marker, Popup, Circle, useMap } from "react-leaflet";
import L from "leaflet";

// Custom marker icons
const hospitalIcon = new L.DivIcon({
  html: '<div style="font-size:24px">🏥</div>',
  className: "custom-div-icon",
  iconSize: [30, 30],
  iconAnchor: [15, 15],
});

const userIcon = new L.DivIcon({
  html: '<div style="font-size:28px">📍</div>',
  className: "custom-div-icon",
  iconSize: [30, 30],
  iconAnchor: [15, 15],
});

function ChangeView({ center, zoom }) {
  const map = useMap();
  map.setView(center, zoom);
  return null;
}

export default function MapView({ center, hospitals = [], radius = 5000 }) {
  const zoom = radius > 10000 ? 11 : radius > 5000 ? 12 : 13;

  return (
    <MapContainer
      center={center}
      zoom={zoom}
      style={{ height: "100%", width: "100%", borderRadius: "1rem" }}
      scrollWheelZoom={true}
    >
      <ChangeView center={center} zoom={zoom} />

      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {/* User Location */}
      <Marker position={center} icon={userIcon}>
        <Popup>
          <strong>📍 Your Location</strong>
        </Popup>
      </Marker>

      {/* Search Radius Circle */}
      <Circle
        center={center}
        radius={radius}
        pathOptions={{
          color: "#6366f1",
          fillColor: "#6366f1",
          fillOpacity: 0.05,
          weight: 2,
          dashArray: "5, 10",
        }}
      />

      {/* Hospital Markers */}
      {hospitals.map((hospital) => (
        <Marker
          key={hospital.id}
          position={[hospital.latitude, hospital.longitude]}
          icon={hospitalIcon}
        >
          <Popup>
            <div style={{ minWidth: "200px" }}>
              <strong style={{ fontSize: "14px" }}>{hospital.name}</strong>
              {hospital.distance && (
                <p style={{ margin: "4px 0", fontSize: "12px", color: "#6366f1" }}>
                  📏 {hospital.distance} km away
                </p>
              )}
              {hospital.address && (
                <p style={{ margin: "4px 0", fontSize: "12px", color: "#666" }}>
                  📍 {hospital.address}
                </p>
              )}
              {hospital.phone && (
                <p style={{ margin: "4px 0", fontSize: "12px" }}>
                  📞 <a href={`tel:${hospital.phone}`}>{hospital.phone}</a>
                </p>
              )}
              {hospital.emergency && (
                <p style={{ margin: "4px 0", fontSize: "12px", color: "red", fontWeight: "bold" }}>
                  🚨 Emergency Services Available
                </p>
              )}
              <a
                href={`https://www.google.com/maps/dir/?api=1&destination=${hospital.latitude},${hospital.longitude}`}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "inline-block",
                  marginTop: "8px",
                  padding: "4px 12px",
                  background: "#6366f1",
                  color: "white",
                  borderRadius: "8px",
                  fontSize: "12px",
                  textDecoration: "none",
                }}
              >
                🧭 Get Directions
              </a>
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}