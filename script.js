// GANTI DENGAN API KEY ASLI ANDA DARI OpenWeatherMap
const apiKey = "109ec29c2014e8071a05eca65af83453"; 
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

const cityInput = document.getElementById('city-input');
const searchButton = document.getElementById('search-button');
const weatherResult = document.getElementById('weather-result');
const errorMessage = document.getElementById('error-message');

searchButton.addEventListener('click', () => {
    const city = cityInput.value.trim();
    if (city) {
        getWeatherData(city);
    } else {
        displayError("Mohon masukkan nama kota.");
    }
});

async function getWeatherData(city) {
    try {
        // Gabungkan URL dengan nama kota dan API Key
        const response = await fetch(apiUrl + city + `&appid=${apiKey}`);
        
        // Cek jika response tidak OK (misalnya kota tidak ditemukan)
        if (!response.ok) {
            if (response.status === 404) {
                throw new Error("Kota tidak ditemukan. Coba nama kota lain.");
            }
            throw new Error(`Gagal mengambil data cuaca: ${response.statusText}`);
        }
        
        // Parsing data JSON
        const data = await response.json();
        
        // Tampilkan hasil
        displayWeather(data);

    } catch (error) {
        // Tangani dan tampilkan error
        displayError(error.message);
    }
}

function displayWeather(data) {
    // Sembunyikan pesan error
    errorMessage.classList.add('hidden');
    
    // Update elemen HTML
    document.getElementById('city-name').textContent = data.name;
    document.getElementById('temperature').textContent = `${Math.round(data.main.temp)}°C`;
    document.getElementById('description').textContent = data.weather[0].description.toUpperCase();
    document.getElementById('humidity').textContent = `Kelembaban: ${data.main.humidity}%`;
    
    // Set ikon cuaca
    const iconCode = data.weather[0].icon;
    document.getElementById('weather-icon').src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
    
    // Tampilkan hasil
    weatherResult.classList.remove('hidden');
}

function displayError(message) {
    weatherResult.classList.add('hidden');
    errorMessage.textContent = message;
    errorMessage.classList.remove('hidden');
}