const apiKey= "fdb43e9e29a188edab1c8f452e59861b"
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

const searchBox = document.querySelector(".searchBar input");
const searchbtn = document.querySelector(".searchBar button");
const weatherIcon = document.querySelector(".weather-icon")

async function checkWeather(city){
    let response = await fetch(apiUrl + city +`&appid=${apiKey}`);
    let err = document.querySelector(".error");
     let weather = document.querySelector(".weather");

    if(response.status == 404){
    err.style.display = "block";
    weather.style.display = "none"
    }else{
        err.style.display = "none";
         var data = await response.json();

    document.querySelector(".city").innerHTML = data.name;
    document.querySelector(".temp").innerHTML = Math.round(data.main.temp)+ "°c";
    document.querySelector(".humidity").innerHTML = data.main.humidity + "%";
    document.querySelector(".wind").innerHTML = data.wind.speed + "km/h";

    if(data.weather[0].main == "Clouds"){
        weatherIcon.src = "clouds.png";
    }
    else if(data.weather[0].main == "Rain"){
        weatherIcon.src = "rain.png";
    }
    else if(data.weather[0].main == "Drizzle"){
        weatherIcon.src = "drizzle.png";
    }
    else if(data.weather[0].main == "Clear"){
        weatherIcon.src = "clear.png";
    }
    else if(data.weather[0].main == "Mist"){
        weatherIcon.src = "mist.png";
    }
    weather.style.display = "block";
    }
      
}
searchbtn.addEventListener("click",()=>{
    checkWeather(searchBox.value);
})
