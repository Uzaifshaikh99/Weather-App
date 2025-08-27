import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import SendIcon from '@mui/icons-material/Send';
import "./SearchBox.css"
import { useState } from 'react';
import "./SearchBox.css"
import { p } from 'framer-motion/client';
import { color } from 'framer-motion';


export default function SearchBox({updateInfo}) {
      let [city, setCity] = useState("");
      let [error, setError] = useState(false)

     const API_URL ="https://api.openweathermap.org/data/2.5/weather";
     const API_KEY ="3e208da70d19494b5e185161ff34b48e";  


    let getWeatherInfo = async() =>{
        
        try{

        
       let response =  await fetch(`${API_URL}?q=${city}&appid=${API_KEY}&units=metric`);
       let jsonResponse =  await response.json();
        console.log(jsonResponse)
        let result = {
            city : city,
            temp : jsonResponse.main.temp,
            tempMin : jsonResponse.main.temp_min,
            tempMax : jsonResponse.main.temp_max,
            humidity : jsonResponse.main.humidity,
            feelsLike : jsonResponse.main.feels_like,
            weather : jsonResponse.weather[0].description,
        }
        console.log(result)
        return result;

    } catch(err){
        throw err



    }  
    
    }
  
    let handlechange = (e) => {
        setCity(e.target.value);

    };

    let handlsubmit = async (e) =>{
        try{
         e.preventDefault();
        console.log(city)
        setCity("")
        let newinfo = await getWeatherInfo(city);
        updateInfo(newinfo)

        }catch (err){
            setError(true)
        }
        
    
    }


    return (
        <div className='SearchBox'>
            <form  onSubmit={handlsubmit}>

                <TextField id="outlined-basic"
                    label="City Name"
                    variant="outlined"
                    required
                    value={city}
                    onChange={handlechange}
                />

                <br /> <br />

                <Button variant="contained" type='submit'>
                    Search
                </Button>
                {error && <p style={{color:"red"}}>NO such place exists!! </p>}

            </form>


        </div>




    )
}