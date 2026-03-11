async function getWeather(){

const city = document.getElementById("city").value;

const apiKey = "API KEY = 123abc456xyz";

const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;

try{

const response = await fetch(url);
const data = await response.json();

document.getElementById("weather").innerHTML =
`
<h2>${data.name}</h2>
<p>Temperature: ${data.main.temp}°C</p>
<p>Weather: ${data.weather[0].description}</p>
`;

}

catch(error){
document.getElementById("weather").innerHTML = "City not found";
}

}