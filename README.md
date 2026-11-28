# IoT Cold-Chain Monitor

A dashboard for cold-chain shipments (vaccines, food, pharma). It tracks **temperature, humidity and shock** live, raises alerts when values leave the safe range, and uses Gemini AI to suggest what to do next.

## Features
- Live metric cards for temperature (2–8 °C band), humidity and shock (g)
- History charts of the last 50 readings (Recharts)
- Alert log with warning and critical levels
- AI recommendation modal (Google Gemini) for corrective actions

> **Note:** sensor readings are **simulated** in `hooks/useSensorData.ts`, including random spikes, so the dashboard runs without hardware. The data shape (`types.ts`) is ready for a real ESP32 + DHT22/SHT31 + MPU6050 node sending data over MQTT or HTTP.

## Tech stack
React 19 · TypeScript · Vite · Recharts · Google Gemini API

## Run locally
```bash
npm install
echo GEMINI_API_KEY=your_key > .env.local
npm run dev
```

## Roadmap
- [ ] ESP32 firmware that publishes real sensor readings over MQTT
- [ ] Replace the simulated hook with an MQTT/WebSocket feed
- [ ] SMS/email alerts when readings stay out of range

**Author:** Varad Bhoir, ENTC
