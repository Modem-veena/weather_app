 
function getData(){
  let input=document.getElementById("input")
  showWeather(input.value)    
}
async function showWeather(city){
    const URL = `https://open-weather13.p.rapidapi.com/city?city=${city}&lang=EN`;
const options = {
	method: 'GET',
	headers: {
		'x-rapidapi-key': 'a9cf8fb57fmsh74559148846ca54p199e8fjsnf18a946a0dcd',
		'x-rapidapi-host': 'open-weather13.p.rapidapi.com'
	}
};

try {
	const response = await fetch(URL, options);
    if(!response.ok){
        throw new Error("something happend")
    }
	const result = await response.json();
	getWeather(result)
} catch (error) {
	console.log(error);
}
}
function getWeather(data){
//  console.log(data.main.temp);

// let div=document.getElementById("main")
// div.innerHTML=data.main.temp

   let temp = data.main.temp;
    let weather = data.weather[0].main;

    let icon = "";

    // choose icon based on weather
    if (weather === "Clear") icon = "https://cdn-icons-png.flaticon.com/512/869/869869.png";
    else if (weather === "Clouds") icon = "https://cdn-icons-png.flaticon.com/512/414/414825.png";
    else if (weather === "Rain") icon = "https://cdn-icons-png.flaticon.com/512/3313/3313998.png";
    else if (weather === "Snow") icon = "https://cdn-icons-png.flaticon.com/512/642/642102.png";
    else icon = "https://cdn-icons-png.flaticon.com/512/1163/1163624.png"; // default

    let div = document.getElementById("main");

    div.innerHTML = `
        <img src="${icon}" class="weather-icon">
        <div>Temperature: ${temp} °C</div>`
        // <div>Weather: ${weather}</div>
    ;
}