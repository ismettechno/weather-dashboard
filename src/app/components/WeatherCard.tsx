import { Weather } from "../types/Weather";

type WeatherCardsProps = {
   weather : Weather;
   onRemove: (city : string) => void;
};

export default function WeatherCards(
  { weather, onRemove } : WeatherCardsProps
)
{
     return (
       <div className="weather-card">
          <h3>{weather.city}</h3>
            
            <p>Temperature: {Math.round(weather.temperature)}°C</p>
            <p>Description: {weather.description}</p>
            <p>Humidity: {weather.humidity}%</p>
            <p>Wind: {weather.windSpeed} m/s</p>
          <button onClick={() => onRemove(weather.city) }>Remove</button>
       </div>
     );

}