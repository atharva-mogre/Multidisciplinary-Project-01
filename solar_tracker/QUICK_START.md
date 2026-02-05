# ESP32 Solar Tracker - Quick Start Guide

## ⚡ Quick Setup (5 Steps)

### Step 1: Install Arduino IDE & Libraries

1. Download and install [Arduino IDE](https://www.arduino.cc/en/software)
2. Add ESP32 board support:
   - File → Preferences → Additional Board Manager URLs: 
   ```
   https://raw.githubusercontent.com/espressif/arduino-esp32/gh-pages/package_esp32_index.json
   ```
   - Tools → Board → Boards Manager → Search "esp32" → Install

3. Install required libraries (Sketch → Include Library → Manage Libraries):
   - **ESPAsyncWebServer**
   - **AsyncTCP**
   - **ArduinoJson** (v6+)

### Step 2: Wire the Hardware

Connect 4 LDR sensors to ESP32:

```
LDR 1 (Top-Left):     3.3V → LDR → GPIO 34 → 10kΩ → GND
LDR 2 (Top-Right):    3.3V → LDR → GPIO 35 → 10kΩ → GND
LDR 3 (Bottom-Left):  3.3V → LDR → GPIO 32 → 10kΩ → GND
LDR 4 (Bottom-Right): 3.3V → LDR → GPIO 33 → 10kΩ → GND
```

See [CIRCUIT_DIAGRAM.md](file:///c:/Users/Atharva/OneDrive/Desktop/YUG/solar_tracker/CIRCUIT_DIAGRAM.md) for detailed wiring.

### Step 3: Upload the Code

1. Open `solar_tracker.ino` in Arduino IDE
2. Select Board: Tools → Board → ESP32 Dev Module
3. Select Port: Tools → Port → (Your COM port)
4. Click Upload (→) button
5. Wait for "Done uploading" message

### Step 4: Connect to ESP32 WiFi

1. On your phone/laptop, find WiFi network: **ESP32-Solar-Tracker**
2. Connect with password: **sunlight123**
3. Wait for connection

### Step 5: Access the Web Interface

1. Open a web browser
2. Go to: **http://192.168.4.1**
3. You should see the Solar Tracker interface!

## 🎉 That's it! Your solar tracker is running!

---

## 🧪 Testing

1. **Cover different sensors** with your hand
2. **Watch values change** in the web interface
3. **MAX badge** should move to the brightest sensor
4. **Point a flashlight** at different sensors to test

---

## 📊 What You'll See

- **4 Sensor Cards**: Each showing real-time light values
- **Golden Highlight**: On the sensor with maximum light
- **Progress Bars**: Visual comparison of light levels
- **Live Updates**: Data refreshes every 0.5 seconds

---

## 🔧 Troubleshooting

| Problem | Solution |
|---------|----------|
| Can't upload code | Hold BOOT button on ESP32 while uploading |
| Can't find WiFi | Check Serial Monitor (Tools → Serial Monitor, 115200 baud) |
| Web page won't load | Ensure connected to ESP32-Solar-Tracker WiFi |
| Values don't change | Check LDR wiring (see circuit diagram) |

---

## 📖 Full Documentation

- [README.md](file:///c:/Users/Atharva/OneDrive/Desktop/YUG/solar_tracker/README.md) - Complete documentation
- [CIRCUIT_DIAGRAM.md](file:///c:/Users/Atharva/OneDrive/Desktop/YUG/solar_tracker/CIRCUIT_DIAGRAM.md) - Detailed wiring guide
- Web files in `web/` folder - Standalone HTML/CSS/JS

---

**Need help?** Check the Serial Monitor output for detailed debug information!
