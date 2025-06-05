// User roles
export enum UserRole {
  FIELD_PERSONNEL = 'field_personnel',
  COMMAND_CENTER = 'command_center',
  SENIOR_OFFICIAL = 'senior_official',
  ADMIN = 'admin',
}

// Risk levels for flood zones
export enum RiskLevel {
  LOW = 'low',
  MEDIUM = 'medium',
  HIGH = 'high',
  SEVERE = 'severe',
}

// Resource types
export enum ResourceType {
  VEHICLE = 'vehicle',
  PERSONNEL = 'personnel',
  SHELTER = 'shelter',
  MEDICAL = 'medical',
  FOOD = 'food',
  WATER = 'water',
  OTHER = 'other',
}

// Resource status
export enum ResourceStatus {
  AVAILABLE = 'available',
  IN_USE = 'in_use',
  RESERVED = 'reserved',
  UNAVAILABLE = 'unavailable',
}

// Infrastructure types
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

// Infrastructure status
export enum InfrastructureStatus {
  OPERATIONAL = 'operational',
  PARTIALLY_OPERATIONAL = 'partially_operational',
  NON_OPERATIONAL = 'non_operational',
  UNKNOWN = 'unknown',
}

// Alert severity
export enum AlertSeverity {
  INFO = 'info',
  WARNING = 'warning',
  DANGER = 'danger',
  CRITICAL = 'critical',
}

// Report types
export enum ReportType {
  INCIDENT = 'incident',
  DAMAGE = 'damage',
  RESCUE_REQUEST = 'rescue_request',
  RESOURCE_REQUEST = 'resource_request',
  SITUATION_UPDATE = 'situation_update',
}

// Report status
export enum ReportStatus {
  SUBMITTED = 'submitted',
  IN_PROGRESS = 'in_progress',
  RESOLVED = 'resolved',
  CLOSED = 'closed',
} 