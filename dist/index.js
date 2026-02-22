"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
// 1. Initialize Telemetry FIRST (before other imports)
const cribl_observability_framework_1 = require("cribl-observability-framework");
// Replace this with your actual Cribl Cloud endpoint later
const CRIBL_ENDPOINT = process.env.CRIBL_ENDPOINT || 'http://localhost:4318';
(0, cribl_observability_framework_1.initTelemetry)({
    serviceName: 'demo-service',
    serviceVersion: '1.0.0',
    environment: 'development',
    criblEndpoint: CRIBL_ENDPOINT,
    authToken: process.env.CRIBL_AUTH_TOKEN,
    // Optional flags:
    enableAutoInstrumentation: true, // Enabled!
    enableMetrics: true,
    enableTracing: true,
    enableLogging: true,
    enableDebug: true, // Enabled for demo purposes to see internal logs
    metricExportInterval: 5000, // Faster metrics for demo (5s)
});
// 2. Import everything else AFTER initTelemetry
const express_1 = __importDefault(require("express"));
const app = (0, express_1.default)();
const PORT = process.env.PORT || 3000;
// Middleware for structured JSON logging (shows log correlation)
app.use((req, res, next) => {
    // Simple log to show it working
    console.log(`[INFO] Incoming request: ${req.method} ${req.url}`);
    next();
});
// Endpoint: Simple Success
app.get('/', (req, res) => {
    res.json({ message: 'Hello from Cribl Observability Demo!' });
});
// Endpoint: Simulate Work (Latency)
app.get('/process', async (req, res) => {
    console.log('Processing heavy workload...');
    // Simulate delay
    await new Promise(resolve => setTimeout(resolve, Math.random() * 1000));
    res.json({ status: 'completed' });
});
// Endpoint: Simulate Error (for Error Tracking)
app.get('/error', (req, res) => {
    console.error('Simulating a failure...');
    res.status(500).json({ error: 'Something went wrong!' });
});
// Start Server
const server = app.listen(PORT, () => {
    console.log(`Demo Service running on http://localhost:${PORT}`);
    console.log(`Sending telemetry to: ${CRIBL_ENDPOINT}`);
});
process.on('uncaughtException', async (err) => {
    console.error('Uncaught Exception:', err);
    await (0, cribl_observability_framework_1.shutdown)();
    process.exit(1);
});
process.on('unhandledRejection', async (reason, promise) => {
    console.error('Unhandled Rejection at:', promise, 'reason:', reason);
    await (0, cribl_observability_framework_1.shutdown)();
    process.exit(1);
});
process.on('SIGINT', () => {
    console.log('Received SIGINT. Shutting down gracefully...');
    server.close(async () => {
        console.log('HTTP server closed.');
        await (0, cribl_observability_framework_1.shutdown)();
        process.exit(0);
    });
});
