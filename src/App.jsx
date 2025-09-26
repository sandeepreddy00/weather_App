import './App.css'
import SearchBar from './components/SearchBar';
import Weather from './components/Weather';
import Forecast from './components/Forecast';
import Loading from './components/Loading';
import Error from './components/Error';
import { useEffect, useState } from 'react';
const API_KEY = '65a0e036e5469d643eab5b23ce9d8b93';
function App() {
  const [city, setCity] = useState(localStorage.getItem("city") || "");
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const fetchWeather = async (city) => {

    try {
      setLoading(true);
      setError("");
      setWeather(null);
      console.log("fetching weather for:", city);
      const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`);
      if (!response.ok) throw new Error("City not found");
      const result = await response.json();
      console.log(result);
      setWeather(result);
      localStorage.setItem("city", city);

      const forecastRes = await fetch(`https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${API_KEY}&units=metric`);
      const forecastResult = await forecastRes.json();
      setForecast(forecastResult);
      console.log("forecast result", forecastResult);

    } catch (error) {
      console.log(error);
      setError(error.message);
    } finally {
      setLoading(false);
    }
  }
  useEffect(() => {
    if (city) {
      fetchWeather(city);
    }
  }, []);
  return (
    <>
      <SearchBar onSearch={(value) => {
        fetchWeather(value);
      }} />
      {loading && <Loading />}
      {error && <Error err={error} />}
      {weather && <Weather data={weather} />}
      {forecast && <Forecast data={forecast} />}
    </>
  );
}

export default App
