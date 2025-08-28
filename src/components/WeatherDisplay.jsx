import React, { useEffect, useState } from "react";
import "./WeatherDisplay.css";

export const WeatherDisplay = ({ location }) => {
  const [forecast, setForecast] = useState([]);
  const [toggled, setToggled] = useState(false); /* false = °C, true = °F */

  useEffect(() => {
    const fetchWeather = async () => {
      if (!location) return;
      try {
        const response = await fetch(
          `https://api.weatherapi.com/v1/forecast.json?key=ae23fc0344234517a96161837252008&q=${location}&days=7&aqi=no&alerts=no`
        ); 
        const data = await response.json();
        setForecast(data.forecast.forecastday || []);
      } catch (error) {
        console.error("Error fetching weather:", error);
      }
    };

    fetchWeather();
  }, [location]);

   {/* sets up a container with 7 items that diaplay the date, icon and weather temp*/}
  return (
    <div className="container">
      {forecast.map((day, index) => (
        <div key={index} className="item">
          <div>{day.date}</div>
          <div>
            <img src={day.day.condition.icon} alt={day.day.condition.text} />
          </div>
          <div>
            {toggled ? `${day.day.avgtemp_f}°F` : `${day.day.avgtemp_c}°C`}
          </div>
        </div>
      ))}

      <div style={{ gridColumn: "span 7", textAlign: "center", marginTop: "1rem" }}>
        <button
          className={`toggle-btn ${toggled ? "toggled" : ""}`}
          onClick={() => setToggled(!toggled)}
        >
          <div className="thumb"></div>
        </button>
        <p>{toggled ? "Fahrenheit" : "Celsius"}</p>
      </div>
    </div>
  );
};

