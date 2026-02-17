const { initTelemetry } = require('../cribl-observability-framework/dist/index.js');
const http = require('http');

initTelemetry({
  serviceName: 'test-service',
  serviceVersion: '1.0.0',
  environment: 'dev',
  criblEndpoint: process.env.CRIBL_ENDPOINT || 'http://localhost:4317',
});

const server = http.createServer((req, res) => {
  res.writeHead(200);
  res.end('Hello');
});

server.listen(3000, () => {
  console.log('Server running on port 3000');
});
