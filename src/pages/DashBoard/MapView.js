import React, { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css"; 
import { authAxios } from "../../axiosInstance";
import { useParams } from "react-router-dom";

// Custom Icon (optional)
// const customIcon = new L.Icon({
//   iconUrl: "https://cdn-icons-png.flaticon.com/512/684/684908.png", 
//   iconSize: [32, 32], // Adjust icon size
//   iconAnchor: [16, 32], // Center the icon on the marker
// });

// Component to Fit Bounds
const FitBounds = ({ locations }) => {
  const map = useMap();

  React.useEffect(() => {
    if (locations.length > 0) {
      const bounds = L.latLngBounds(locations.map((loc) => [loc.lat, loc.lng]));
      map.fitBounds(bounds, {
        padding: [100, 100], // Add more padding for a less zoomed view
        maxZoom: 3, // Prevent the map from zooming in too much
      });
    }
  }, [locations, map]);

  return null;
};

const FullMapView = () => {
  const { id } = useParams();
  const [points, setPoints] = useState([]);

  useEffect(() => {
    authAxios
      .get(`/api/qrcode_contact_app/qr_scanned_ip_details?qr=${id}`)
      .then((res) => {
        console.log(res);
        setPoints(res?.data);
      });
  }, []);

  // Group points by location and count them
  const markerCounts = {};
if(points){  points.forEach(({ lat, lng }) => {
    const key = `${lat},${lng}`;
    if (!markerCounts[key]) {
      markerCounts[key] = 0;
    }
    markerCounts[key]++;
  });}

  // Prepare the markers and the count for each unique location
  const uniqueMarkers = Object.keys(markerCounts).map((key) => {
    const [lat, lng] = key.split(",").map(Number);
    return {
      lat,
      lng,
      count: markerCounts[key],
    };
  });

  return (
    <MapContainer
      style={{ height: "80vh", width: "100%" }}
      center={[0, 0]} // Temporary center, overridden by bounds
      zoom={1} // Default zoom level
    >
      {/* Base Map */}
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      />

      {/* Render Markers with Count */}
      {uniqueMarkers.map(({ lat, lng, count }, index) => (
        <Marker
          key={index}
          position={[lat, lng]} // Position for marker
          icon={
            new L.DivIcon({
              className: "custom-count-icon",
              html: `
                <div style="
                  position: relative;
                  width: 32px;
                  height: 32px;
                  display: flex;
                  align-items: center;
                  justify-content: center;
                ">
                  <div style="
                    width: 20px;
                    height: 20px;
                    background-color: #5b21b6;
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-size: 12px;
                    font-weight: bold;
                    color: white;
                    position: absolute;
                    top: -4px; /* Adjusted to move the count lower */
                    z-index: 1; /* Ensure the count is above the marker */
                  ">
                    ${count}
                  </div>
                  <div style="
                    width: 32px;
                    height: 32px;
                    background-image: url('https://cdn-icons-png.flaticon.com/512/684/684908.png');
                    background-size: cover;
                    border-radius: 50%;
                    position: relative;
                    z-index: 0; /* Ensure the marker stays below the count */
                  "></div>
                </div>`,
              iconSize: [32, 32],
              iconAnchor: [16, 32],
            })
          }
        >
          <Popup>
            <strong>{count} markers at this location</strong>
          </Popup>
        </Marker>
      ))}

      {/* Adjust Map to Fit All Markers */}
      <FitBounds locations={uniqueMarkers} />
    </MapContainer>
  );
};

export default FullMapView;
