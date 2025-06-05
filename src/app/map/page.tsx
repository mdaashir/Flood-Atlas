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
    <MainLayout>
      <div className="py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
          <h1 className="text-2xl font-semibold text-gray-900">Flood Risk Map</h1>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
          <div className="py-4">
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
              {/* Map Controls */}
              <div className="lg:col-span-1 space-y-6">
                <Card title="Map Layers">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-gray-700">Flood Risk Zones</span>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          checked={visibleLayers.floodZones}
                          onChange={() => toggleLayer('floodZones')}
                          className="sr-only peer"
                        />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                      </label>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-gray-700">Infrastructure</span>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          checked={visibleLayers.infrastructure}
                          onChange={() => toggleLayer('infrastructure')}
                          className="sr-only peer"
                        />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                      </label>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-gray-700">Resources</span>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          checked={visibleLayers.resources}
                          onChange={() => toggleLayer('resources')}
                          className="sr-only peer"
                        />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                      </label>
                    </div>
                  </div>
                </Card>

                {/* Selected Item Details */}
                {selectedItem && (
                  <Card title="Selected Item Details">
                    <div className="space-y-4">
                      <div>
                        <h3 className="text-lg font-medium text-gray-900">{selectedItem.name}</h3>
                        <p className="text-sm text-gray-500">
                          {selectedItem.type.replace(/_/g, ' ')}
                        </p>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-500">Status</span>
                        {getStatusBadge(selectedItem.status)}
                      </div>
                      {isInfrastructure(selectedItem) && (
                        <>
                          {selectedItem.capacity && (
                            <div className="flex items-center justify-between">
                              <span className="text-sm text-gray-500">Capacity</span>
                              <span className="text-sm font-medium">{selectedItem.capacity}</span>
                            </div>
                          )}
                          {selectedItem.contact && (
                            <div className="flex items-center justify-between">
                              <span className="text-sm text-gray-500">Contact</span>
                              <span className="text-sm font-medium">{selectedItem.contact}</span>
                            </div>
                          )}
                        </>
                      )}
                      {isResource(selectedItem) && (
                        <>
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-gray-500">Quantity</span>
                            <span className="text-sm font-medium">{selectedItem.quantity}</span>
                          </div>
                          {selectedItem.assignedTo && (
                            <div className="flex items-center justify-between">
                              <span className="text-sm text-gray-500">Assigned To</span>
                              <span className="text-sm font-medium">ID: {selectedItem.assignedTo}</span>
                            </div>
                          )}
                        </>
                      )}
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-500">Location</span>
                        <span className="text-sm font-medium">
                          {selectedItem.location.lat.toFixed(4)}, {selectedItem.location.lng.toFixed(4)}
                        </span>
                      </div>
                    </div>
                  </Card>
                )}

                {/* Legend */}
                <Card title="Legend">
                  <div className="space-y-3">
                    <h4 className="text-sm font-medium text-gray-700">Flood Risk Levels</h4>
                    <div className="grid grid-cols-2 gap-2">
                      <div className="flex items-center">
                        <div className="w-4 h-4 rounded mr-2 bg-blue-500"></div>
                        <span className="text-xs">Low</span>
                      </div>
                      <div className="flex items-center">
                        <div className="w-4 h-4 rounded mr-2 bg-yellow-500"></div>
                        <span className="text-xs">Medium</span>
                      </div>
                      <div className="flex items-center">
                        <div className="w-4 h-4 rounded mr-2 bg-red-500"></div>
                        <span className="text-xs">High</span>
                      </div>
                      <div className="flex items-center">
                        <div className="w-4 h-4 rounded mr-2 bg-purple-500"></div>
                        <span className="text-xs">Severe</span>
                      </div>
                    </div>

                    <h4 className="text-sm font-medium text-gray-700 mt-4">Infrastructure Status</h4>
                    <div className="grid grid-cols-2 gap-2">
                      <div className="flex items-center">
                        <div className="w-3 h-3 rounded-full border-2 border-white mr-2 bg-green-500"></div>
                        <span className="text-xs">Operational</span>
                      </div>
                      <div className="flex items-center">
                        <div className="w-3 h-3 rounded-full border-2 border-white mr-2 bg-yellow-500"></div>
                        <span className="text-xs">Partial</span>
                      </div>
                      <div className="flex items-center">
                        <div className="w-3 h-3 rounded-full border-2 border-white mr-2 bg-red-500"></div>
                        <span className="text-xs">Non-operational</span>
                      </div>
                    </div>

                    <h4 className="text-sm font-medium text-gray-700 mt-4">Resource Status</h4>
                    <div className="grid grid-cols-2 gap-2">
                      <div className="flex items-center">
                        <div className="w-3 h-3 rounded-full border-2 border-white mr-2 bg-green-500"></div>
                        <span className="text-xs">Available</span>
                      </div>
                      <div className="flex items-center">
                        <div className="w-3 h-3 rounded-full border-2 border-white mr-2 bg-blue-500"></div>
                        <span className="text-xs">In Use</span>
                      </div>
                      <div className="flex items-center">
                        <div className="w-3 h-3 rounded-full border-2 border-white mr-2 bg-yellow-500"></div>
                        <span className="text-xs">Reserved</span>
                      </div>
                      <div className="flex items-center">
                        <div className="w-3 h-3 rounded-full border-2 border-white mr-2 bg-red-500"></div>
                        <span className="text-xs">Unavailable</span>
                      </div>
                    </div>
                  </div>
                </Card>
              </div>

              {/* Map */}
              <div className="lg:col-span-3">
                <Card noPadding>
                  {isLoading ? (
                    <div className="h-[700px] w-full bg-gray-100 flex items-center justify-center">
                      <div className="text-center">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto"></div>
                        <p className="mt-4 text-gray-500">Loading map data...</p>
                      </div>
                    </div>
                  ) : (
                    <FloodMap
                      floodRiskZones={visibleLayers.floodZones ? floodRiskZones : []}
                      infrastructure={visibleLayers.infrastructure ? infrastructure : []}
                      resources={visibleLayers.resources ? resources : []}
                      height="700px"
                      onMarkerClick={handleMarkerClick}
                    />
                  )}
                </Card>
              </div>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
} 