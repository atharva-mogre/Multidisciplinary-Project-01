/*
 * Arduino Solar Tracker with 4 LDR Sensors
 * 
 * This program reads 4 LDR sensors and determines which one receives
 * the maximum sunlight. It outputs real-time data as JSON over Serial
 * to be read by a PC-based Node.js server.
 * 
 * Hardware connections (Arduino Uno):
 * - LDR 1 (Top-Left): A0
 * - LDR 2 (Top-Right): A1
 * - LDR 3 (Bottom-Left): A2
 * - LDR 4 (Bottom-Right): A3
 * 
 * NO EXTERNAL LIBRARIES REQUIRED!
 */

// LDR sensor pins for Arduino Uno (Analog Pins)
const int LDR_PINS[4] = {A0, A1, A2, A3};

// Sensor positions for display
const char* SENSOR_POSITIONS[4] = {
  "Top-Left",
  "Top-Right", 
  "Bottom-Left",
  "Bottom-Right"
};

// Sensor reading storage
int sensorValues[4] = {0, 0, 0, 0};
float averagedValues[4] = {0, 0, 0, 0};

// Moving average configuration
const int NUM_SAMPLES = 5;
int sampleIndex = 0;
int samples[4][NUM_SAMPLES];

void setup() {
  // Initialize serial communication
  Serial.begin(115200);
  
  // Initialize LDR pins
  for (int i = 0; i < 4; i++) {
    pinMode(LDR_PINS[i], INPUT);
    // Initialize sample arrays
    for (int j = 0; j < NUM_SAMPLES; j++) {
      samples[i][j] = 0;
    }
  }
}

void loop() {
  // Read sensors and update averaged values
  readSensors();
  
  // Send JSON data over Serial
  sendSensorDataJSON();
  
  // Delay to control data rate
  delay(100);
}

void readSensors() {
  // Read first 2 LDR sensors (A0, A1)
  for (int i = 0; i < 2; i++) {
    int rawValue = analogRead(LDR_PINS[i]);
    
    // Update sample array for moving average
    samples[i][sampleIndex] = rawValue;
    
    // Calculate moving average
    long sum = 0;
    for (int j = 0; j < NUM_SAMPLES; j++) {
      sum += samples[i][j];
    }
    averagedValues[i] = sum / NUM_SAMPLES;
    sensorValues[i] = (int)averagedValues[i];
  }

  // Force unconnected sensors to 0
  sensorValues[2] = 0; 
  sensorValues[3] = 0;
  
  // Update sample index
  sampleIndex = (sampleIndex + 1) % NUM_SAMPLES;
}

int getMaxSensorIndex() {
  int maxIndex = 0;
  int maxValue = sensorValues[0];
  
  for (int i = 1; i < 4; i++) {
    if (sensorValues[i] > maxValue) {
      maxValue = sensorValues[i];
      maxIndex = i;
    }
  }
  
  return maxIndex;
}

void sendSensorDataJSON() {
  // Find max sensor
  int maxIndex = getMaxSensorIndex();
  int maxValue = sensorValues[maxIndex];
  
  // Avoid division by zero
  if (maxValue == 0) {
    maxValue = 1;
  }
  
  // Manually build JSON string (no library needed!)
  Serial.print("{\"sensors\":[");
  
  for (int i = 0; i < 4; i++) {
    // Calculate percentage relative to max
    int percentage = (sensorValues[i] * 100) / maxValue;
    
    Serial.print("{\"id\":");
    Serial.print(i + 1);
    Serial.print(",\"position\":\"");
    Serial.print(SENSOR_POSITIONS[i]);
    Serial.print("\",\"value\":");
    Serial.print(sensorValues[i]);
    Serial.print(",\"percentage\":");
    Serial.print(percentage);
    Serial.print("}");
    
    if (i < 3) {
      Serial.print(",");
    }
  }
  
  Serial.print("],\"maxSensor\":");
  Serial.print(maxIndex + 1);
  Serial.print(",\"timestamp\":");
  Serial.print(millis());
  Serial.println("}");
}
