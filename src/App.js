import { useState, useEffect } from "react";
import "./App.css";
import axios from "axios";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState("");
  const [temp, setTemp] = useState("");
  const [desc, setDesc] = useState("");
  const [icon, setIcon] = useState("");
  const [time, setTime] = useState("");
  const [date, setDate] = useState("");
  const [sunrise, setSunrise] = useState("");
  const [sunset, setSunset] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();

      setTime(
        now.toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        })
      );

      setDate(
        now.toLocaleDateString(undefined, {
          weekday: "long",
          day: "numeric",
          month: "long",
        })
      );
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const getWeather = async () => {
    if (!city.trim()) {
      alert("Please enter a city name");
      return;
    }

    const apiKey = "2c1cb7c278594d7fa1172048261904";

    try {
      const res = await axios.get(
        `https://api.weatherapi.com/v1/forecast.json?key=${apiKey}&q=${city}&days=1`
      );

      const data = res.data;

      setWeather(data.location.name);
      setTemp(data.current.temp_c);
      setDesc(data.current.condition.text);
      setIcon(data.current.condition.icon);

      setSunrise(data.forecast.forecastday[0].astro.sunrise);
      setSunset(data.forecast.forecastday[0].astro.sunset);

    } catch (err) {
      console.log(err);
      alert("City not found ❌");
    }
  };

  return (
    <div className="container">
      <div className="card">
        <h2>🌤 Weather App</h2>

        <input
          type="text"
          placeholder="Enter city"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && getWeather()}
        />

        <button onClick={getWeather}>Check Weather</button>

        {weather && (
          <div className="result">
            <h2>{weather}</h2>
            <h1>{temp}°C</h1>
            <p>{desc}</p>
            {icon && <img src={`https:${icon}`} alt="weather" />}

            <div className="extra">
              <div>
                🌅 Sunrise
                <p>{sunrise}</p>
              </div>
              <div>
                🌇 Sunset
                <p>{sunset}</p>
              </div>
            </div>
          </div>
        )}

        <div className="time-box">
          <h3>{time}</h3>
          <p>{date}</p>
        </div>
      </div>
    </div>
  );
}

export default App;