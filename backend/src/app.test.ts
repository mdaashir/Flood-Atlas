import request from 'supertest';
import app from './app';

describe('HTTP API availability', () => {
  it('serves the health endpoint without requiring MongoDB', async () => {
    const response = await request(app).get('/health');

    expect(response.status).toBe(200);
    expect(response.body).toMatchObject({ status: 'ok' });
  });

  it('serves the root status endpoint', async () => {
    const response = await request(app).get('/');

    expect(response.status).toBe(200);
    expect(response.text).toContain('API is running');
  });

  it.each([
    '/api/users/me',
    '/api/flood-zones',
  ])('requires authentication for implemented route: %s', async (route) => {
    const response = await request(app).get(route);

    expect(response.status).toBe(401);
  });

  it.each([
    '/api/infrastructure',
    '/api/resources',
    '/api/alerts',
    '/api/weather',
    '/api/reports',
    '/api/stats',
  ])('returns 404 for an unimplemented route group: %s', async (route) => {
    const response = await request(app).get(route);

    expect(response.status).toBe(404);
  });
});
