import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import { useEffect } from "react";
import "leaflet/dist/leaflet.css";
import "../utils/leaflet-icon";

function RecenterMap({ lat, lon }) {
  const map = useMap();
  useEffect(() => {
    if (lat && lon) {
      map.setView([lat, lon], 10);
    }
  }, [lat, lon, map]);
  return null;
}

function MapData({ weatherData }) {
  const defaultPosition = [23.8103, 90.4125];
  const lat = weatherData?.coord?.lat;
  const lon = weatherData?.coord?.lon;

  const hasCoords = lat && lon;
  const position = hasCoords ? [lat, lon] : defaultPosition;

  return (
    <div className="col-12 col-xl-7">
      <div className="card card-body h-100">
        <h5 className="mb-2">Map View</h5>
        <MapContainer
          center={position}
          zoom={10}
          scrollWheelZoom={false}
          style={{ height: "250px", width: "100%" }}
        >
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a> contributors'
          />
          <Marker position={position}>
            <Popup>
              {weatherData?.name || "Location"}
            </Popup>
          </Marker>

          {hasCoords && <RecenterMap lat={lat} lon={lon} />}
        </MapContainer>
      </div>
    </div>
  );
}

export default MapData;
