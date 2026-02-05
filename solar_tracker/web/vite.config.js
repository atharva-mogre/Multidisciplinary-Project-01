import { defineConfig } from 'vite';

export default defineConfig({
    server: {
        host: true, // Listen on all addresses
        port: 5173,
    },
    plugins: [
        {
            name: 'mock-esp32-api',
            configureServer(server) {
                server.middlewares.use((req, res, next) => {
                    if (req.url === '/api/sensors') {
                        const now = Date.now();

                        // Simulate changing sensor values
                        const baseValue = 2000;
                        const variance = 1000;

                        // Simulate light moving around (simple oscillation)
                        const angle = (now / 2000) * Math.PI; // Full circle every 4 seconds

                        const v1 = baseValue + Math.sin(angle) * variance;
                        const v2 = baseValue + Math.cos(angle) * variance;
                        const v3 = baseValue + Math.sin(angle + Math.PI) * variance;
                        const v4 = baseValue + Math.cos(angle + Math.PI) * variance;

                        const rawSensors = [
                            Math.abs(Math.floor(v1)),
                            Math.abs(Math.floor(v2)),
                            Math.abs(Math.floor(v3)),
                            Math.abs(Math.floor(v4))
                        ];

                        const maxVal = Math.max(...rawSensors, 1);
                        const maxIndex = rawSensors.indexOf(maxVal);

                        const responseData = {
                            sensors: [
                                { id: 1, position: "Top-Left", value: rawSensors[0], percentage: Math.floor((rawSensors[0] / maxVal) * 100) },
                                { id: 2, position: "Top-Right", value: rawSensors[1], percentage: Math.floor((rawSensors[1] / maxVal) * 100) },
                                { id: 3, position: "Bottom-Left", value: rawSensors[2], percentage: Math.floor((rawSensors[2] / maxVal) * 100) },
                                { id: 4, position: "Bottom-Right", value: rawSensors[3], percentage: Math.floor((rawSensors[3] / maxVal) * 100) }
                            ],
                            maxSensor: maxIndex + 1,
                            timestamp: now
                        };

                        res.setHeader('Content-Type', 'application/json');
                        res.end(JSON.stringify(responseData));
                        return;
                    }
                    next();
                });
            }
        }
    ]
});
