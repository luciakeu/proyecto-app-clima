const urlBase= `https://api.openweathermap.org/data/2.5/weather`
const API_KEY= '837a3c8d686bec4a4c4863459c8bc061'
const diffKelvin = 273.15

document.getElementById('searchButton').addEventListener('click', () => {
    const city = document.getElementById('cityInput').value;
    if(city){
        fetchWeather(city)
    }else{
        alert('Ingrese una ciudad válida')
    }
})

function fetchWeather(city){
    fetch(`${urlBase}?q=${city}&appid=${API_KEY}&lang=es`)
    .then(data => data.json())
    .then(data => showWeatherData(data))
}

function showWeatherData(data) {
    const divResponseData = document.getElementById('responseData');
    divResponseData.innerHTML = '';

    const cityName = data.name;
    const countryCode = data.sys.country.toLowerCase();
    const temp = data.main.temp;
    const humidity = data.main.humidity;
    const description = data.weather[0].description;
    const icon = data.weather[0].icon;
    const mainWeather = data.weather[0].main; 

    const body = document.body;
    body.className = ''; 
    if (mainWeather === 'Clear') body.classList.add('clima-clear');
    else if (mainWeather === 'Clouds') body.classList.add('clima-clouds');
    else if (mainWeather === 'Rain' || mainWeather === 'Drizzle') body.classList.add('clima-rain');
    else if (mainWeather === 'Snow') body.classList.add('clima-snow');
    else body.classList.add('clima-default');

    const cityTitle = document.createElement('h2');
    cityTitle.style.display = 'flex';
    cityTitle.style.justifyContent = 'center';
    cityTitle.style.alignItems = 'center';
    cityTitle.style.gap = '10px';
    cityTitle.textContent = `${cityName}, ${data.sys.country} `;

    const flagImg = document.createElement('img');
    flagImg.src = `https://flagcdn.com/32x24/${countryCode}.png`;
    flagImg.alt = `Bandera`;
    flagImg.style.width = '32px';
    flagImg.style.height = '24px';
    cityTitle.appendChild(flagImg);

    const tempInfo = document.createElement('p');
    tempInfo.style.fontSize = '2rem';
    tempInfo.style.fontWeight = 'bold';
    tempInfo.textContent = `${Math.floor(temp - diffKelvin)}ºC`;

    const humidityInfo = document.createElement('p');
    humidityInfo.textContent = `Humedad: ${humidity}%`;

    const icoInfo = document.createElement('img');
    icoInfo.src = `https://openweathermap.org/img/wn/${icon}@2x.png`;

    const descriptionInfo = document.createElement('p');
    descriptionInfo.textContent = description.charAt(0).toUpperCase() + description.slice(1);

    divResponseData.appendChild(cityTitle);
    divResponseData.appendChild(icoInfo);
    divResponseData.appendChild(tempInfo);
    divResponseData.appendChild(humidityInfo);
    divResponseData.appendChild(descriptionInfo);
}