import express from 'express';
import { initTelemetry } from 'cribl-observability-framework';

describe('Demo Service', () => {
  it('can initialize telemetry with valid config', () => {
    expect(() => {
      initTelemetry({
        serviceName: 'demo-service',
        serviceVersion: '1.0.0',
        environment: 'test',
        criblEndpoint: 'https://test.cribl.cloud:4318',
        enableDebug: false,
      });
    }).not.toThrow();
  });

  it('can create an express app', () => {
    const app = express();
    expect(app).toBeDefined();
  });

  it('can register middleware on express app', () => {
    const app = express();
    const middlewareFn = (req: any, res: any, next: any) => {
      next();
    };
    expect(() => {
      app.use(middlewareFn);
    }).not.toThrow();
  });

  it('can define HTTP routes', () => {
    const app = express();
    expect(() => {
      app.get('/', (req, res) => {
        res.json({ message: 'Hello' });
      });
    }).not.toThrow();
  });
});
