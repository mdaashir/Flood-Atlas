import request from 'supertest';
import mongoose from 'mongoose';
import { MongoMemoryServer } from 'mongodb-memory-server-core';
import app from '../app';
import { UserRole } from '../types/enums';
import User from '../models/User';

let mongoServer: MongoMemoryServer;

beforeAll(async () => {
  mongoServer = await MongoMemoryServer.create();
  const uri = mongoServer.getUri();
  await mongoose.connect(uri);
  // The first run downloads a MongoDB binary. With Jest's 5s default the hook times out
  // while the download continues, and the server it then starts is never stopped.
}, 1_800_000);

afterAll(async () => {
  await mongoose.disconnect();
  await mongoServer?.stop();
});

describe('Integration Tests - API Routes', () => {
  let authToken: string;
  let adminUserId: string;

  beforeAll(async () => {
    // Create an admin user directly in MongoDB
    const adminUser = await User.create({
      name: 'Admin User',
      email: 'admin@test.com',
      password: 'password123',
      role: UserRole.ADMIN,
      organization: 'Test Org',
      phone: '1234567890',
    });
    adminUserId = adminUser._id.toString();

    // Login to get auth token
    const loginResponse = await request(app)
      .post('/api/users/login')
      .send({
        email: 'admin@test.com',
        password: 'password123',
      });
    expect(loginResponse.status).toBe(200);
    authToken = loginResponse.body.token;
  });

  describe('Users API', () => {
    it('GET /api/users - get all users', async () => {
      const response = await request(app)
        .get('/api/users')
        .set('Authorization', `Bearer ${authToken}`);
      expect(response.status).toBe(200);
      expect(Array.isArray(response.body)).toBe(true);
    });

    it('POST /api/users - create a new user', async () => {
      const response = await request(app)
        .post('/api/users')
        .set('Authorization', `Bearer ${authToken}`)
        .send({
          name: 'Test User',
          email: 'test@test.com',
          password: 'password123',
          role: UserRole.FIELD_PERSONNEL,
          organization: 'Test Org',
          phone: '0987654321',
        });
      expect(response.status).toBe(201);
      expect(response.body).toHaveProperty('id');
      expect(response.body.email).toBe('test@test.com');
    });

    it('GET /api/users/:id - get user by ID', async () => {
      const response = await request(app)
        .get(`/api/users/${adminUserId}`)
        .set('Authorization', `Bearer ${authToken}`);
      expect(response.status).toBe(200);
      expect(response.body.id).toBe(adminUserId);
    });

    it('PUT /api/users/:id - update user', async () => {
      const response = await request(app)
        .put(`/api/users/${adminUserId}`)
        .set('Authorization', `Bearer ${authToken}`)
        .send({ name: 'Updated Admin' });
      expect(response.status).toBe(200);
      expect(response.body.name).toBe('Updated Admin');
    });

    it('DELETE /api/users/:id - delete user', async () => {
      // Create a user to delete
      const createResponse = await request(app)
        .post('/api/users')
        .set('Authorization', `Bearer ${authToken}`)
        .send({
          name: 'To Delete',
          email: 'todelete@test.com',
          password: 'password123',
          role: UserRole.FIELD_PERSONNEL,
          organization: 'Test Org',
        });
      const deleteId = createResponse.body.id;
      expect(deleteId).toBeDefined();

      const response = await request(app)
        .delete(`/api/users/${deleteId}`)
        .set('Authorization', `Bearer ${authToken}`);
      expect(response.status).toBe(200);
      expect(response.body.message).toBe('User removed');
    });
  });

  describe('Flood Zones API', () => {
    let floodZoneId: string;

    it('POST /api/flood-zones - create flood zone', async () => {
      const response = await request(app)
        .post('/api/flood-zones')
        .set('Authorization', `Bearer ${authToken}`)
        .send({
          name: 'Test Flood Zone',
          level: 'high',
          geometry: {
            type: 'Polygon',
            coordinates: [[[-122.4, 37.78], [-122.4, 37.8], [-122.38, 37.78], [-122.4, 37.78]]],
          },
          affectedPopulation: 5000,
        });
      expect(response.status).toBe(201);
      expect(response.body).toHaveProperty('id');
      floodZoneId = response.body.id;
    });

    it('GET /api/flood-zones - get all flood zones', async () => {
      const response = await request(app)
        .get('/api/flood-zones')
        .set('Authorization', `Bearer ${authToken}`);
      expect(response.status).toBe(200);
      expect(Array.isArray(response.body)).toBe(true);
    });

    it('GET /api/flood-zones/:id - get flood zone by ID', async () => {
      const response = await request(app)
        .get(`/api/flood-zones/${floodZoneId}`)
        .set('Authorization', `Bearer ${authToken}`);
      expect(response.status).toBe(200);
      expect(response.body.id).toBe(floodZoneId);
    });

    it('PUT /api/flood-zones/:id - update flood zone', async () => {
      const response = await request(app)
        .put(`/api/flood-zones/${floodZoneId}`)
        .set('Authorization', `Bearer ${authToken}`)
        .send({ name: 'Updated Flood Zone' });
      expect(response.status).toBe(200);
      expect(response.body.name).toBe('Updated Flood Zone');
    });

    it('DELETE /api/flood-zones/:id - delete flood zone', async () => {
      const response = await request(app)
        .delete(`/api/flood-zones/${floodZoneId}`)
        .set('Authorization', `Bearer ${authToken}`);
      expect(response.status).toBe(200);
      expect(response.body.message).toBe('Flood risk zone removed');
    });
  });

  describe('Infrastructure API', () => {
    let infrastructureId: string;

    it('POST /api/infrastructure - create infrastructure', async () => {
      const response = await request(app)
        .post('/api/infrastructure')
        .set('Authorization', `Bearer ${authToken}`)
        .send({
          name: 'Test Bridge',
          type: 'bridge',
          location: { type: 'Point', coordinates: [-122.4, 37.78] },
          status: 'operational',
        });
      expect(response.status).toBe(201);
      expect(response.body).toHaveProperty('id');
      infrastructureId = response.body.id;
    });

    it('GET /api/infrastructure - get all infrastructure', async () => {
      const response = await request(app)
        .get('/api/infrastructure')
        .set('Authorization', `Bearer ${authToken}`);
      expect(response.status).toBe(200);
      expect(Array.isArray(response.body)).toBe(true);
    });

    it('GET /api/infrastructure/:id - get infrastructure by ID', async () => {
      const response = await request(app)
        .get(`/api/infrastructure/${infrastructureId}`)
        .set('Authorization', `Bearer ${authToken}`);
      expect(response.status).toBe(200);
      expect(response.body.id).toBe(infrastructureId);
    });

    it('PUT /api/infrastructure/:id - update infrastructure', async () => {
      const response = await request(app)
        .put(`/api/infrastructure/${infrastructureId}`)
        .set('Authorization', `Bearer ${authToken}`)
        .send({ name: 'Updated Bridge' });
      expect(response.status).toBe(200);
      expect(response.body.name).toBe('Updated Bridge');
    });

    it('DELETE /api/infrastructure/:id - delete infrastructure', async () => {
      const response = await request(app)
        .delete(`/api/infrastructure/${infrastructureId}`)
        .set('Authorization', `Bearer ${authToken}`);
      expect(response.status).toBe(200);
      expect(response.body.message).toBe('Infrastructure removed');
    });
  });

  describe('Resources API', () => {
    let resourceId: string;

    it('POST /api/resources - create resource', async () => {
      const response = await request(app)
        .post('/api/resources')
        .set('Authorization', `Bearer ${authToken}`)
        .send({
          name: 'Rescue Boat',
          type: 'vehicle',
          quantity: 3,
          location: { type: 'Point', coordinates: [-122.40, 37.77] },
          status: 'available',
        });
      expect(response.status).toBe(201);
      expect(response.body).toHaveProperty('id');
      resourceId = response.body.id;
    });

    it('GET /api/resources - get all resources', async () => {
      const response = await request(app)
        .get('/api/resources')
        .set('Authorization', `Bearer ${authToken}`);
      expect(response.status).toBe(200);
      expect(Array.isArray(response.body)).toBe(true);
    });

    it('GET /api/resources/:id - get resource by ID', async () => {
      const response = await request(app)
        .get(`/api/resources/${resourceId}`)
        .set('Authorization', `Bearer ${authToken}`);
      expect(response.status).toBe(200);
      expect(response.body.id).toBe(resourceId);
    });

    it('PUT /api/resources/:id - update resource', async () => {
      const response = await request(app)
        .put(`/api/resources/${resourceId}`)
        .set('Authorization', `Bearer ${authToken}`)
        .send({ quantity: 5 });
      expect(response.status).toBe(200);
      expect(response.body.quantity).toBe(5);
    });

    it('DELETE /api/resources/:id - delete resource', async () => {
      const response = await request(app)
        .delete(`/api/resources/${resourceId}`)
        .set('Authorization', `Bearer ${authToken}`);
      expect(response.status).toBe(200);
      expect(response.body.message).toBe('Resource removed');
    });
  });

  describe('Alerts API', () => {
    let alertId: string;

    it('POST /api/alerts - create alert', async () => {
      const response = await request(app)
        .post('/api/alerts')
        .set('Authorization', `Bearer ${authToken}`)
        .send({
          title: 'Test Alert',
          message: 'Test alert message',
          severity: 'danger',
          location: { type: 'Point', coordinates: [-122.4, 37.78] },
        });
      expect(response.status).toBe(201);
      expect(response.body).toHaveProperty('id');
      alertId = response.body.id;
    });

    it('GET /api/alerts - get all alerts', async () => {
      const response = await request(app)
        .get('/api/alerts')
        .set('Authorization', `Bearer ${authToken}`);
      expect(response.status).toBe(200);
      expect(Array.isArray(response.body)).toBe(true);
    });

    it('GET /api/alerts/:id - get alert by ID', async () => {
      const response = await request(app)
        .get(`/api/alerts/${alertId}`)
        .set('Authorization', `Bearer ${authToken}`);
      expect(response.status).toBe(200);
      expect(response.body.id).toBe(alertId);
    });

    it('PUT /api/alerts/:id - update alert', async () => {
      const response = await request(app)
        .put(`/api/alerts/${alertId}`)
        .set('Authorization', `Bearer ${authToken}`)
        .send({ isRead: true });
      expect(response.status).toBe(200);
    });

    it('DELETE /api/alerts/:id - delete alert', async () => {
      const response = await request(app)
        .delete(`/api/alerts/${alertId}`)
        .set('Authorization', `Bearer ${authToken}`);
      expect(response.status).toBe(200);
      expect(response.body.message).toBe('Alert removed');
    });
  });

  describe('Weather API', () => {
    it('POST /api/weather - create weather forecast', async () => {
      const response = await request(app)
        .post('/api/weather')
        .set('Authorization', `Bearer ${authToken}`)
        .send({
          location: { type: 'Point', coordinates: [-122.4, 37.78] },
          timestamp: new Date().toISOString(),
          temperature: 25,
          humidity: 60,
          pressure: 1013,
          windSpeed: 10,
          windDirection: 180,
          precipitation: 0,
          source: 'test',
        });
      expect(response.status).toBe(201);
      expect(response.body.temperature).toBe(25);
    });

    it('GET /api/weather - get all weather forecasts', async () => {
      const response = await request(app)
        .get('/api/weather')
        .set('Authorization', `Bearer ${authToken}`);
      expect(response.status).toBe(200);
      expect(Array.isArray(response.body)).toBe(true);
    });

    it('GET /api/weather/latest - get latest weather forecast', async () => {
      const response = await request(app)
        .get('/api/weather/latest')
        .set('Authorization', `Bearer ${authToken}`);
      expect(response.status).toBe(200);
      expect(response.body.temperature).toBe(25);
    });
  });

  describe('Reports API', () => {
    let reportId: string;

    it('POST /api/reports - create report', async () => {
      const response = await request(app)
        .post('/api/reports')
        .set('Authorization', `Bearer ${authToken}`)
        .send({
          title: 'Test Report',
          description: 'Test report description',
          reportType: 'incident',
          location: { type: 'Point', coordinates: [-122.4, 37.78] },
        });
      expect(response.status).toBe(201);
      expect(response.body).toHaveProperty('id');
      reportId = response.body.id;
    });

    it('GET /api/reports - get all reports', async () => {
      const response = await request(app)
        .get('/api/reports')
        .set('Authorization', `Bearer ${authToken}`);
      expect(response.status).toBe(200);
      expect(Array.isArray(response.body)).toBe(true);
    });

    it('GET /api/reports/:id - get report by ID', async () => {
      const response = await request(app)
        .get(`/api/reports/${reportId}`)
        .set('Authorization', `Bearer ${authToken}`);
      expect(response.status).toBe(200);
      expect(response.body.id).toBe(reportId);
    });

    it('DELETE /api/reports/:id - delete report', async () => {
      const response = await request(app)
        .delete(`/api/reports/${reportId}`)
        .set('Authorization', `Bearer ${authToken}`);
      expect(response.status).toBe(200);
    });
  });

  describe('Stats API', () => {
    const stats = {
      affectedPopulation: 5000,
      evacuees: 1200,
      deployedResources: 5,
      activeAlerts: 3,
      rescueOperations: 2,
    };

    it('GET /api/stats - returns 404 before any statistics exist', async () => {
      const response = await request(app)
        .get('/api/stats')
        .set('Authorization', `Bearer ${authToken}`);
      expect(response.status).toBe(404);
    });

    it('POST /api/stats - create stats', async () => {
      const response = await request(app)
        .post('/api/stats')
        .set('Authorization', `Bearer ${authToken}`)
        .send(stats);
      expect(response.status).toBe(201);
      expect(response.body).toEqual(stats);
    });

    it('GET /api/stats - get stats summary', async () => {
      const response = await request(app)
        .get('/api/stats')
        .set('Authorization', `Bearer ${authToken}`);
      expect(response.status).toBe(200);
      expect(response.body).toEqual(stats);
    });
  });
});
