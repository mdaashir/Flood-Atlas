import React, { useEffect, useState } from 'react';
import { MapContainer, GeoJSON, Marker, Popup, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { FloodRiskZone, CriticalInfrastructure, Resource, RiskLevel, Coordinates } from '@/types';
import { getRiskColor } from '@/lib/utils/mapUtils';
import { useTheme } from '@/lib/utils/ThemeContext';

// Fix Leaflet icon issue
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

const DefaultIcon = L.icon({
  iconUrl: icon.src,
  shadowUrl: iconShadow.src,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

L.Marker.prototype.options.icon = DefaultIcon;

// Custom icons for different infrastructure types
const createInfrastructureIcon = (type: string) => {
  const colors: Record<string, string> = {
    hospital: '#e74c3c',
    fire_station: '#e67e22',
    police_station: '#3498db',
    school: '#9b59b6',
    government_building: '#34495e',
    power_plant: '#f1c40f',
    water_treatment: '#3498db',
    bridge: '#7f8c8d',
    dam: '#2ecc71',
    other: '#95a5a6',
  };

  return L.divIcon({
    className: 'custom-div-icon',
    html: `<div style="background-color: ${colors[type] || '#95a5a6'}; width: 12px; height: 12px; border-radius: 50%; border: 2px solid white;"></div>`,
    iconSize: [12, 12],
    iconAnchor: [6, 6],
  });
};

// Custom icons for different resource types
const createResourceIcon = (type: string, status: string) => {
  const colors: Record<string, string> = {
    available: '#2ecc71',
    in_use: '#3498db',
    reserved: '#f39c12',
    unavailable: '#e74c3c',
  };

  return L.divIcon({
    className: 'custom-div-icon',
    html: `<div style="background-color: ${colors[status] || '#95a5a6'}; width: 10px; height: 10px; border-radius: 50%; border: 2px solid white;"></div>`,
    iconSize: [10, 10],
    iconAnchor: [5, 5],
  });
};

interface MapBoundsSetterProps {
  bounds?: L.LatLngBounds;
}

// Component to set map bounds
function MapBoundsSetter({ bounds }: MapBoundsSetterProps) {
  const map = useMap();
  
  useEffect(() => {
    if (bounds) {
      map.fitBounds(bounds);
    }
  }, [bounds, map]);
  
  return null;
}

interface FloodMapProps {
  floodRiskZones?: FloodRiskZone[];
  infrastructure?: CriticalInfrastructure[];
  resources?: Resource[];
  center?: Coordinates;
  zoom?: number;
  height?: string;
  onMarkerClick?: (item: CriticalInfrastructure | Resource) => void;
}

// Component to update map tiles based on theme
function MapThemeUpdater() {
  const { theme } = useTheme();
  const map = useMap();
  
  useEffect(() => {
    // Find and remove all tile layers
    map.eachLayer((layer) => {
      if (layer instanceof L.TileLayer) {
        map.removeLayer(layer);
      }
    });
    
    // Add the appropriate tile layer based on theme
    if (theme === 'dark') {
      L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
        maxZoom: 19
      }).addTo(map);
    } else {
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        maxZoom: 19
      }).addTo(map);
    }
  }, [theme, map]);
  
  return null;
}

export default function FloodMap({
  floodRiskZones = [],
  infrastructure = [],
  resources = [],
  center = { lat: 38.9, lng: -77.03 },
  zoom = 12,
  height = '600px',
  onMarkerClick,
}: FloodMapProps) {
  const [bounds, setBounds] = useState<L.LatLngBounds | undefined>(undefined);

  // Calculate bounds based on all items on the map
  useEffect(() => {
    if (floodRiskZones.length === 0 && infrastructure.length === 0 && resources.length === 0) {
      return;
    }

    const points: L.LatLng[] = [];

    // Add infrastructure points
    infrastructure.forEach(item => {
      points.push(L.latLng(item.location.lat, item.location.lng));
    });

    // Add resource points
    resources.forEach(item => {
      points.push(L.latLng(item.location.lat, item.location.lng));
    });

    // Add flood zone points (simplified)
    floodRiskZones.forEach(zone => {
      if (zone.geometry.type === 'Polygon') {
        zone.geometry.coordinates[0].forEach((coord: number[]) => {
          points.push(L.latLng(coord[1], coord[0]));
        });
      }
    });

    if (points.length > 0) {
      setBounds(L.latLngBounds(points));
    }
  }, [floodRiskZones, infrastructure, resources]);

  // Style function for GeoJSON
  const getGeoJSONStyle = (feature?: GeoJSON.Feature<GeoJSON.Geometry, Record<string, unknown>>) => {
    const riskLevel = (feature?.properties?.riskLevel as RiskLevel) ?? RiskLevel.LOW;
    const color = getRiskColor(riskLevel);
    
    return {
      fillColor: color,
      weight: 2,
      opacity: 0.7,
      color: 'white',
      dashArray: '3',
      fillOpacity: 0.5
    };
  };

  // Convert flood risk zones to GeoJSON
  const floodGeoJSON: GeoJSON.FeatureCollection<GeoJSON.Geometry, Record<string, unknown>> = {
    type: 'FeatureCollection',
    features: floodRiskZones.map(zone => ({
      type: 'Feature' as const,
      properties: {
        id: zone.id,
        riskLevel: zone.level,
        affectedPopulation: zone.affectedPopulation
      },
      geometry: zone.geometry
    }))
  };

  return (
    <div style={{ height, width: '100%' }}>
      <MapContainer
        center={[center.lat, center.lng]}
        zoom={zoom}
        style={{ height: '100%', width: '100%' }}
      >
        <MapThemeUpdater />
        
        {floodRiskZones.length > 0 && (
          <GeoJSON 
            data={floodGeoJSON} 
            style={getGeoJSONStyle}
          />
        )}

        {infrastructure.map(item => (
          <Marker
            key={`infra-${item.id}`}
            position={[item.location.lat, item.location.lng]}
            icon={createInfrastructureIcon(item.type)}
            eventHandlers={{
              click: () => onMarkerClick && onMarkerClick(item)
            }}
          >
            <Popup>
              <div>
                <h3 className="font-bold">{item.name}</h3>
                <p>Type: {item.type.replace('_', ' ')}</p>
                <p>Status: {item.status}</p>
                {item.capacity && <p>Capacity: {item.capacity}</p>}
                {item.contact && <p>Contact: {item.contact}</p>}
              </div>
            </Popup>
          </Marker>
        ))}

        {resources.map(item => (
          <Marker
            key={`resource-${item.id}`}
            position={[item.location.lat, item.location.lng]}
            icon={createResourceIcon(item.type, item.status)}
            eventHandlers={{
              click: () => onMarkerClick && onMarkerClick(item)
            }}
          >
            <Popup>
              <div>
                <h3 className="font-bold">{item.name}</h3>
                <p>Type: {item.type.replace('_', ' ')}</p>
                <p>Status: {item.status.replace('_', ' ')}</p>
                <p>Quantity: {item.quantity}</p>
              </div>
            </Popup>
          </Marker>
        ))}

        {bounds && <MapBoundsSetter bounds={bounds} />}
      </MapContainer>
    </div>
  );
} 