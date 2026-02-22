# Demo Service

A sample Node.js and Express application designed to demonstrate the capabilities of the `cribl-observability-framework`. This service simulates various workloads and automatically sends traces, metrics, and logs to Cribl via OpenTelemetry.

## Purpose

The main purpose of this service is to serve as a testing ground for observability features:
- Demonstrating auto-instrumentation for HTTP requests.
- Showcasing standard JSON logging.
- Proving graceful shutdown and telemetry flushing upon interruptions (like `SIGINT` or uncaught exceptions).

## Prerequisites

- Node.js (v18+ recommended)
- `npm` (Node Package Manager)
- A local or remote Cribl endpoint supporting OTLP over HTTP (e.g., `http://localhost:4318` or `https://<tenant>.cribl.cloud:4318`).

## Setup and Installation

1. Install dependencies:
   ```bash
   npm install
   ```
   *(Note: This project relies on the local `cribl-observability-framework` package. Ensure it is built and available at the relative path `../cribl-observability-framework`.)*

2. Build the TypeScript code:
   ```bash
   npm run build
   ```

## Running the Service

You can configure the service using Environment Variables:
- `PORT`: The port the Express server will listen on (default: `3000`).
- `CRIBL_ENDPOINT`: The OTLP HTTP endpoint (default: `http://localhost:4318`).
- `CRIBL_AUTH_TOKEN`: Optional auth token if sending to Cribl Cloud Worker Groups.

### Production/Built Mode

Run the compiled JavaScript code from the `dist/` directory:

```bash
npm start
```

### Development Mode

Run the service directly using `ts-node`:

```bash
npm run dev
```

## Available Endpoints

Once the server is running (e.g., on `http://localhost:3000`), you can test the following routes:

- **`GET /`** - Returns a simple success message. Good for testing basic request tracing.
- **`GET /process`** - Simulates a heavy workload with a random delay. Useful for viewing duration and latency metrics.
- **`GET /error`** - Explicitly throws a 500 Internal Server Error. Use this to verify error tracking and error log correlation.

## Debugging

If you are not seeing telemetry data arrive at your Cribl destination:

1. **Verify the Endpoint:** Ensure the `CRIBL_ENDPOINT` environment variable is set correctly (e.g., `http://localhost:4318`). Do not include the `/v1/traces` path; the framework appends this automatically.
2. **Enable SDK Debugging:** If you need to see exactly what the OpenTelemetry SDK is doing under the hood, you can edit `src/index.ts` and set `enableDebug: true` in the `initTelemetry` configuration block. This will output detailed OTel diagnostic logs to your console.
3. **Check Local Logs:** Keep an eye on the standard out in your terminal. Uncaught exceptions or framework initialization errors will be printed there.

## Graceful Shutdown

The service is configured to handle `SIGINT` (Ctrl+C) and unhandled errors cleanly. It will attempt to close the HTTP server and call `shutdown()` on the observability framework to flush any pending telemetry data before exiting.
