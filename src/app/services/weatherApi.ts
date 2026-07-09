export async function getWeather(city : string){
    

     const apiKey= process.env.NEXT_PUBLIC_OPENWEATHER_API_KEY;
    
     const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
     );
     
   if (!response.ok) {
        throw new Error("Weather data could not be fetched.");
    }

    const data = await response.json();


    return {
      city: data.name,
      temperature: data.main.temp,
      description: data.weather[0].description,
      humidity: data.main.humidity,
      windSpeed: data.wind.speed,
      icon: data.weather[0].icon,
    }

}