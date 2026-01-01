const apiKey = "90000dba75fbfc0b8019616336150487";
function getWeather() {
  const city = document.getElementById("cityInput").value;

  if (city === "") {
    alert("Please enter a city name");
    return;
  }

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  fetch(url)
    .then(response => response.json())
    .then(data => {
      if (data.cod != 200) {
        
        const errorMessage = data.message ? data.message : "Error fetching data";
        const formattedMessage = errorMessage.charAt(0).toUpperCase() + errorMessage.slice(1);

        document.getElementById("weatherResult").innerHTML = `<p style="color:red;">${formattedMessage} ❌</p>`;
        return;
      }

      document.getElementById("weatherResult").innerHTML = `
        <h3>${data.name}</h3>
        <p>🌡 Temperature: ${data.main.temp}°C</p>
        <p>🌥 Condition: ${data.weather[0].description}</p>
        <p>💨 Wind: ${data.wind.speed} m/s</p>
      `;
    })
    .catch(error => {
      console.error(error);
      document.getElementById("weatherResult").innerHTML =
        `<p style="color:red;">Network or connection error</p>`;
    });
}
