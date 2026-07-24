function getWeather() {
    var cityInput = document.getElementById("cityInput").value;
    var apiKey = 'YOUR_API_KEY'; // Replace with your API key
    var apiUrl = 'https://api.openweathermap.org/data/2.5/weather?q=' + cityInput + '&appid=' + apiKey + '&units=metric';

    fetch(apiUrl)
        .then(response => response.json())
        .then(data => {
            if (data.cod === 200) {
                var weatherInfo = document.getElementById("weatherInfo");
                weatherInfo.innerHTML = `
                    <h2>${data.name}, ${data.sys.country}</h2>
                    <p>Temperature: ${data.main.temp} &deg;C</p>
                    <p>Description: ${data.weather[0].description}</p>
                `;
            } else {
                alert('City not found');
            }
        })
        .catch(error => console.error('Error fetching weather data:', error));
}
