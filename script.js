const btn = document.getElementById('btn');

btn.addEventListener('click', () => {

    const cityName = document.getElementById('city-input').value;

    getCityWeather(cityName);

});

async function getCityWeather(city) {

    const loader = document.getElementById('loader');

    // show loader
    loader.style.display = 'block';
    
    const weather = await fetch(
        `http://api.weatherapi.com/v1/current.json?key=f4420c324e824435ab8143414260605&q=${city}&aqi=yes`
    );

    const data = await weather.json();

    document.getElementById('country').innerText =
        data.location.country;

    document.getElementById('temp').innerText =
        data.current.temp_c + " °C";
}