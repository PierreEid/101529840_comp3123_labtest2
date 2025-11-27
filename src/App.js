import React, { useState, useEffect } from 'react';
import { Wind, Droplets, Eye, Gauge } from 'lucide-react';
import './App.css';

function App() {
  const [city, setCity] = useState('Toronto');
  const [searchInput, setSearchInput] = useState('');
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const API_KEY = 'e525862aa9d2efa0c8e238d2d04cb8b9';

  const fetchWeather = async (cityName) => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch(
          `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${API_KEY}&units=metric`
      );

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'City not found');
      }

      const data = await response.json();
      setWeatherData(data);
      setCity(cityName);
    } catch (err) {
      if (err.message.includes('Failed to fetch') || err.message.includes('NetworkError')) {
        setError('API key not set or invalid. Please add your OpenWeatherMap API key');
      } else {
        setError(err.message);
      }
      setWeatherData(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWeather(city);
  }, []);

  const handleSearch = () => {
    if (searchInput.trim()) {
      fetchWeather(searchInput.trim());
      setSearchInput('');
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  const getWeatherIcon = (iconCode) => {
    return `http://openweathermap.org/img/wn/${iconCode}@2x.png`;
  };

  const getBgClass = (main) => {
    if (main === 'Clear') return 'bg-clear';
    if (main === 'Clouds') return 'bg-clouds';
    if (main === 'Rain') return 'bg-rain';
    if (main === 'Snow') return 'bg-snow';
    return 'bg-default';
  };

  return (
      <div className={`app-container ${weatherData ? getBgClass(weatherData.weather[0].main) : 'bg-default'}`}>
        <div className="content-wrapper">

          <div className="search-container">
            <input
                type="text"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Search city..."
                className="search-input"
            />
            <button onClick={handleSearch} className="search-button">
              Search
            </button>
          </div>

          {loading && (
              <div className="loading-text">
                Loading...
              </div>
          )}

          {error && (
              <div className="error-box">
                {error}. Try another city.
              </div>
          )}

          {weatherData && !loading && (
              <div className="weather-card">

                <div className="header-section">
                  <h1 className="city-name">
                    {weatherData.name}, {weatherData.sys.country}
                  </h1>
                  <p className="date-text">
                    {new Date(weatherData.dt * 1000).toLocaleDateString('en-US', {
                      weekday: 'long', month: 'long', day: 'numeric'
                    })}
                  </p>
                </div>

                <div className="main-weather">
                  <img
                      src={getWeatherIcon(weatherData.weather[0].icon)}
                      alt={weatherData.weather[0].description}
                      className="weather-icon"
                  />
                  <div>
                    <div className="temperature">
                      {Math.round(weatherData.main.temp)}°C
                    </div>
                    <div className="description">
                      {weatherData.weather[0].description}
                    </div>
                  </div>
                </div>

                <div className="temp-details">
                  <div className="temp-item">
                    <div className="temp-label">Feels Like</div>
                    <div className="temp-value">
                      {Math.round(weatherData.main.feels_like)}°C
                    </div>
                  </div>
                  <div className="temp-item">
                    <div className="temp-label">Low</div>
                    <div className="temp-value">
                      {Math.round(weatherData.main.temp_min)}°C
                    </div>
                  </div>
                  <div className="temp-item">
                    <div className="temp-label">High</div>
                    <div className="temp-value">
                      {Math.round(weatherData.main.temp_max)}°C
                    </div>
                  </div>
                </div>

                <div className="details-grid">
                  <div className="detail-card">
                    <div className="detail-header">
                      <Droplets size={20} />
                      <span>Humidity</span>
                    </div>
                    <div className="detail-value">{weatherData.main.humidity}%</div>
                  </div>

                  <div className="detail-card">
                    <div className="detail-header">
                      <Wind size={20} />
                      <span>Wind</span>
                    </div>
                    <div className="detail-value">{weatherData.wind.speed} m/s</div>
                  </div>

                  <div className="detail-card">
                    <div className="detail-header">
                      <Gauge size={20} />
                      <span>Pressure</span>
                    </div>
                    <div className="detail-value">{weatherData.main.pressure} hPa</div>
                  </div>

                  <div className="detail-card">
                    <div className="detail-header">
                      <Eye size={20} />
                      <span>Visibility</span>
                    </div>
                    <div className="detail-value">
                      {(weatherData.visibility / 1000).toFixed(1)} km
                    </div>
                  </div>
                </div>

                <div className="sun-times">
                  <div className="sun-item">
                    <div className="sun-label">Sunrise</div>
                    <div className="sun-value">
                      {new Date(weatherData.sys.sunrise * 1000).toLocaleTimeString('en-US', {
                        hour: '2-digit', minute: '2-digit'
                      })}
                    </div>
                  </div>
                  <div className="sun-item">
                    <div className="sun-label">Sunset</div>
                    <div className="sun-value">
                      {new Date(weatherData.sys.sunset * 1000).toLocaleTimeString('en-US', {
                        hour: '2-digit', minute: '2-digit'
                      })}
                    </div>
                  </div>
                </div>
              </div>
          )}
        </div>
      </div>
  );
}

export default App;