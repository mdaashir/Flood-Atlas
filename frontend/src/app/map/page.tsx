'use client';

import React, { useState } from 'react';
import MainLayout from '@/components/layout/MainLayout';
import FloodMap from '@/components/maps/FloodMap';
import { useFloodRiskZones, useInfrastructure, useResources } from '@/lib/hooks/useApi';
import { CriticalInfrastructure, Resource } from '@/types';

type LayerKey = 'floodZones' | 'infrastructure' | 'resources';

export default function MapPage() {
  const {
    data: floodRiskZones,
    loading: floodZonesLoading,
    error: floodZonesError,
  } = useFloodRiskZones();
  const {
    data: infrastructure,
    loading: infrastructureLoading,
    error: infrastructureError,
  } = useInfrastructure();
  const {
    data: resources,
    loading: resourcesLoading,
    error: resourcesError,
  } = useResources();

  const [selectedItem, setSelectedItem] = useState<CriticalInfrastructure | Resource | null>(null);
  const [visibleLayers, setVisibleLayers] = useState<Record<LayerKey, boolean>>({
    floodZones: true,
    infrastructure: true,
    resources: true,
  });

  const isLoading = floodZonesLoading || infrastructureLoading || resourcesLoading;
  const hasError = Boolean(floodZonesError || infrastructureError || resourcesError);

  const visibleFloodZones = visibleLayers.floodZones ? (floodRiskZones ?? []) : [];
  const visibleInfrastructure = visibleLayers.infrastructure ? (infrastructure ?? []) : [];
  const visibleResources = visibleLayers.resources ? (resources ?? []) : [];

  const isEmpty =
    !isLoading &&
    !hasError &&
    visibleFloodZones.length === 0 &&
    visibleInfrastructure.length === 0 &&
    visibleResources.length === 0;

  const handleMarkerClick = (item: CriticalInfrastructure | Resource) => {
    setSelectedItem(item);
  };

  const toggleLayer = (layer: LayerKey) => {
    setVisibleLayers(prev => ({ ...prev, [layer]: !prev[layer] }));
  };

  const layerButton = (key: LayerKey, label: string, active: boolean) => (
    <button
      key={key}
      onClick={() => toggleLayer(key)}
      className={`px-3 py-1.5 text-sm rounded border ${
        active
          ? 'bg-blue-100 text-blue-900 dark:bg-blue-900 dark:text-blue-100 border-blue-500'
          : 'bg-white text-gray-700 dark:bg-gray-800 dark:text-gray-300 border-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700'
      }`}
    >
      {label}
    </button>
  );

  return (
    <MainLayout>
      <div className="py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-4">
            <div>
              <h1 className="text-2xl font-semibold text-gray-900 dark:text-gray-100">
                Flood Risk Map
              </h1>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Inspect flood risk zones, critical infrastructure, and response resources.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {layerButton('floodZones', 'Flood Zones', visibleLayers.floodZones)}
              {layerButton('infrastructure', 'Infrastructure', visibleLayers.infrastructure)}
              {layerButton('resources', 'Resources', visibleLayers.resources)}
            </div>
          </div>

          {hasError && (
            <div
              role="alert"
              className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800 dark:border-red-400 dark:bg-red-900 dark:text-red-200"
            >
              Some map data failed to load. Check your connection or API configuration. Flood zones,
              infrastructure, or resources may be missing.
            </div>
          )}

          {isLoading ? (
            <p className="mt-4 text-sm text-gray-500 dark:text-gray-400">
              Loading map data...
            </p>
          ) : isEmpty ? (
            <p className="mt-4 text-sm text-gray-500 dark:text-gray-400">
              No map data available for the visible layers.
            </p>
          ) : null}

          <div className="mt-4" style={{ height: '500px', width: '100%' }}>
            <FloodMap
              floodRiskZones={visibleFloodZones}
              infrastructure={visibleInfrastructure}
              resources={visibleResources}
              onMarkerClick={handleMarkerClick}
            />
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
