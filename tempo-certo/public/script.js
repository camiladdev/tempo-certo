async function getWeather() {
    const city = document.getElementById('city-input').value.trim();
    const resultDiv = document.getElementById('weather-result');

    if (!city) {
        resultDiv.innerHTML = '<p style="color: red;">Por favor, digite o nome de uma cidade.</p>';
        return;
    }

    resultDiv.innerHTML = '<p>Buscando dados...</p>';

    try {
        const response = await fetch(`/api/weather?city=${encodeURIComponent(city)}`);

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.error || 'Erro desconhecido.');
        }

        const data = await response.json();
        

        const iconUrl = `https:${data.icon}`;

        resultDiv.innerHTML = `
        <h2>${data.city}, ${data.country} (${data.region})</h2>
        <p class="temp">${data.temperature}ºC</p>
        <p><strong>Condição:</strong> ${data.description}</p>
        <p><strong>Umidade:</strong> ${data.humidity}%</p>
        <p><strong>Vento:</strong> ${data.windSpeed} km/h</p>
    
        `;

    } catch (error) {
        resultDiv.innerHTML = `<p style="color: red;">Falha ao obter o clima: ${error.message}</p>`;
    }
}