import { useState } from "react";
import "./App.css";
import { SearchBar } from "./components/SearchBar";
import { SearchResultsList } from "./components/SearchResultsList";
import { Faves } from "./components/Faves";
import { FavesProvider } from "./components/FavesContext";
import { WeatherDisplay } from "./components/WeatherDisplay";

function App() {
  const [results, setResults] = useState([]);
  const [selectedLocation, setSelectedLocation] = useState("London"); // default

  return (
    <FavesProvider>
      <div className="App">
        <div className="background">
          <span></span>
          <span></span>
          <span></span>
          <span></span>
          <span></span>
          <span></span>
          <span></span>
          <span></span>
          <span></span>
          <span></span>
          <span></span>
          <span></span>
          <span></span>
          <span></span>
          <span></span>
          <span></span>
          <span></span>
          <span></span>
          <span></span>
          <span></span>
          <span></span>
          <span></span>
          <span></span>
          <span></span>
        </div>

        <h1>Weather App</h1>
        <Faves setSelectedLocation={setSelectedLocation} />
        <div className="search-bar-container">
          <SearchBar setResults={setResults} />
          {results && results.length > 0 && (
            <SearchResultsList 
              results={results} 
              setSelectedLocation={setSelectedLocation} 
            />
          )}
        </div>
        <div>
          <h2>{selectedLocation}</h2>
          <WeatherDisplay location={selectedLocation} />
        </div>
      </div>
    </FavesProvider>
  );
}

export default App;