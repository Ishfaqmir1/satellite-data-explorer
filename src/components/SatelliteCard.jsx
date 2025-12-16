function SatelliteCard({ item, onClick, active }) {
  const { id, properties } = item;
  const date = new Date(properties.acquired).toLocaleString();
  const cloud = Math.round((properties.cloud_cover || 0) * 100);

  return (
    <div
      className={`card ${active ? "active" : ""}`}
      onClick={onClick}
    >
      <span className="badge">{cloud}% Cloud</span>

      <h3 className="card-id">{id}</h3>
      <p className="date">📅 {date}</p>

      <div className="bar">
        <div className="fill" style={{ width: `${cloud}%` }} />
      </div>
    </div>
  );
}

export default SatelliteCard;
