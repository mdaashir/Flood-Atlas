/**
 * Serializers that map Mongoose documents to the frontend API contract.
 *
 * The frontend types in `frontend/src/types/` use:
 *   - `id` instead of Mongo's `_id`
 *   - `location: { lat, lng }` instead of GeoJSON `{ type, coordinates: [lng, lat] }`
 *   - `timestamp` for the record creation time
 *
 * Returning raw Mongoose documents breaks live API mode, so every controller
 * that returns one of these entities must run it through the matching
 * serializer below.
 */

type JsonRecord = Record<string, unknown>;

const asRecord = (value: unknown): JsonRecord =>
  value !== null && typeof value === 'object' ? (value as JsonRecord) : {};

/** Mongo `_id` (or an already-serialized `id`) as a plain string. */
const toId = (doc: JsonRecord): string => {
  const raw = doc.id ?? doc._id;
  return raw === undefined || raw === null ? '' : String(raw);
};

/** Reference that may be an ObjectId, a populated document, or a string. */
const toReferenceId = (value: unknown): string | undefined => {
  if (value === undefined || value === null) {
    return undefined;
  }
  if (typeof value === 'string') {
    return value;
  }
  if (typeof value === 'number') {
    return String(value);
  }
  const record = asRecord(value);
  const raw = record.id ?? record._id;
  return raw === undefined || raw === null ? undefined : String(raw);
};

/** ISO timestamp from `createdAt`, falling back to other date-like fields. */
const toTimestamp = (doc: JsonRecord): string => {
  const candidate = doc.createdAt ?? doc.timestamp ?? doc.startDate ?? doc.date;
  if (!candidate) {
    return '';
  }
  const date = candidate instanceof Date ? candidate : new Date(String(candidate));
  return Number.isNaN(date.getTime()) ? '' : date.toISOString();
};

/** GeoJSON Point `[lng, lat]` to the frontend `{ lat, lng }` shape. */
const toCoordinates = (value: unknown): { lat: number; lng: number } | undefined => {
  const record = asRecord(value);
  const coordinates = record.coordinates;
  if (!Array.isArray(coordinates) || coordinates.length < 2) {
    return undefined;
  }
  const [lng, lat] = coordinates as [unknown, unknown];
  if (typeof lat !== 'number' || typeof lng !== 'number') {
    return undefined;
  }
  return { lat, lng };
};

export interface SerializedCoordinates {
  lat: number;
  lng: number;
}

export const serializeUser = (input: unknown) => {
  const doc = asRecord(input);
  return {
    // Read `_id` directly: a hydrated document's `id` getter is not an own property.
    id: toId(doc),
    name: doc.name,
    email: doc.email,
    role: doc.role,
    organization: doc.organization,
    phone: doc.phone,
  };
};

export const serializeInfrastructure = (input: unknown) => {
  const doc = asRecord(input);
  return {
    id: toId(doc),
    name: doc.name,
    type: doc.type,
    location: toCoordinates(doc.location),
    status: doc.status,
    capacity: doc.capacity,
    contact: doc.contact,
  };
};

export const serializeFloodRiskZone = (input: unknown) => {
  const doc = asRecord(input);
  const infrastructure = Array.isArray(doc.criticalInfrastructure)
    ? doc.criticalInfrastructure.map(serializeInfrastructure)
    : undefined;

  return {
    id: toId(doc),
    name: doc.name,
    level: doc.level,
    geometry: doc.geometry,
    affectedPopulation: doc.affectedPopulation,
    criticalInfrastructure: infrastructure,
  };
};

export const serializeResource = (input: unknown) => {
  const doc = asRecord(input);
  return {
    id: toId(doc),
    name: doc.name,
    type: doc.type,
    quantity: doc.quantity,
    location: toCoordinates(doc.location),
    status: doc.status,
    assignedTo: toReferenceId(doc.assignedTo),
    capacity: doc.capacity,
  };
};

export const serializeAlert = (input: unknown) => {
  const doc = asRecord(input);
  return {
    id: toId(doc),
    title: doc.title,
    message: doc.message,
    severity: doc.severity,
    timestamp: toTimestamp(doc),
    location: toCoordinates(doc.location),
    affectedAreas: doc.affectedAreas,
    isRead: Boolean(doc.isRead),
    acknowledged: Boolean(doc.acknowledged),
  };
};

export const serializeReport = (input: unknown) => {
  const doc = asRecord(input);
  return {
    id: toId(doc),
    title: doc.title,
    description: doc.description,
    reportType: doc.reportType,
    location: toCoordinates(doc.location),
    timestamp: toTimestamp(doc),
    submittedBy: toReferenceId(doc.submittedBy),
    status: doc.status,
    attachments: doc.attachments,
  };
};

export const serializeWeatherForecast = (input: unknown) => {
  const doc = asRecord(input);
  return {
    timestamp: toTimestamp(doc),
    temperature: doc.temperature,
    precipitation: doc.precipitation,
    windSpeed: doc.windSpeed,
    windDirection: doc.windDirection,
    humidity: doc.humidity,
    pressure: doc.pressure,
  };
};

export const serializeStats = (input: unknown) => {
  const doc = asRecord(input);
  return {
    affectedPopulation: doc.affectedPopulation,
    evacuees: doc.evacuees,
    deployedResources: doc.deployedResources,
    activeAlerts: doc.activeAlerts,
    rescueOperations: doc.rescueOperations,
  };
};
