const API_KEY = 'c9835f702a194ce7844191726252201';

async function getWeather() {
    const cityInput = document.getElementById('cityInput');
    const city = cityInput.value.trim();
    
    if (!city) {
        showError('Lütfen bir şehir adı girin.');
        return;
    }

    try {
        const response = await fetch(`https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${city}&lang=tr`);
        const data = await response.json();

        if (data.error) {
            showError('Şehir bulunamadı. Lütfen geçerli bir şehir adı girin.');
            return;
        }

        updateWeatherUI(data);
        document.getElementById('error').style.display = 'none';
    } catch (error) {
        showError('Hava durumu bilgisi alınamadı. Lütfen tekrar deneyin.');
    }
}

function updateWeatherUI(data) {
    document.getElementById('location').textContent = `${data.location.name}, ${data.location.country}`;
    document.getElementById('temperature').textContent = `${data.current.temp_c}°C`;
    document.getElementById('description').textContent = data.current.condition.text;
    document.getElementById('feelsLike').textContent = `Hissedilen: ${data.current.feelslike_c}°C`;
    document.getElementById('humidity').textContent = `Nem: ${data.current.humidity}%`;
    document.getElementById('wind').textContent = `Rüzgar: ${data.current.wind_kph} km/s`;
    document.getElementById('lastUpdate').textContent = `Son Güncelleme: ${data.current.last_updated}`;

    // Hava durumuna göre arka planı değiştir
    const weatherText = data.current.condition.text.toLowerCase();
    const body = document.body;
    
    // Önce tüm hava durumu classlarını temizle
    body.classList.remove('sunny', 'cloudy', 'rainy', 'snowy', 'storm');
    
    // Hava durumuna göre uygun class'ı ekle
    if (weatherText.includes('güneş') || weatherText.includes('açık')) {
        body.classList.add('sunny');
    } else if (weatherText.includes('bulut') || weatherText.includes('parçalı')) {
        body.classList.add('cloudy');
    } else if (weatherText.includes('yağmur') || weatherText.includes('sağanak')) {
        body.classList.add('rainy');
    } else if (weatherText.includes('kar')) {
        body.classList.add('snowy');
    } else if (weatherText.includes('fırtına') || weatherText.includes('gök gürültülü')) {
        body.classList.add('storm');
    }
}

function showError(message) {
    const errorDiv = document.getElementById('error');
    errorDiv.textContent = message;
    errorDiv.style.display = 'block';
    
    // Hava durumu bilgilerini temizle
    document.getElementById('location').textContent = '';
    document.getElementById('temperature').textContent = '';
    document.getElementById('description').textContent = '';
    document.getElementById('feelsLike').textContent = '';
    document.getElementById('humidity').textContent = '';
    document.getElementById('wind').textContent = '';
    document.getElementById('lastUpdate').textContent = '';
}

// Enter tuşu ile arama yapma
document.getElementById('cityInput').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        getWeather();
    }
});