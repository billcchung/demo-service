// 1. Initialize Telemetry FIRST (before other imports)
import { initTelemetry } from 'cribl-observability-framework';

// Replace this with your actual Cribl Cloud endpoint later
const CRIBL_ENDPOINT = process.env.CRIBL_ENDPOINT || 'http://localhost:4318';

initTelemetry({
  serviceName: 'demo-service',
  serviceVersion: '1.0.0',
  environment: 'development',
  criblEndpoint: CRIBL_ENDPOINT,
  authToken: process.env.CRIBL_AUTH_TOKEN,
  // Optional flags:
  enableAutoInstrumentation: false,
  // enableMetrics: true,
});

// 2. Import everything else AFTER initTelemetry
import express, { Request, Response } from 'express';

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware for structured JSON logging (shows log correlation)
app.use((req, res, next) => {
  console.log(JSON.stringify({
    level: 'info',
    message: `Incoming request: ${req.method} ${req.url}`,
    timestamp: new Date().toISOString(),
    // OpenTelemetry auto-injects traceId/spanId into context,
    // logs will correlate automatically if your framework handles context propagation.
  }));
  next();
});

// Endpoint: Simple Success
app.get('/', (req: Request, res: Response) => {
  res.json({ message: 'Hello from Cribl Observability Demo!' });
});

// Endpoint: Simulate Work (Latency)
app.get('/process', async (req: Request, res: Response) => {
  console.log('Processing heavy workload...');
  
  // Simulate 500ms delay
  await new Promise(resolve => setTimeout(resolve, 500));
  
  res.json({ status: 'completed', duration: '500ms' });
});

// Endpoint: Simulate Error (for Error Tracking)
app.get('/error', (req: Request, res: Response) => {
  console.error('Simulating a failure...');
  res.status(500).json({ error: 'Something went wrong!' });
});

// Start Server
const server = app.listen(PORT, () => {
  console.log(`Demo Service running on http://localhost:${PORT}`);
  console.log(`Sending telemetry to: ${CRIBL_ENDPOINT}`);
});

process.on('uncaughtException', (err) => {
  console.error('Uncaught Exception:', err);
});
process.on('unhandledRejection', (reason, promise) => {
  console.error('Unhandled Rejection at:', promise, 'reason:', reason);
});
