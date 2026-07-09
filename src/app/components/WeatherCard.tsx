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
            <img className="weather-icon"
                src={`https://openweathermap.org/img/wn/${weather.icon}@2x.png`}
                alt={weather.description}
            />
          <button className="remove-button" onClick={() => onRemove(weather.city) }>Remove</button>
       </div>
     );

}