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

// Mock data for development

// Mock Users
export const mockUsers: User[] = [
  {
    id: '1',
    name: 'John Doe',
    email: 'john.doe@emergency.gov',
    role: UserRole.FIELD_PERSONNEL,
    organization: 'Emergency Services',
    phone: '555-123-4567',
  },
  {
    id: '2',
    name: 'Jane Smith',
    email: 'jane.smith@emergency.gov',
    role: UserRole.COMMAND_CENTER,
    organization: 'Emergency Management Center',
    phone: '555-765-4321',
  },
  {
    id: '3',
    name: 'Robert Johnson',
    email: 'robert.johnson@district.gov',
    role: UserRole.SENIOR_OFFICIAL,
    organization: 'District Government',
    phone: '555-987-6543',
  },
];

// Mock Flood Risk Zones
export const mockFloodRiskZones: FloodRiskZone[] = [
  {
    id: '1',
    level: RiskLevel.LOW,
    geometry: {
      type: 'Polygon',
      coordinates: [
        [
          [-77.03, 38.91],
          [-77.01, 38.91],
          [-77.01, 38.89],
          [-77.03, 38.89],
          [-77.03, 38.91],
        ],
      ],
    } as any,
    affectedPopulation: 1200,
  },
  {
    id: '2',
    level: RiskLevel.MEDIUM,
    geometry: {
      type: 'Polygon',
      coordinates: [
        [
          [-77.05, 38.93],
          [-77.03, 38.93],
          [-77.03, 38.91],
          [-77.05, 38.91],
          [-77.05, 38.93],
        ],
      ],
    } as any,
    affectedPopulation: 2500,
  },
  {
    id: '3',
    level: RiskLevel.HIGH,
    geometry: {
      type: 'Polygon',
      coordinates: [
        [
          [-77.01, 38.89],
          [-76.99, 38.89],
          [-76.99, 38.87],
          [-77.01, 38.87],
          [-77.01, 38.89],
        ],
      ],
    } as any,
    affectedPopulation: 3800,
  },
  {
    id: '4',
    level: RiskLevel.SEVERE,
    geometry: {
      type: 'Polygon',
      coordinates: [
        [
          [-77.07, 38.95],
          [-77.05, 38.95],
          [-77.05, 38.93],
          [-77.07, 38.93],
          [-77.07, 38.95],
        ],
      ],
    } as any,
    affectedPopulation: 5200,
  },
];

// Mock Critical Infrastructure
export const mockInfrastructure: CriticalInfrastructure[] = [
  {
    id: '1',
    name: 'District General Hospital',
    type: InfrastructureType.HOSPITAL,
    location: { lat: 38.9, lng: -77.02 },
    status: InfrastructureStatus.OPERATIONAL,
    capacity: 500,
    contact: '555-111-2222',
  },
  {
    id: '2',
    name: 'Central Fire Station',
    type: InfrastructureType.FIRE_STATION,
    location: { lat: 38.92, lng: -77.04 },
    status: InfrastructureStatus.OPERATIONAL,
    contact: '555-222-3333',
  },
  {
    id: '3',
    name: 'East Bridge',
    type: InfrastructureType.BRIDGE,
    location: { lat: 38.88, lng: -77.0 },
    status: InfrastructureStatus.PARTIALLY_OPERATIONAL,
    contact: '555-333-4444',
  },
  {
    id: '4',
    name: 'North Water Treatment Plant',
    type: InfrastructureType.WATER_TREATMENT,
    location: { lat: 38.94, lng: -77.06 },
    status: InfrastructureStatus.NON_OPERATIONAL,
    capacity: 10000,
    contact: '555-444-5555',
  },
];

// Mock Resources
export const mockResources: Resource[] = [
  {
    id: '1',
    name: 'Emergency Response Vehicle 1',
    type: ResourceType.VEHICLE,
    quantity: 1,
    location: { lat: 38.91, lng: -77.03 },
    status: ResourceStatus.AVAILABLE,
  },
  {
    id: '2',
    name: 'Medical Team Alpha',
    type: ResourceType.PERSONNEL,
    quantity: 5,
    location: { lat: 38.9, lng: -77.02 },
    status: ResourceStatus.IN_USE,
    assignedTo: '1',
  },
  {
    id: '3',
    name: 'Community Center Shelter',
    type: ResourceType.SHELTER,
    quantity: 1,
    location: { lat: 38.89, lng: -77.01 },
    status: ResourceStatus.AVAILABLE,
    assignedTo: '3',
  },
  {
    id: '4',
    name: 'Emergency Food Supplies',
    type: ResourceType.FOOD,
    quantity: 500,
    location: { lat: 38.92, lng: -77.04 },
    status: ResourceStatus.RESERVED,
  },
  {
    id: '5',
    name: 'Water Tanker',
    type: ResourceType.WATER,
    quantity: 1,
    location: { lat: 38.93, lng: -77.05 },
    status: ResourceStatus.AVAILABLE,
  },
];

// Mock Alerts
export const mockAlerts: Alert[] = [
  {
    id: '1',
    title: 'Flash Flood Warning',
    message: 'Flash flood warning issued for the eastern district. Expect rapid flooding of low-lying areas.',
    severity: AlertSeverity.CRITICAL,
    timestamp: new Date(Date.now() - 1000 * 60 * 30).toISOString(), // 30 minutes ago
    location: { lat: 38.88, lng: -77.0 },
    affectedAreas: ['East District', 'Riverside'],
    isRead: false,
  },
  {
    id: '2',
    title: 'Road Closure',
    message: 'Main Street between 5th and 8th Avenue is closed due to flooding.',
    severity: AlertSeverity.WARNING,
    timestamp: new Date(Date.now() - 1000 * 60 * 60).toISOString(), // 1 hour ago
    location: { lat: 38.9, lng: -77.03 },
    affectedAreas: ['Downtown', 'Central District'],
    isRead: true,
  },
  {
    id: '3',
    title: 'Shelter Opening',
    message: 'New emergency shelter opening at North High School. Capacity for 200 people.',
    severity: AlertSeverity.INFO,
    timestamp: new Date(Date.now() - 1000 * 60 * 90).toISOString(), // 1.5 hours ago
    location: { lat: 38.93, lng: -77.05 },
    affectedAreas: ['North District'],
    isRead: false,
  },
  {
    id: '4',
    title: 'Dam Overflow Risk',
    message: 'Increasing risk of overflow at Central Reservoir Dam. Evacuation may be necessary in the next 24 hours.',
    severity: AlertSeverity.DANGER,
    timestamp: new Date(Date.now() - 1000 * 60 * 120).toISOString(), // 2 hours ago
    location: { lat: 38.94, lng: -77.06 },
    affectedAreas: ['North District', 'Lakeside'],
    isRead: false,
  },
];

// Mock Weather Forecasts
export const mockWeatherForecasts: WeatherForecast[] = [
  {
    timestamp: new Date(Date.now()).toISOString(),
    temperature: 18,
    precipitation: 75,
    windSpeed: 15,
    windDirection: 180,
    humidity: 85,
    pressure: 1005,
  },
  {
    timestamp: new Date(Date.now() + 1000 * 60 * 60 * 3).toISOString(), // 3 hours from now
    temperature: 17,
    precipitation: 80,
    windSpeed: 18,
    windDirection: 190,
    humidity: 90,
    pressure: 1003,
  },
  {
    timestamp: new Date(Date.now() + 1000 * 60 * 60 * 6).toISOString(), // 6 hours from now
    temperature: 16,
    precipitation: 90,
    windSpeed: 20,
    windDirection: 200,
    humidity: 95,
    pressure: 1000,
  },
  {
    timestamp: new Date(Date.now() + 1000 * 60 * 60 * 9).toISOString(), // 9 hours from now
    temperature: 15,
    precipitation: 85,
    windSpeed: 22,
    windDirection: 210,
    humidity: 90,
    pressure: 998,
  },
  {
    timestamp: new Date(Date.now() + 1000 * 60 * 60 * 12).toISOString(), // 12 hours from now
    temperature: 14,
    precipitation: 70,
    windSpeed: 20,
    windDirection: 220,
    humidity: 85,
    pressure: 1000,
  },
];

// Mock Reports
export const mockReports: Report[] = [
  {
    id: '1',
    title: 'Flooding on Main Street',
    description: 'Water level is rising rapidly on Main Street between 5th and 8th Avenue. Several cars stranded.',
    reportType: ReportType.INCIDENT,
    location: { lat: 38.9, lng: -77.03 },
    timestamp: new Date(Date.now() - 1000 * 60 * 45).toISOString(), // 45 minutes ago
    submittedBy: '1',
    status: ReportStatus.IN_PROGRESS,
    attachments: ['flood_main_st.jpg'],
  },
  {
    id: '2',
    title: 'Bridge Structural Damage',
    description: 'East Bridge showing signs of structural damage due to heavy water flow. Recommend immediate inspection.',
    reportType: ReportType.DAMAGE,
    location: { lat: 38.88, lng: -77.0 },
    timestamp: new Date(Date.now() - 1000 * 60 * 90).toISOString(), // 1.5 hours ago
    submittedBy: '1',
    status: ReportStatus.SUBMITTED,
    attachments: ['bridge_damage.jpg', 'bridge_closeup.jpg'],
  },
  {
    id: '3',
    title: 'Family Trapped in House',
    description: 'Family of 4 trapped in house at 123 Oak Street due to rising water. Need immediate rescue.',
    reportType: ReportType.RESCUE_REQUEST,
    location: { lat: 38.89, lng: -77.01 },
    timestamp: new Date(Date.now() - 1000 * 60 * 20).toISOString(), // 20 minutes ago
    submittedBy: '2',
    status: ReportStatus.IN_PROGRESS,
  },
  {
    id: '4',
    title: 'Additional Sandbags Needed',
    description: 'North District needs additional sandbags to reinforce flood barriers. Current supply running low.',
    reportType: ReportType.RESOURCE_REQUEST,
    location: { lat: 38.93, lng: -77.05 },
    timestamp: new Date(Date.now() - 1000 * 60 * 60).toISOString(), // 1 hour ago
    submittedBy: '2',
    status: ReportStatus.RESOLVED,
  },
  {
    id: '5',
    title: 'Water Receding in South District',
    description: 'Water levels beginning to recede in South District. Roads still impassable but improvement noted.',
    reportType: ReportType.SITUATION_UPDATE,
    location: { lat: 38.87, lng: -77.02 },
    timestamp: new Date(Date.now() - 1000 * 60 * 30).toISOString(), // 30 minutes ago
    submittedBy: '1',
    status: ReportStatus.CLOSED,
    attachments: ['south_district_update.jpg'],
  },
];

// Mock Stats Summary
export const mockStatsSummary: StatsSummary = {
  affectedPopulation: 12700,
  evacuees: 3200,
  deployedResources: 45,
  activeAlerts: 8,
  rescueOperations: 12,
};

// Mock API service
class MockApiService {
  // Users
  async getUsers(): Promise<User[]> {
    return new Promise((resolve) => {
      setTimeout(() => resolve(mockUsers), 300);
    });
  }

  async getUserById(id: string): Promise<User | undefined> {
    return new Promise((resolve) => {
      setTimeout(() => resolve(mockUsers.find(user => user.id === id)), 300);
    });
  }

  // Flood Risk Zones
  async getFloodRiskZones(): Promise<FloodRiskZone[]> {
    return new Promise((resolve) => {
      setTimeout(() => resolve(mockFloodRiskZones), 500);
    });
  }

  // Infrastructure
  async getInfrastructure(): Promise<CriticalInfrastructure[]> {
    return new Promise((resolve) => {
      setTimeout(() => resolve(mockInfrastructure), 400);
    });
  }

  // Resources
  async getResources(): Promise<Resource[]> {
    return new Promise((resolve) => {
      setTimeout(() => resolve(mockResources), 300);
    });
  }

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
  }

  // Alerts
  async getAlerts(): Promise<Alert[]> {
    return new Promise((resolve) => {
      setTimeout(() => resolve(mockAlerts), 200);
    });
  }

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
  }

  // Weather Forecasts
  async getWeatherForecasts(): Promise<WeatherForecast[]> {
    return new Promise((resolve) => {
      setTimeout(() => resolve(mockWeatherForecasts), 400);
    });
  }

  // Reports
  async getReports(): Promise<Report[]> {
    return new Promise((resolve) => {
      setTimeout(() => resolve(mockReports), 300);
    });
  }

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
  }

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
  }

  // Stats Summary
  async getStatsSummary(): Promise<StatsSummary> {
    return new Promise((resolve) => {
      setTimeout(() => resolve(mockStatsSummary), 200);
    });
  }
}

export const mockApi = new MockApiService(); 