/**
 * ESP32 Solar Tracker - Web Interface JavaScript
 * Handles real-time data fetching and UI updates
 */

// Configuration
const API_ENDPOINT = '/api/sensors';
const UPDATE_INTERVAL = 100; // milliseconds - Faster for Arduino Serial

/**
 * Fetch sensor data from ESP32 API
 */
async function fetchSensorData() {
    try {
        const response = await fetch(API_ENDPOINT);

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        console.log('📊 [FRONTEND] Received data:', {
            sensors: data.sensors.map(s => `LDR${s.id}=${s.value}`).join(', '),
            maxSensor: `LDR${data.maxSensor}`
        });
        updateSensorDisplay(data);
        updateTimestamp();

    } catch (error) {
        console.error('Error fetching sensor data:', error);
        handleConnectionError();
    }
}

/**
 * Update the sensor display with new data
 * @param {Object} data - Sensor data from API
 */
function updateSensorDisplay(data) {
    const grid = document.getElementById('sensorGrid');

    // Check if we already created the cards to avoid flickering re-render
    if (grid.children.length === 0) {
        grid.innerHTML = '';
        data.sensors.forEach(sensor => {
            const card = createSensorCard(sensor, false);
            grid.appendChild(card);
        });
    }

    // Update existing cards
    const cards = grid.children;
    data.sensors.forEach((sensor, index) => {
        if (cards[index]) {
            const isMax = sensor.id === data.maxSensor;
            updateCardContent(cards[index], sensor, isMax);
        }
    });
}

/**
 * Create a sensor card element structure
 */
function createSensorCard(sensor, isMax) {
    const card = document.createElement('div');
    card.className = 'sensor-card';
    card.innerHTML = `
        <div class="sensor-header">
            <span class="sensor-label"></span>
            <span class="sensor-badge" style="display:none">MAX</span>
        </div>
        <div class="sensor-value"></div>
        <div class="progress-bar">
            <div class="progress-fill"></div>
        </div>
        <div class="percentage"></div>
    `;
    return card;
}

/**
 * Efficiently update card content
 */
function updateCardContent(card, sensor, isMax) {
    // Handle unconnected sensors (Value 0)
    if (sensor.value === 0) {
        card.style.opacity = '0.5';
        card.classList.remove('max-sensor');
        card.querySelector('.sensor-badge').style.display = 'none';
        card.querySelector('.sensor-label').textContent = `Sensor ${sensor.id} (Disconnected)`;
        card.querySelector('.sensor-value').textContent = 'OFF';
        card.querySelector('.progress-fill').style.width = '0%';
        card.querySelector('.percentage').textContent = '--';
        return;
    }

    card.style.opacity = '1';

    // Update Max Status
    if (isMax) {
        card.classList.add('max-sensor');
        card.querySelector('.sensor-badge').style.display = 'inline-block';
    } else {
        card.classList.remove('max-sensor');
        card.querySelector('.sensor-badge').style.display = 'none';
    }

    // Update Text
    card.querySelector('.sensor-label').textContent = `Sensor ${sensor.id} - ${sensor.position}`;
    card.querySelector('.sensor-value').textContent = sensor.value;

    // Update Bar
    card.querySelector('.progress-fill').style.width = `${sensor.percentage}%`;
    card.querySelector('.percentage').textContent = `${sensor.percentage}% relative intensity`;
}

/**
 * Update the timestamp display
 */
function updateTimestamp() {
    const now = new Date();
    const timeString = now.toLocaleTimeString();
    document.getElementById('timestamp').textContent = timeString;
}

/**
 * Handle connection errors
 */
function handleConnectionError() {
    const statusDot = document.querySelector('.status-dot');
    if (statusDot) {
        statusDot.style.background = '#f56565'; // Red color for error
    }
}

/**
 * Initialize the application
 */
function init() {
    console.log('Arduino Solar Tracker Web Interface initialized');

    // Initial fetch
    fetchSensorData();

    // Set up periodic updates
    setInterval(fetchSensorData, UPDATE_INTERVAL);
}

// Start the application when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}
