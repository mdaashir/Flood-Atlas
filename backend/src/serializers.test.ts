import {
  serializeAlert,
  serializeReport,
  serializeResource,
  serializeInfrastructure,
  serializeFloodRiskZone,
  serializeWeatherForecast,
  serializeStats,
  serializeUser,
} from './utils/serializers';

const oid = '507f1f77bcf86cd799439011';
const createdAt = new Date('2026-01-02T03:04:05.000Z');

describe('API payload serializers', () => {
  it('maps a user to the frontend contract without the password', () => {
    const user = {
      name: 'Admin User',
      email: 'admin@example.com',
      role: 'admin',
      organization: 'Emergency Management Agency',
    };

    expect(serializeUser({ _id: oid, password: 'hash', ...user })).toStrictEqual({
      id: oid,
      ...user,
      phone: undefined,
    });
  });

  it('maps an alert to the frontend contract', () => {
    const result = serializeAlert({
      _id: oid,
      title: 'Flash Flood',
      message: 'Move to higher ground',
      severity: 'critical',
      location: { type: 'Point', coordinates: [-122.41, 37.78] },
      affectedAreas: ['Downtown'],
      isRead: false,
      acknowledged: true,
      createdAt,
    });

    expect(result).toEqual({
      id: oid,
      title: 'Flash Flood',
      message: 'Move to higher ground',
      severity: 'critical',
      timestamp: '2026-01-02T03:04:05.000Z',
      location: { lat: 37.78, lng: -122.41 },
      affectedAreas: ['Downtown'],
      isRead: false,
      acknowledged: true,
    });
  });

  it('maps a report to the frontend contract', () => {
    const result = serializeReport({
      _id: oid,
      title: 'Bridge damage',
      description: 'Crack in support',
      reportType: 'damage',
      location: { type: 'Point', coordinates: [-122.4, 37.7] },
      status: 'submitted',
      submittedBy: { _id: '507f1f77bcf86cd799439012', name: 'Field User' },
      attachments: ['photo.jpg'],
      createdAt,
    });

    expect(result).toEqual({
      id: oid,
      title: 'Bridge damage',
      description: 'Crack in support',
      reportType: 'damage',
      location: { lat: 37.7, lng: -122.4 },
      timestamp: '2026-01-02T03:04:05.000Z',
      submittedBy: '507f1f77bcf86cd799439012',
      status: 'submitted',
      attachments: ['photo.jpg'],
    });
  });

  it('maps a resource to the frontend contract', () => {
    const result = serializeResource({
      _id: oid,
      name: 'Rescue Boat',
      type: 'vehicle',
      quantity: 3,
      location: { type: 'Point', coordinates: [-122.39, 37.79] },
      status: 'available',
      assignedTo: oid,
      capacity: 8,
    });

    expect(result).toEqual({
      id: oid,
      name: 'Rescue Boat',
      type: 'vehicle',
      quantity: 3,
      location: { lat: 37.79, lng: -122.39 },
      status: 'available',
      assignedTo: oid,
      capacity: 8,
    });
  });

  it('maps infrastructure to the frontend contract', () => {
    const result = serializeInfrastructure({
      _id: oid,
      name: 'Central Hospital',
      type: 'hospital',
      location: { type: 'Point', coordinates: [-122.39, 37.79] },
      status: 'operational',
      capacity: 500,
      contact: '+1-555-111-2222',
    });

    expect(result).toEqual({
      id: oid,
      name: 'Central Hospital',
      type: 'hospital',
      location: { lat: 37.79, lng: -122.39 },
      status: 'operational',
      capacity: 500,
      contact: '+1-555-111-2222',
    });
  });

  it('maps a flood risk zone and its infrastructure to the frontend contract', () => {
    const geometry = {
      type: 'Polygon',
      coordinates: [[[-122.4, 37.78], [-122.4, 37.8], [-122.38, 37.78], [-122.4, 37.78]]],
    };

    const result = serializeFloodRiskZone({
      _id: oid,
      name: 'Zone A',
      level: 'high',
      geometry,
      affectedPopulation: 5000,
      criticalInfrastructure: [
        {
          _id: '507f1f77bcf86cd799439013',
          name: 'Central Hospital',
          type: 'hospital',
          location: { type: 'Point', coordinates: [-122.39, 37.79] },
          status: 'operational',
        },
      ],
    });

    expect(result.id).toBe(oid);
    expect(result.level).toBe('high');
    expect(result.geometry).toEqual(geometry);
    expect(result.criticalInfrastructure?.[0]).toMatchObject({
      id: '507f1f77bcf86cd799439013',
      location: { lat: 37.79, lng: -122.39 },
    });
  });

  it('maps a weather forecast to the frontend contract', () => {
    const result = serializeWeatherForecast({
      _id: oid,
      timestamp: createdAt,
      temperature: 18,
      precipitation: 2.5,
      windSpeed: 14,
      windDirection: 180,
      humidity: 80,
      pressure: 1012,
    });

    expect(result).toEqual({
      timestamp: '2026-01-02T03:04:05.000Z',
      temperature: 18,
      precipitation: 2.5,
      windSpeed: 14,
      windDirection: 180,
      humidity: 80,
      pressure: 1012,
    });
  });

  it('maps statistics to the frontend contract', () => {
    const result = serializeStats({
      _id: oid,
      affectedPopulation: 1200,
      evacuees: 300,
      deployedResources: 12,
      activeAlerts: 4,
      rescueOperations: 2,
      date: createdAt,
    });

    expect(result).toEqual({
      affectedPopulation: 1200,
      evacuees: 300,
      deployedResources: 12,
      activeAlerts: 4,
      rescueOperations: 2,
    });
  });

  it('keeps the frontend-safe shape when location or dates are missing', () => {
    const alert = serializeAlert({ _id: oid, title: 'No location', message: 'm', severity: 'info', isRead: false });

    expect(alert.location).toBeUndefined();
    expect(alert.timestamp).toBe('');
    expect(alert.id).toBe(oid);
  });

  it('accepts an already-serialized id', () => {
    const result = serializeResource({ id: 'abc', name: 'Boat', type: 'vehicle', quantity: 1, status: 'available' });

    expect(result.id).toBe('abc');
    expect(result.location).toBeUndefined();
  });
});
