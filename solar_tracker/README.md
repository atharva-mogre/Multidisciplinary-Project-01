# Arduino Solar Tracker

A real-time solar tracking system using Arduino Uno with 4 LDR sensors. The system detects which sensor receives maximum sunlight and sends data to a PC for visualization.

## 🌟 Features

- **4 LDR Sensors**: Monitor light intensity from 4 different positions
- **Real-time Monitoring**: Live data updates every 100ms
- **Tethered Operation**: Arduino sends data to PC via USB Serial
- **Node.js Bridge**: Local server bridges Serial data to Web Interface
- **Moving Average Filter**: Smooth sensor readings for stability
- **Modern UI**: Responsive design with animations and visual indicators

## 📋 Hardware Requirements

### Components
- **Arduino Uno/Nano** (1x)
- **LDR Sensors** (4x) - Light Dependent Resistors
- **10kΩ Resistors** (4x) - For voltage divider circuits
- **Breadboard and Jumper Wires**
- **USB Cable** - To connect Arduino to PC

### Pin Connections (Arduino Uno)

| Sensor | Position | Arduino Pin |
|--------|----------|-------------|
| LDR 1 | Top-Left | A0 |
| LDR 2 | Top-Right | A1 |
| LDR 3 | Bottom-Left | A2 |
| LDR 4 | Bottom-Right | A3 |

## 💾 Software Requirements

### Arduino IDE
1. **Install Arduino IDE** from [arduino.cc](https://www.arduino.cc/en/software)
2. **Install Library**:
   - Go to `Sketch` → `Include Library` → `Manage Libraries`
   - Search for **ArduinoJson**
   - Install version 6.x or higher

### PC Software
1. **Install Node.js** from [nodejs.org](https://nodejs.org)
2. **Navigate to web folder**: `cd solar_tracker/web`
3. **Install dependencies**: `npm install`

## 🚀 Running the Project

### 1. Upload Firmware
1. Open `solar_tracker.ino` in Arduino IDE.
2. Connect your Arduino via USB.
3. Select Board: `Arduino Uno`.
4. Select Port: Your COM port.
5. Upload the code.

### 2. Start the Server
1. Open `solar_tracker/web/server.js` in a text editor.
2. **IMPORTANT**: Update `PORT_NAME` to match your Arduino's COM port (e.g., 'COM3' on Windows, '/dev/ttyUSB0' on Linux).
   ```javascript
   const PORT_NAME = 'COM3'; // Change this!
   ```
3. Run the server:
   ```bash
   npm start
   ```

### 3. Open the Interface
Open your browser and go to: **http://localhost:3000**

## 🔧 Troubleshooting

- **Server Error: Access Denied**: Make sure the Arduino IDE Serial Monitor is CLOSED. Only one program can use the Serial port at a time.
- **No Data**: Check if `PORT_NAME` in `server.js` matches your Arduino.
- **Values don't change**: Check your wiring and 10k resistors.

## 📝 API Reference

GET `/api/sensors` returns JSON:
```json
{
  "sensors": [...],
  "maxSensor": 1,
  "timestamp": 12345
}
```

## 📄 License
Open source and clear to use.
