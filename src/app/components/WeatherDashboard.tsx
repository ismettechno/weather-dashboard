"use client";

import { useEffect, useState } from "react";
import SearchBar from "./SearchBar";
import WeatherCards from "./WeatherCard";
import { getWheather } from "../services/weatherApi";
import { Weather } from "../types/Weather";

export default function WeatherDashboard(){

    const [city, setCity] = useState("");
    const [weathers, setWeathers] = useState<Weather[]>([]);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    useEffect( () =>
        {
          const savedWeathers = localStorage.getItem("weathers");
     
          if (savedWeathers)
          {
              setWeathers(JSON.parse(savedWeathers));
          }
        }, []
    );

    useEffect( () =>
        {
            localStorage.setItem("weathers", JSON.stringify(weathers))
        }, [weathers]
    );


    async function handleSearch(){
        setError("");

        const trimmedCity = city.trim();

        if (!trimmedCity) 
            return;

        const alreadyExists = weathers.some(
              weather =>
                 weather.city.toLowerCase() === trimmedCity.toLowerCase()
        );

        if (alreadyExists) {
            setError("City already in list.");
            return;
        }

        try{
          setLoading(true);  
          const _weather=await getWheather(trimmedCity);
          setWeathers([...weathers, _weather]);
          setCity("")
          console.log(_weather);
        }
        catch{
            setError("city not found");
        }
        finally
        {
            setLoading(false);
        }
        
    }

    function handleRemoveCity(cityToRemove: string)
    {
        //alert(cityToRemove);
       setWeathers(weathers.filter(weather => weather.city !== cityToRemove));

       setError("");
    }





   
    return (
        <div className="dashboard">
           <h1 className="dashboard-title"> Weather Dashboard</h1>
           <SearchBar
              city={city}
              onCityChange={setCity}
              onSearch={handleSearch}
              loading={loading}
           />

           {error && <p className="error-message">{error}</p> }

          {
            weathers.length === 0 ? (
               <p>No cities added yet. Search for a city to get started</p>
            ) :
            (
               <ul>
                   {
                      weathers.map( weather => 
                          //<li key={city}>{city} <button onClick={() => handleRemoveCity(city)}>Remove</button> </li>

                         <WeatherCards
                             key={weather.city} 
                             weather={weather}  
                             onRemove={handleRemoveCity}                       
                         />


                       )
                   }
               </ul>
            )
          }



        </div>
    );



}