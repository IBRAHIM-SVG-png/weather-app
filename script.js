async function getWeather(){

const city = document.getElementById("city").value;

const apiKey = "aaac48f2f82b1c074a43bd8b4cd25088";

const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;

try{

const response = await fetch(url);
const data = await response.json();

document.getElementById("cityName").innerText = data.name;

document.getElementById("temperature").innerText =
"Temperature: " + data.main.temp + "°C";

document.getElementById("description").innerText =
"Weather: " + data.weather[0].description;

}

catch(error){
alert("City not found");
}

}