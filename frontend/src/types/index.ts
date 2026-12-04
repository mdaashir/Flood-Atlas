// User types
export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  organization: string;
  phone?: string;
}

export enum UserRole {
  FIELD_PERSONNEL = 'field_personnel',
  COMMAND_CENTER = 'command_center',
  SENIOR_OFFICIAL = 'senior_official',
  ADMIN = 'admin',
}

// GIS and Map types
export interface Coordinates {
  lat: number;
  lng: number;
}

export interface MapBounds {
  northEast: Coordinates;
  southWest: Coordinates;
}

export interface MapLayer {
  id: string;
  name: string;
  type: 'tile' | 'vector' | 'raster' | 'geojson';
  url: string;
  visible: boolean;
  opacity: number;
  zIndex: number;
}

// Flood risk assessment types
export interface FloodRiskZone {
  id: string;
  level: RiskLevel;
  geometry: GeoJSON.Polygon | GeoJSON.MultiPolygon;
  affectedPopulation?: number;
  criticalInfrastructure?: CriticalInfrastructure[];
}

export enum RiskLevel {
  LOW = 'low',
  MEDIUM = 'medium',
  HIGH = 'high',
  SEVERE = 'severe',
}

// Resource types
export interface Resource {
  id: string;
  name: string;
  type: ResourceType;
  quantity: number;
  location: Coordinates;
  status: ResourceStatus;
  assignedTo?: string;
  capacity?: number;
}

export enum ResourceType {
  VEHICLE = 'vehicle',
  PERSONNEL = 'personnel',
  SHELTER = 'shelter',
  MEDICAL = 'medical',
  FOOD = 'food',
  WATER = 'water',
  OTHER = 'other',
}

export enum ResourceStatus {
  AVAILABLE = 'available',
  IN_USE = 'in_use',
  RESERVED = 'reserved',
  UNAVAILABLE = 'unavailable',
}

// Infrastructure types
export interface CriticalInfrastructure {
  id: string;
  name: string;
  type: InfrastructureType;
  location: Coordinates;
  status: InfrastructureStatus;
  capacity?: number;
  contact?: string;
}

export enum InfrastructureType {
  HOSPITAL = 'hospital',
  FIRE_STATION = 'fire_station',
  POLICE_STATION = 'police_station',
  SCHOOL = 'school',
  GOVERNMENT_BUILDING = 'government_building',
  POWER_PLANT = 'power_plant',
  WATER_TREATMENT = 'water_treatment',
  BRIDGE = 'bridge',
  DAM = 'dam',
  OTHER = 'other',
}

export enum InfrastructureStatus {
  OPERATIONAL = 'operational',
  PARTIALLY_OPERATIONAL = 'partially_operational',
  NON_OPERATIONAL = 'non_operational',
  UNKNOWN = 'unknown',
}

// Alert and notification types
export interface Alert {
  id: string;
  title: string;
  message: string;
  severity: AlertSeverity;
  timestamp: string;
  location?: Coordinates;
  affectedAreas?: string[];
  isRead: boolean;
  acknowledged?: boolean;
}

export enum AlertSeverity {
  INFO = 'info',
  WARNING = 'warning',
  DANGER = 'danger',
  CRITICAL = 'critical',
}

// Weather and forecast types
export interface WeatherForecast {
  timestamp: string;
  temperature: number;
  precipitation: number;
  windSpeed: number;
  windDirection: number;
  humidity: number;
  pressure: number;
}

// Dashboard and analytics types
export interface StatsSummary {
  affectedPopulation: number;
  evacuees: number;
  deployedResources: number;
  activeAlerts: number;
  rescueOperations: number;
}

// Report types
export interface Report {
  id: string;
  title: string;
  description: string;
  reportType: ReportType;
  location: Coordinates;
  timestamp: string;
  submittedBy: string;
  status: ReportStatus;
  attachments?: string[];
}

export enum ReportType {
  INCIDENT = 'incident',
  DAMAGE = 'damage',
  RESCUE_REQUEST = 'rescue_request',
  RESOURCE_REQUEST = 'resource_request',
  SITUATION_UPDATE = 'situation_update',
}

export enum ReportStatus {
  SUBMITTED = 'submitted',
  IN_PROGRESS = 'in_progress',
  RESOLVED = 'resolved',
  CLOSED = 'closed',
} 