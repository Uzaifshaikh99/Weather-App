import SearchBox from "./SearchBox"
import InfoBox from "./InfoBox"
import { useState } from "react"

export default function WeatherApp() {
    const [weatherinfo, setWeatherInfo] = useState({
        city: "Bengaluru",
        feelsLike: 24.65,
        humidity: 78,
        tempMax: 24.14,
        tempMin: 24.14,
        temp: 24.14,
        weather: "overcast clouds"

    });
    let updateInfo = (newinfo) =>{
        setWeatherInfo(newinfo)
    }

    return (
        <div style={{textAlign:"center"}}>
            <h2>Weather App By uzaif </h2>
            <SearchBox updateInfo={updateInfo}/>
            <InfoBox info={weatherinfo} />

        </div>
    )
}