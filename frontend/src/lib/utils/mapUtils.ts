import { Coordinates, MapBounds } from '@/types';

/**
 * Calculate the center point between two coordinates
 */
export function calculateCenter(coord1: Coordinates, coord2: Coordinates): Coordinates {
  return {
    lat: (coord1.lat + coord2.lat) / 2,
    lng: (coord1.lng + coord2.lng) / 2,
  };
}

/**
 * Calculate the distance between two coordinates in kilometers
 */
export function calculateDistance(coord1: Coordinates, coord2: Coordinates): number {
  const R = 6371; // Earth radius in kilometers
  const dLat = toRadians(coord2.lat - coord1.lat);
  const dLng = toRadians(coord2.lng - coord1.lng);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRadians(coord1.lat)) * Math.cos(toRadians(coord2.lat)) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

/**
 * Convert degrees to radians
 */
function toRadians(degrees: number): number {
  return degrees * (Math.PI / 180);
}

/**
 * Check if a coordinate is within the given bounds
 */
export function isWithinBounds(coord: Coordinates, bounds: MapBounds): boolean {
  return (
    coord.lat <= bounds.northEast.lat &&
    coord.lat >= bounds.southWest.lat &&
    coord.lng <= bounds.northEast.lng &&
    coord.lng >= bounds.southWest.lng
  );
}

/**
 * Get the bounding box from a set of coordinates
 */
export function getBoundsFromCoordinates(coordinates: Coordinates[]): MapBounds | null {
  if (!coordinates.length) return null;

  let minLat = coordinates[0].lat;
  let maxLat = coordinates[0].lat;
  let minLng = coordinates[0].lng;
  let maxLng = coordinates[0].lng;

  coordinates.forEach((coord) => {
    minLat = Math.min(minLat, coord.lat);
    maxLat = Math.max(maxLat, coord.lat);
    minLng = Math.min(minLng, coord.lng);
    maxLng = Math.max(maxLng, coord.lng);
  });

  return {
    southWest: { lat: minLat, lng: minLng },
    northEast: { lat: maxLat, lng: maxLng },
  };
}

/**
 * Format coordinates for display
 */
export function formatCoordinates(coord: Coordinates): string {
  return `${coord.lat.toFixed(6)}, ${coord.lng.toFixed(6)}`;
}

/**
 * Generate a color based on risk level
 */
export function getRiskColor(riskLevel: string): string {
  switch (riskLevel.toLowerCase()) {
    case 'low':
      return '#3498db'; // Blue
    case 'medium':
      return '#f39c12'; // Orange
    case 'high':
      return '#e74c3c'; // Red
    case 'severe':
      return '#8e44ad'; // Purple
    default:
      return '#95a5a6'; // Gray
  }
}

/**
 * Convert GeoJSON to simplified format for rendering
 */
export function simplifyGeoJSON(geojson: GeoJSON.GeoJsonObject): GeoJSON.GeoJsonObject {
  // Implementation would depend on the specific needs
  // This is a placeholder for a function that would reduce the complexity of GeoJSON
  // for faster rendering on the client side
  return geojson;
} 