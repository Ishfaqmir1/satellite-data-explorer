import SatelliteCard from "./SatelliteCard";

function Results({ data, loading, onSelect, selectedItem }) {
  if (loading) return <p className="loading">Loading satellite data...</p>;
  if (!data.length) return <p className="loading">Click “Fetch Satellite Data”</p>;

  return (
    <div className="container">
      <div className="grid">
        {data.slice(0, 24).map((item) => (
          <SatelliteCard
            key={item.id}
            item={item}
            onClick={() => onSelect(item)}
            active={selectedItem?.id === item.id} 
          />
        ))}
      </div>
    </div>
  );
}

export default Results;
