import {
  Alert,
  AlertSeverity,
  CriticalInfrastructure,
  FloodRiskZone,
  InfrastructureStatus,
  InfrastructureType,
  Report,
  ReportStatus,
  ReportType,
  Resource,
  ResourceStatus,
  ResourceType,
  RiskLevel,
  StatsSummary,
  User,
  UserRole,
  WeatherForecast
} from '@/types';

// Helper functions to simulate API delays and failures
const simulateDelay = (ms = 500) => new Promise(resolve => setTimeout(resolve, ms));
const simulateRandomFailure = (failureRate = 0.05) => {
  if (Math.random() < failureRate) {
    throw new Error('API request failed');
  }
};

// Mock data for development

// Mock Users
export const mockUsers: User[] = [
  {
    id: '1',
    name: 'John Smith',
    email: 'john.smith@example.com',
    role: UserRole.COMMAND_CENTER,
    organization: 'Emergency Management Agency',
    phone: '+1-555-123-4567',
  },
  {
    id: '2',
    name: 'Sarah Johnson',
    email: 'sarah.johnson@example.com',
    role: UserRole.FIELD_PERSONNEL,
    organization: 'Fire Department',
    phone: '+1-555-987-6543',
  },
  {
    id: '3',
    name: 'Robert Chen',
    email: 'robert.chen@example.com',
    role: UserRole.SENIOR_OFFICIAL,
    organization: 'City Council',
    phone: '+1-555-456-7890',
  },
  {
    id: '4',
    name: 'Maria Garcia',
    email: 'maria.garcia@example.com',
    role: UserRole.ADMIN,
    organization: 'IT Department',
    phone: '+1-555-789-0123',
  },
];

// Mock Flood Risk Zones
export const mockFloodRiskZones: FloodRiskZone[] = [
  {
    id: '1',
    level: RiskLevel.HIGH,
    geometry: {
      type: 'Polygon',
      coordinates: [
        [
          [-122.4, 37.78],
          [-122.4, 37.8],
          [-122.38, 37.8],
          [-122.38, 37.78],
          [-122.4, 37.78],
        ],
      ],
    },
    affectedPopulation: 5000,
    criticalInfrastructure: [
      {
        id: '1',
        name: 'Central Hospital',
        type: InfrastructureType.HOSPITAL,
        location: { lat: 37.79, lng: -122.39 },
        status: InfrastructureStatus.OPERATIONAL,
        capacity: 500,
        contact: '+1-555-111-2222',
      },
    ],
  },
  {
    id: '2',
    level: RiskLevel.MEDIUM,
    geometry: {
      type: 'Polygon',
      coordinates: [
        [
          [-122.42, 37.75],
          [-122.42, 37.77],
          [-122.4, 37.77],
          [-122.4, 37.75],
          [-122.42, 37.75],
        ],
      ],
    },
    affectedPopulation: 3000,
  },
  {
    id: '3',
    level: RiskLevel.SEVERE,
    geometry: {
      type: 'Polygon',
      coordinates: [
        [
          [-122.38, 37.73],
          [-122.38, 37.75],
          [-122.36, 37.75],
          [-122.36, 37.73],
          [-122.38, 37.73],
        ],
      ],
    },
    affectedPopulation: 8000,
    criticalInfrastructure: [
      {
        id: '2',
        name: 'South Power Plant',
        type: InfrastructureType.POWER_PLANT,
        location: { lat: 37.74, lng: -122.37 },
        status: InfrastructureStatus.PARTIALLY_OPERATIONAL,
        contact: '+1-555-333-4444',
      },
    ],
  },
];

// Mock Critical Infrastructure
export const mockInfrastructure: CriticalInfrastructure[] = [
  {
    id: '1',
    name: 'Central Hospital',
    type: InfrastructureType.HOSPITAL,
    location: { lat: 37.79, lng: -122.39 },
    status: InfrastructureStatus.OPERATIONAL,
    capacity: 500,
    contact: '+1-555-111-2222',
  },
  {
    id: '2',
    name: 'South Power Plant',
    type: InfrastructureType.POWER_PLANT,
    location: { lat: 37.74, lng: -122.37 },
    status: InfrastructureStatus.PARTIALLY_OPERATIONAL,
    contact: '+1-555-333-4444',
  },
  {
    id: '3',
    name: 'North Bridge',
    type: InfrastructureType.BRIDGE,
    location: { lat: 37.81, lng: -122.38 },
    status: InfrastructureStatus.NON_OPERATIONAL,
    contact: '+1-555-555-6666',
  },
  {
    id: '4',
    name: 'Downtown Fire Station',
    type: InfrastructureType.FIRE_STATION,
    location: { lat: 37.78, lng: -122.41 },
    status: InfrastructureStatus.OPERATIONAL,
    contact: '+1-555-777-8888',
  },
  {
    id: '5',
    name: 'East Water Treatment Plant',
    type: InfrastructureType.WATER_TREATMENT,
    location: { lat: 37.76, lng: -122.36 },
    status: InfrastructureStatus.OPERATIONAL,
    contact: '+1-555-999-0000',
  },
];

// Mock Resources
export const mockResources: Resource[] = [
  {
    id: '1',
    name: 'Rescue Boat 1',
    type: ResourceType.VEHICLE,
    quantity: 1,
    location: { lat: 37.79, lng: -122.41 },
    status: ResourceStatus.AVAILABLE,
  },
  {
    id: '2',
    name: 'Medical Team Alpha',
    type: ResourceType.PERSONNEL,
    quantity: 5,
    location: { lat: 37.78, lng: -122.42 },
    status: ResourceStatus.IN_USE,
    assignedTo: '1',
  },
  {
    id: '3',
    name: 'Emergency Shelter - City Hall',
    type: ResourceType.SHELTER,
    quantity: 1,
    location: { lat: 37.77, lng: -122.43 },
    status: ResourceStatus.AVAILABLE,
    capacity: 200,
  },
  {
    id: '4',
    name: 'Water Pumps',
    type: ResourceType.OTHER,
    quantity: 10,
    location: { lat: 37.76, lng: -122.44 },
    status: ResourceStatus.AVAILABLE,
  },
  {
    id: '5',
    name: 'Food Supplies',
    type: ResourceType.FOOD,
    quantity: 500,
    location: { lat: 37.75, lng: -122.45 },
    status: ResourceStatus.RESERVED,
  },
];

// Mock Alerts
export const mockAlerts: Alert[] = [
  {
    id: '1',
    title: 'Flash Flood Warning',
    message: 'Flash flood warning for downtown area. Expect rapid flooding of low-lying areas.',
    severity: AlertSeverity.CRITICAL,
    timestamp: new Date(Date.now() - 1000 * 60 * 30).toISOString(), // 30 minutes ago
    location: { lat: 37.78, lng: -122.41 },
    affectedAreas: ['Downtown', 'Financial District'],
    isRead: false,
  },
  {
    id: '2',
    title: 'Road Closure',
    message: 'Main Street between 5th and 8th Avenue is closed due to flooding.',
    severity: AlertSeverity.WARNING,
    timestamp: new Date(Date.now() - 1000 * 60 * 60).toISOString(), // 1 hour ago
    location: { lat: 37.77, lng: -122.42 },
    affectedAreas: ['Downtown'],
    isRead: true,
  },
  {
    id: '3',
    title: 'Evacuation Order',
    message: 'Mandatory evacuation for Riverside neighborhood. Report to nearest shelter.',
    severity: AlertSeverity.DANGER,
    timestamp: new Date(Date.now() - 1000 * 60 * 90).toISOString(), // 1.5 hours ago
    location: { lat: 37.76, lng: -122.43 },
    affectedAreas: ['Riverside'],
    isRead: false,
  },
  {
    id: '4',
    title: 'Weather Update',
    message: 'Heavy rainfall expected to continue for next 6 hours.',
    severity: AlertSeverity.INFO,
    timestamp: new Date(Date.now() - 1000 * 60 * 120).toISOString(), // 2 hours ago
    isRead: false,
  },
  {
    id: '5',
    title: 'Power Outage',
    message: 'Power outage reported in Eastern District due to substation flooding.',
    severity: AlertSeverity.WARNING,
    timestamp: new Date(Date.now() - 1000 * 60 * 150).toISOString(), // 2.5 hours ago
    location: { lat: 37.75, lng: -122.38 },
    affectedAreas: ['Eastern District'],
    isRead: false,
  },
];

// Mock Weather Forecasts
export const mockWeatherForecasts: WeatherForecast[] = [
  {
    timestamp: new Date(Date.now()).toISOString(),
    temperature: 18,
    precipitation: 15,
    windSpeed: 20,
    windDirection: 180,
    humidity: 85,
    pressure: 1005,
  },
  {
    timestamp: new Date(Date.now() + 1000 * 60 * 60 * 3).toISOString(), // 3 hours from now
    temperature: 17,
    precipitation: 25,
    windSpeed: 25,
    windDirection: 190,
    humidity: 90,
    pressure: 1000,
  },
  {
    timestamp: new Date(Date.now() + 1000 * 60 * 60 * 6).toISOString(), // 6 hours from now
    temperature: 16,
    precipitation: 30,
    windSpeed: 30,
    windDirection: 200,
    humidity: 95,
    pressure: 995,
  },
  {
    timestamp: new Date(Date.now() + 1000 * 60 * 60 * 9).toISOString(), // 9 hours from now
    temperature: 15,
    precipitation: 20,
    windSpeed: 25,
    windDirection: 210,
    humidity: 90,
    pressure: 998,
  },
  {
    timestamp: new Date(Date.now() + 1000 * 60 * 60 * 12).toISOString(), // 12 hours from now
    temperature: 16,
    precipitation: 15,
    windSpeed: 20,
    windDirection: 200,
    humidity: 85,
    pressure: 1000,
  },
];

// Mock Reports
export const mockReports: Report[] = [
  {
    id: '1',
    title: 'Stranded Family',
    description: 'Family of 4 stranded on roof of house at 123 Main St.',
    reportType: ReportType.RESCUE_REQUEST,
    location: { lat: 37.78, lng: -122.41 },
    timestamp: new Date(Date.now() - 1000 * 60 * 45).toISOString(), // 45 minutes ago
    submittedBy: '2',
    status: ReportStatus.IN_PROGRESS,
    attachments: ['photo1.jpg'],
  },
  {
    id: '2',
    title: 'Bridge Damage',
    description: 'North Bridge showing signs of structural damage due to flooding.',
    reportType: ReportType.DAMAGE,
    location: { lat: 37.81, lng: -122.38 },
    timestamp: new Date(Date.now() - 1000 * 60 * 120).toISOString(), // 2 hours ago
    submittedBy: '2',
    status: ReportStatus.SUBMITTED,
    attachments: ['photo2.jpg', 'photo3.jpg'],
  },
  {
    id: '3',
    title: 'Water Level Rising',
    description: 'Water level at Central Park has risen 2 feet in the last hour.',
    reportType: ReportType.SITUATION_UPDATE,
    location: { lat: 37.77, lng: -122.42 },
    timestamp: new Date(Date.now() - 1000 * 60 * 60).toISOString(), // 1 hour ago
    submittedBy: '2',
    status: ReportStatus.RESOLVED,
  },
  {
    id: '4',
    title: 'Need Water Pumps',
    description: 'Basement flooding at 456 Oak St. Need water pumps urgently.',
    reportType: ReportType.RESOURCE_REQUEST,
    location: { lat: 37.76, lng: -122.43 },
    timestamp: new Date(Date.now() - 1000 * 60 * 90).toISOString(), // 1.5 hours ago
    submittedBy: '3',
    status: ReportStatus.IN_PROGRESS,
  },
  {
    id: '5',
    title: 'Gas Leak',
    description: 'Possible gas leak at 789 Pine St. due to flood damage.',
    reportType: ReportType.INCIDENT,
    location: { lat: 37.75, lng: -122.44 },
    timestamp: new Date(Date.now() - 1000 * 60 * 30).toISOString(), // 30 minutes ago
    submittedBy: '3',
    status: ReportStatus.SUBMITTED,
  },
];

// Mock Stats Summary
export const mockStatsSummary: StatsSummary = {
  affectedPopulation: 16000,
  evacuees: 3500,
  deployedResources: 45,
  activeAlerts: 8,
  rescueOperations: 12,
};

// Mock API implementation
export const mockApi = {
  // User endpoints
  async getUsers(): Promise<User[]> {
    await simulateDelay();
    simulateRandomFailure();
    return [...mockUsers];
  },

  async getUserById(id: string): Promise<User | undefined> {
    return new Promise((resolve) => {
      setTimeout(() => resolve(mockUsers.find(user => user.id === id)), 300);
    });
  },

  // Flood Risk Zones
  async getFloodRiskZones(): Promise<FloodRiskZone[]> {
    return new Promise((resolve) => {
      setTimeout(() => resolve(mockFloodRiskZones), 500);
    });
  },

  // Infrastructure
  async getInfrastructure(): Promise<CriticalInfrastructure[]> {
    return new Promise((resolve) => {
      setTimeout(() => resolve(mockInfrastructure), 400);
    });
  },

  // Resources
  async getResources(): Promise<Resource[]> {
    return new Promise((resolve) => {
      setTimeout(() => resolve(mockResources), 300);
    });
  },

  async updateResourceStatus(id: string, status: ResourceStatus): Promise<Resource | undefined> {
    return new Promise((resolve) => {
      setTimeout(() => {
        const resource = mockResources.find(r => r.id === id);
        if (resource) {
          resource.status = status;
          resolve(resource);
        } else {
          resolve(undefined);
        }
      }, 300);
    });
  },

  // Alerts
  async getAlerts(): Promise<Alert[]> {
    return new Promise((resolve) => {
      setTimeout(() => resolve(mockAlerts), 200);
    });
  },

  async markAlertAsRead(id: string): Promise<boolean> {
    return new Promise((resolve) => {
      setTimeout(() => {
        const alert = mockAlerts.find(a => a.id === id);
        if (alert) {
          alert.isRead = true;
          resolve(true);
        } else {
          resolve(false);
        }
      }, 200);
    });
  },

  async acknowledgeAlert(id: string): Promise<boolean> {
    return new Promise((resolve) => {
      setTimeout(() => {
        const alert = mockAlerts.find(a => a.id === id);
        if (alert) {
          alert.acknowledged = true;
          alert.isRead = true;
          resolve(true);
        } else {
          resolve(false);
        }
      }, 200);
    });
  },

  async deleteAlert(id: string): Promise<boolean> {
    return new Promise((resolve) => {
      setTimeout(() => {
        const index = mockAlerts.findIndex(a => a.id === id);
        if (index !== -1) {
          mockAlerts.splice(index, 1);
          resolve(true);
        } else {
          resolve(false);
        }
      }, 200);
    });
  },

  // Weather Forecasts
  async getWeatherForecasts(): Promise<WeatherForecast[]> {
    return new Promise((resolve) => {
      setTimeout(() => resolve(mockWeatherForecasts), 400);
    });
  },

  // Reports
  async getReports(): Promise<Report[]> {
    return new Promise((resolve) => {
      setTimeout(() => resolve(mockReports), 300);
    });
  },

  async createReport(report: Omit<Report, 'id' | 'timestamp' | 'status'>): Promise<Report> {
    return new Promise((resolve) => {
      setTimeout(() => {
        const newReport: Report = {
          ...report,
          id: `${mockReports.length + 1}`,
          timestamp: new Date().toISOString(),
          status: ReportStatus.SUBMITTED,
        };
        mockReports.push(newReport);
        resolve(newReport);
      }, 400);
    });
  },

  async updateReportStatus(id: string, status: ReportStatus): Promise<Report | undefined> {
    return new Promise((resolve) => {
      setTimeout(() => {
        const report = mockReports.find(r => r.id === id);
        if (report) {
          report.status = status;
          resolve(report);
        } else {
          resolve(undefined);
        }
      }, 300);
    });
  },

  // Stats Summary
  async getStatsSummary(): Promise<StatsSummary> {
    return new Promise((resolve) => {
      setTimeout(() => resolve(mockStatsSummary), 200);
    });
  },

  // Add this new method to the mockApi object
  login: async (email: string, password: string) => {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    // Check credentials (for demo purposes)
    if (email === 'admin@example.com' && password === 'password123') {
      return {
        _id: 'admin-user-id',
        name: 'Admin User',
        email: 'admin@example.com',
        role: 'admin',
        organization: 'Emergency Management Agency',
        token: 'mock-jwt-token-for-admin'
      };
    } else if (email === 'command@example.com' && password === 'password123') {
      return {
        _id: 'command-user-id',
        name: 'Command Center User',
        email: 'command@example.com',
        role: 'command_center',
        organization: 'Emergency Management Agency',
        token: 'mock-jwt-token-for-command'
      };
    } else if (email === 'field@example.com' && password === 'password123') {
      return {
        _id: 'field-user-id',
        name: 'Field Personnel',
        email: 'field@example.com',
        role: 'field_personnel',
        organization: 'Emergency Response Team',
        token: 'mock-jwt-token-for-field'
      };
    }
    
    // Throw error for invalid credentials
    throw new Error('Invalid email or password');
  },
}; 