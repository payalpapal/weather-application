
async function getWeather() {
    const city = document.getElementById("cityInput").value.trim();
    const resultDiv = document.getElementById("weatherResult");
    const apiKey = "65f36458a17d487daf7165637252507"; 
  
    
    resultDiv.innerHTML = "";
  
    if (!city) {
      resultDiv.innerHTML = "<p style='color:red;'>Please enter a city name.</p>";
      return;
    }
  
    resultDiv.innerHTML = "<p>Loading...</p>";
  
    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
          city
        )}&appid=${apiKey}&units=metric`
      );
  
      if (!response.ok) {
        if (response.status === 404) {
          throw new Error("City not found. Please enter a valid city.");
        } else {
          throw new Error("Failed to fetch weather data. Try again later.");
        }
      }
  
      const data = await response.json();
  
      const weatherInfo = `
        <h2>${data.name}, ${data.sys.country}</h2>
        <p><strong>Temperature:</strong> ${data.main.temp}°C</p>
        <p><strong>Feels Like:</strong> ${data.main.feels_like}°C</p>
        <p><strong>Condition:</strong> ${data.weather[0].description}</p>
        <p><strong>Humidity:</strong> ${data.main.humidity}%</p>
        <p><strong>Wind Speed:</strong> ${data.wind.speed} m/s</p>
      `;
  
      resultDiv.innerHTML = weatherInfo;
    } catch (error) {
      resultDiv.innerHTML = `<p style="color:red;">${error.message}</p>`;
    }
  }
  