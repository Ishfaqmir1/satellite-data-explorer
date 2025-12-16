function Header({ onSearch }) {
  return (
    <header className="header">
      <div className="header-content">
        <h1>🌍 Satellite Data Explorer</h1>
     <p>
  Satellite scene metadata and cloud-coverage insights powered by Planet API
</p>

        <button onClick={onSearch}>Fetch Satellite Data</button>
      </div>
    </header>
  );
}

export default Header;
