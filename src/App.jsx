import { useState } from "react";
import Header from "./components/Header";
import Results from "./components/Results";
import MapView from "./components/MapView";
import Footer from "./components/Footer";

function App() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null); 

  const fetchData = async () => {
    setLoading(true);
    try {
      const response = await fetch(
        "https://api.planet.com/data/v1/quick-search",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `api-key ${import.meta.env.VITE_PLANET_API_KEY}`,
          },
          body: JSON.stringify({
            item_types: ["PSScene"],
            filter: { type: "AndFilter", config: [] },
          }),
        }
      );
      const result = await response.json();
      setData(result.features || []);
    } catch (e) {
      console.error(e);
    }
    setLoading(false);
  };

  return (
    <>
      <Header onSearch={fetchData} />
      <MapView data={data} selectedItem={selectedItem} />
      <Results
        data={data}
        loading={loading}
        onSelect={setSelectedItem}   
        selectedItem={selectedItem}
      />
      <Footer />
    </>
  );
}

export default App;
