import { MapContainer, TileLayer, GeoJSON, Popup } from "react-leaflet";

function MapView({ data, selectedItem }) {
  if (!data.length) return null;

  return (
    <div className="map-container">
      <MapContainer center={[20, 0]} zoom={2} style={{ height: "500px" }}>
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {data.map((item) => (
          <GeoJSON
            key={item.id}
            data={item.geometry}
            style={{
              color: selectedItem?.id === item.id ? "#22d3ee" : "#64748b",
              weight: selectedItem?.id === item.id ? 3 : 1,
              fillOpacity: selectedItem?.id === item.id ? 0.4 : 0.15,
            }}
          >
            <Popup>
              <strong>{item.id}</strong><br />
              Cloud: {Math.round((item.properties.cloud_cover || 0) * 100)}%
            </Popup>
          </GeoJSON>
        ))}
      </MapContainer>
    </div>
  );
}

export default MapView;
