const express = require('express');
const { SerialPort } = require('serialport');
const { ReadlineParser } = require('@serialport/parser-readline');
const path = require('path');
const cors = require('cors');

const app = express();
const port = 3000;

// Enable CORS/Serve static files
app.use(cors());
app.use(express.static(path.join(__dirname)));

// Placeholder data until valid serial data arrives
let latestSensorData = {
    sensors: [
        { id: 1, position: "Top-Left", value: 0, percentage: 0 },
        { id: 2, position: "Top-Right", value: 0, percentage: 0 },
        { id: 3, position: "Bottom-Left", value: 0, percentage: 0 },
        { id: 4, position: "Bottom-Right", value: 0, percentage: 0 }
    ],
    maxSensor: 1,
    timestamp: Date.now()
};

// --- Serial Port Config ---
// CHANGE THIS COMPORT TO MATCH YOUR ARDUINO (e.g. 'COM6', '/dev/ttyUSB0')
const PORT_NAME = 'COM12';
const BAUD_RATE = 115200;

let serialPort;

try {
    serialPort = new SerialPort({ path: PORT_NAME, baudRate: BAUD_RATE });
    const parser = serialPort.pipe(new ReadlineParser({ delimiter: '\r\n' }));

    console.log(`Trying to connect to ${PORT_NAME} at ${BAUD_RATE} baud...`);

    serialPort.on('open', () => {
        console.log(`Connected to Serial Port: ${PORT_NAME}`);
    });

    parser.on('data', (line) => {
        console.log('\n📡 [SERIAL] Raw data received:', line);
        try {
            const jsonData = JSON.parse(line);
            latestSensorData = jsonData;
            // Update timestamp to ensure freshness
            latestSensorData.timestamp = Date.now();

            // Log parsed sensor values
            console.log('✅ [PARSED] Sensor values:',
                jsonData.sensors.map(s => `LDR${s.id}=${s.value}`).join(', '),
                `| Max: LDR${jsonData.maxSensor}`
            );
        } catch (e) {
            // Ignore malformed JSON (common on startup)
            console.log("⚠️  [ERROR] Non-JSON data:", line);
        }
    });

    serialPort.on('error', (err) => {
        console.error('Serial Port Error: ', err.message);
        console.log('Running in SIMULATION MODE (using mock data if no serial)');
    });

} catch (err) {
    console.error('Failed to open serial port:', err.message);
    console.log('Running in No-Serial Mode');
}

// API Endpoint
app.get('/api/sensors', (req, res) => {
    console.log('🌐 [API] Frontend requested sensor data');
    res.json(latestSensorData);
});

// Serve frontend
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(port, () => {
    console.log('\n' + '='.repeat(60));
    console.log('🚀 Solar Tracker Server STARTED');
    console.log('='.repeat(60));
    console.log(`📍 Server URL: http://localhost:${port}`);
    console.log(`🔌 Serial Port: ${PORT_NAME} @ ${BAUD_RATE} baud`);
    console.log('='.repeat(60));
    console.log('\n⏳ Waiting for Arduino data...\n');
});
