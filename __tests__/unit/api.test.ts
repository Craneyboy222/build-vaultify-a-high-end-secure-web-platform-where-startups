import request from 'supertest';
import app from '../src/app';
describe('API Unit Tests', () => {
  it('should return 404 for non-existent endpoint', async () => {
    const response = await request(app).get('/non-existent');
    expect(response.status).toBe(404);
  });

  it('should return 200 for health check', async () => {
    const response = await request(app).get('/health');
    expect(response.status).toBe(200);
    expect(response.body).toEqual({ status: 'ok' });
  });
});