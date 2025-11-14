document.addEventListener("DOMContentLoaded", loadCities);

async function loadCities() {
    const response = await fetch("city_coordinates.csv"); // Load CSV file
    const csvText = await response.text(); // Convert to text
    const rows = csvText.split("\n").slice(2); // Split into rows (skip header)

    const cityDropdown = document.getElementById("city");
    rows.forEach(row => {
        const values = row.split(",");
        if (values.length >= 4) {
        const [ latitude, longitude, city,country] =  values.map(v => v.trim()); // Extract values
        if (latitude && longitude && city && country) {
            const option = document.createElement("option");
            option.value = `${latitude.trim()},${longitude.trim()}`;
            option.textContent = `${country.trim()}- ${city.trim()}`;
            cityDropdown.appendChild(option); // Add to dropdown
        }
        }
    });
}

function getWeather() {
    const cityDropdown = document.getElementById("city");
    const [latitude, longitude] = cityDropdown.value.split(",");

    const apiUrl = `http://www.7timer.info/bin/api.pl?lon=${longitude}&lat=${latitude}&product=civil&output=json`;

    fetch(apiUrl)
        .then(response => response.json())
        .then(data => displayWeather(data))
        .catch(error => {
            console.error("Error fetching weather data:", error);
            document.getElementById("weather-result").innerHTML = "Failed to load data.";
        });
}

function displayWeather(data) {
    const forecast = data.dataseries[0];
    const temperature = forecast.temp2m;
    const cloudCover = forecast.cloudcover;
    const windSpeed = forecast.wind10m.speed;

    document.getElementById("weather-result").innerHTML = `
        <h2>🌤 Weather Report</h2>
        <p>Temperature: ${temperature}°C</p>
        <p>Cloud Cover: ${cloudCover}/10</p>
        <p>Wind Speed: ${windSpeed} m/s</p>
    `;
}
document.addEventListener("DOMContentLoaded", () => {
    // 1️⃣ Create a Scene
    const scene = new THREE.Scene();

    // 2️⃣ Create a Camera (Perspective View)
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);

    // 3️⃣ Create a Renderer
    const renderer = new THREE.WebGLRenderer({ alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    document.body.appendChild(renderer.domElement);

    // 4️⃣ Create a Sphere (Globe)
    const geometry = new THREE.SphereGeometry(5, 32, 32);
    const texture = new THREE.TextureLoader().load('https://upload.wikimedia.org/wikipedia/commons/thumb/6/6f/Earth_Eastern_Hemisphere.jpg/1024px-Earth_Eastern_Hemisphere.jpg');
    const material = new THREE.MeshBasicMaterial({ map: texture });
    const globe = new THREE.Mesh(geometry, material);
    scene.add(globe);

    // 5️⃣ Position the Camera
    camera.position.z = 10;

    // 6️⃣ Animation Loop (Rotating Effect)
    function animate() {
        requestAnimationFrame(animate);
        globe.rotation.y += 0.01; // Rotate the globe
        renderer.render(scene, camera);
    }

    animate(); // Start animation loop
});

