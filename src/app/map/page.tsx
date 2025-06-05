'use client';

import React, { useState } from 'react';
import MainLayout from '@/components/layout/MainLayout';
import FloodMap from '@/components/maps/FloodMap';
import { useFloodRiskZones, useInfrastructure, useResources } from '@/lib/hooks/useApi';
import { CriticalInfrastructure, Resource, InfrastructureType, ResourceType } from '@/types';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import { formatDate } from '@/lib/utils/formatters';

export default function MapPage() {
  const { data: floodRiskZones, loading: floodZonesLoading } = useFloodRiskZones();
  const { data: infrastructure, loading: infrastructureLoading } = useInfrastructure();
  const { data: resources, loading: resourcesLoading } = useResources();
  const [selectedItem, setSelectedItem] = useState<CriticalInfrastructure | Resource | null>(null);
  const [visibleLayers, setVisibleLayers] = useState({
    floodZones: true,
    infrastructure: true,
    resources: true,
  });

  const handleMarkerClick = (item: CriticalInfrastructure | Resource) => {
    setSelectedItem(item);
  };

  const toggleLayer = (layer: keyof typeof visibleLayers) => {
    setVisibleLayers((prev) => ({
      ...prev,
      [layer]: !prev[layer],
    }));
  };

  const getStatusBadge = (status: string) => {
    switch (status.toLowerCase()) {
      case 'operational':
        return <Badge variant="success">Operational</Badge>;
      case 'partially_operational':
        return <Badge variant="warning">Partially Operational</Badge>;
      case 'non_operational':
        return <Badge variant="danger">Non-Operational</Badge>;
      case 'available':
        return <Badge variant="success">Available</Badge>;
      case 'in_use':
        return <Badge variant="info">In Use</Badge>;
      case 'reserved':
        return <Badge variant="warning">Reserved</Badge>;
      case 'unavailable':
        return <Badge variant="danger">Unavailable</Badge>;
      default:
        return <Badge>{status}</Badge>;
    }
  };

  const isInfrastructure = (item: any): item is CriticalInfrastructure => {
    return 'type' in item && Object.values(InfrastructureType).includes(item.type as InfrastructureType);
  };

  const isResource = (item: any): item is Resource => {
    return 'type' in item && Object.values(ResourceType).includes(item.type as ResourceType);
  };

  const isLoading = floodZonesLoading || infrastructureLoading || resourcesLoading;

  return (
    <div className="py-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        <div className="flex justify-between items-center mb-4">
          <h1 className="text-2xl font-semibold text-gray-900 dark:text-gray-100">Flood Risk Map</h1>
          <div className="flex space-x-2">
            {/* Controls */}
          </div>
        </div>
        
        {/* Rest of the content */}
      </div>
    </div>
  );
} 