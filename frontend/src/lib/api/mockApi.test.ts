import { mockApi } from './mockApi';

describe('mockApi', () => {
  describe('getUsers', () => {
    it('returns all mock users', async () => {
      const users = await mockApi.getUsers();
      expect(Array.isArray(users)).toBe(true);
      expect(users.length).toBeGreaterThan(0);
      expect(users[0]).toHaveProperty('id');
      expect(users[0]).toHaveProperty('name');
      expect(users[0]).toHaveProperty('email');
      expect(users[0]).toHaveProperty('role');
    });
  });

  describe('getUserById', () => {
    it('returns the user with matching id', async () => {
      const users = await mockApi.getUsers();
      const user = await mockApi.getUserById(users[0].id);
      expect(user).toBeDefined();
      expect(user!.id).toBe(users[0].id);
    });

    it('returns undefined for unknown id', async () => {
      const user = await mockApi.getUserById('nonexistent-id');
      expect(user).toBeUndefined();
    });
  });

  describe('getFloodRiskZones', () => {
    it('returns an array of flood risk zones', async () => {
      const zones = await mockApi.getFloodRiskZones();
      expect(Array.isArray(zones)).toBe(true);
      expect(zones.length).toBeGreaterThan(0);
      expect(zones[0]).toHaveProperty('id');
      expect(zones[0]).toHaveProperty('level');
      expect(zones[0]).toHaveProperty('geometry');
    });
  });

  describe('getInfrastructure', () => {
    it('returns an array of infrastructure items', async () => {
      const infra = await mockApi.getInfrastructure();
      expect(Array.isArray(infra)).toBe(true);
      expect(infra.length).toBeGreaterThan(0);
      expect(infra[0]).toHaveProperty('id');
      expect(infra[0]).toHaveProperty('name');
      expect(infra[0]).toHaveProperty('type');
      expect(infra[0]).toHaveProperty('location');
    });
  });

  describe('getResources', () => {
    it('returns an array of resources', async () => {
      const resources = await mockApi.getResources();
      expect(Array.isArray(resources)).toBe(true);
      expect(resources.length).toBeGreaterThan(0);
      expect(resources[0]).toHaveProperty('id');
      expect(resources[0]).toHaveProperty('name');
      expect(resources[0]).toHaveProperty('type');
      expect(resources[0]).toHaveProperty('location');
    });
  });

  describe('getAlerts', () => {
    it('returns an array of alerts', async () => {
      const alerts = await mockApi.getAlerts();
      expect(Array.isArray(alerts)).toBe(true);
      expect(alerts.length).toBeGreaterThan(0);
      expect(alerts[0]).toHaveProperty('id');
      expect(alerts[0]).toHaveProperty('title');
      expect(alerts[0]).toHaveProperty('message');
      expect(alerts[0]).toHaveProperty('severity');
      expect(alerts[0]).toHaveProperty('timestamp');
      expect(alerts[0]).toHaveProperty('isRead');
    });
  });

  describe('markAlertAsRead', () => {
    it('marks an alert as read', async () => {
      const alerts = await mockApi.getAlerts();
      const unreadAlert = alerts.find((a) => !a.isRead);
      if (unreadAlert) {
        const result = await mockApi.markAlertAsRead(unreadAlert.id);
        expect(result).toBe(true);
        const updated = await mockApi.getAlerts();
        const updatedAlert = updated.find((a) => a.id === unreadAlert.id);
        expect(updatedAlert!.isRead).toBe(true);
      }
    });

    it('returns false for unknown alert id', async () => {
      const result = await mockApi.markAlertAsRead('nonexistent-id');
      expect(result).toBe(false);
    });
  });

  describe('acknowledgeAlert', () => {
    it('acknowledges an alert', async () => {
      const alerts = await mockApi.getAlerts();
      const alert = alerts.find((a) => !a.acknowledged);
      if (alert) {
        const result = await mockApi.acknowledgeAlert(alert.id);
        expect(result).toBe(true);
        const updated = await mockApi.getAlerts();
        const updatedAlert = updated.find((a) => a.id === alert.id);
        expect(updatedAlert!.acknowledged).toBe(true);
        expect(updatedAlert!.isRead).toBe(true);
      }
    });

    it('returns false for unknown alert id', async () => {
      const result = await mockApi.acknowledgeAlert('nonexistent-id');
      expect(result).toBe(false);
    });
  });

  describe('deleteAlert', () => {
    it('deletes an alert', async () => {
      const alerts = await mockApi.getAlerts();
      const originalLength = alerts.length;
      const alert = alerts[0];
      const result = await mockApi.deleteAlert(alert.id);
      expect(result).toBe(true);
      const updated = await mockApi.getAlerts();
      expect(updated.find((a) => a.id === alert.id)).toBeUndefined();
      expect(updated.length).toBe(originalLength - 1);
    });

    it('returns false for unknown alert id', async () => {
      const result = await mockApi.deleteAlert('nonexistent-id');
      expect(result).toBe(false);
    });
  });

  describe('getWeatherForecasts', () => {
    it('returns an array of weather forecasts', async () => {
      const forecasts = await mockApi.getWeatherForecasts();
      expect(Array.isArray(forecasts)).toBe(true);
      expect(forecasts.length).toBeGreaterThan(0);
      expect(forecasts[0]).toHaveProperty('timestamp');
      expect(forecasts[0]).toHaveProperty('temperature');
      expect(forecasts[0]).toHaveProperty('humidity');
    });
  });

  describe('getReports', () => {
    it('returns an array of reports', async () => {
      const reports = await mockApi.getReports();
      expect(Array.isArray(reports)).toBe(true);
      expect(reports.length).toBeGreaterThan(0);
      expect(reports[0]).toHaveProperty('id');
      expect(reports[0]).toHaveProperty('title');
      expect(reports[0]).toHaveProperty('reportType');
      expect(reports[0]).toHaveProperty('status');
    });
  });

  describe('getStatsSummary', () => {
    it('returns stats summary', async () => {
      const stats = await mockApi.getStatsSummary();
      expect(stats).toHaveProperty('activeAlerts');
      expect(stats).toHaveProperty('affectedPopulation');
      expect(stats).toHaveProperty('deployedResources');
      expect(stats).toHaveProperty('rescueOperations');
    });
  });
});
