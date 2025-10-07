const express = require('express');
const axios = require('axios');
const path = require('path');

const app = express();
const PORT = 3000;

const BASE_URL = 'http://api.weatherapi.com/v1/current.json';
const WEATHER_API_KEY = 'e22823869b204018a9d232902250610';

app.use(express.static(path.join(__dirname, 'public')));

app.get('/api/weather', async (req, res) => {
    const city = req.query.city;

    if (!city) {
        return res.status(400).json({ error: 'O parâmetro "city" é obrigatório.'})
    }

    const apiUrl = `${BASE_URL}?key=${WEATHER_API_KEY}&q=${city}`;

    console.log(`Buscando clima para: ${city}`);

    try {
        const response = await axios.get(apiUrl);
        const data = response.data;
        
        const weatherData = {
            city: data.location.name,
            region: data.location.region,
            country: data.location.country,
            temperature: Math.round(data.current.temp_c),
            description: data.current.condition.text,
            icon: data.current.condition.icon,
            humidity: data.current.humidity,
            windSpeed: data.current.wind_kph
        };

        res.json(weatherData);
    } catch (error) {
        console.error("Erro ao buscar dados de clima:", error.response ? error.response.data : error.message);

        const statusCode = error.response && error.response.status === 400 ? 404 : 500;

        res.status(statusCode).json({
            error: 'Cidade não encontrada ou erro na API externa. Tente novamente.'
        });
    }
});

app.listen(PORT, () => {
    console.log(`Servidor Node.js rodando em http://localhost:${PORT}`)
});