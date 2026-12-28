'use client';

import React, { useState } from 'react';
import { useResources, useUpdateResourceStatus } from '@/lib/hooks/useApi';
import { Resource, ResourceStatus, ResourceType } from '@/types';
import Badge from '@/components/ui/Badge';
import { 
  FunnelIcon, 
  MagnifyingGlassIcon,
  MapPinIcon,
  TruckIcon,
  UserGroupIcon,
  HomeIcon,
  HeartIcon,
  ShoppingBagIcon,
  BeakerIcon,
  QuestionMarkCircleIcon
} from '@heroicons/react/24/outline';
import { formatCoordinates } from '@/lib/utils/mapUtils';

export default function ResourcesPage() {
  const { data: resources, loading: resourcesLoading, error: resourcesError, refresh: refreshResources } = useResources();
  const { execute: updateResourceStatus, loading: updateLoading } = useUpdateResourceStatus();
  const [filter, setFilter] = useState<ResourceType | 'all'>('all');
  const [statusFilter, setStatusFilter] = useState<ResourceStatus | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const handleStatusChange = async (id: string, newStatus: ResourceStatus) => {
    await updateResourceStatus(id, newStatus);
    refreshResources();
  };

  const getResourceTypeIcon = (type: ResourceType) => {
    switch (type) {
      case ResourceType.VEHICLE:
        return <TruckIcon className="h-5 w-5 text-blue-500" />;
      case ResourceType.PERSONNEL:
        return <UserGroupIcon className="h-5 w-5 text-green-500" />;
      case ResourceType.SHELTER:
        return <HomeIcon className="h-5 w-5 text-purple-500" />;
      case ResourceType.MEDICAL:
        return <HeartIcon className="h-5 w-5 text-red-500" />;
      case ResourceType.FOOD:
        return <ShoppingBagIcon className="h-5 w-5 text-yellow-500" />;
      case ResourceType.WATER:
        return <BeakerIcon className="h-5 w-5 text-blue-300" />;
      default:
        return <QuestionMarkCircleIcon className="h-5 w-5 text-gray-500" />;
    }
  };

  const getStatusBadge = (status: ResourceStatus) => {
    switch (status) {
      case ResourceStatus.AVAILABLE:
        return <Badge variant="success">Available</Badge>;
      case ResourceStatus.IN_USE:
        return <Badge variant="info">In Use</Badge>;
      case ResourceStatus.RESERVED:
        return <Badge variant="warning">Reserved</Badge>;
      case ResourceStatus.UNAVAILABLE:
        return <Badge variant="danger">Unavailable</Badge>;
      default:
        return <Badge>Unknown</Badge>;
    }
  };

  const filteredResources = resources
    ? resources
        .filter(resource => filter === 'all' || resource.type === filter)
        .filter(resource => statusFilter === 'all' || resource.status === statusFilter)
        .filter(resource => 
          searchQuery === '' || 
          resource.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
          resource.type.toLowerCase().includes(searchQuery.toLowerCase())
        )
    : [];

  return (
    <div className="py-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        <h1 className="text-2xl font-semibold text-gray-900 dark:text-gray-100">Resources</h1>
      </div>
      {resourcesError && (
        <div
          role="alert"
          className="mb-4 rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800 dark:border-red-400 dark:bg-red-900 dark:text-red-200"
        >
          Failed to load resources. Check your connection or API configuration.
          <button
            onClick={() => refreshResources()}
            className="ml-4 text-sm text-blue-600 hover:text-blue-800 dark:text-blue-400"
          >
            Retry
          </button>
        </div>
      )}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        <div className="py-4">
          {/* Search and Filters */}
          <div className="mb-6 grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <MagnifyingGlassIcon className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                placeholder="Search resources..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <div className="flex items-center">
              <FunnelIcon className="h-5 w-5 text-gray-400 mr-2" />
              <select
                className="block w-full pl-3 pr-10 py-2 border border-gray-300 rounded-md leading-5 bg-white focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                value={filter}
                onChange={(e) => setFilter(e.target.value as ResourceType | 'all')}
              >
                <option value="all">All Types</option>
                <option value={ResourceType.VEHICLE}>Vehicles</option>
                <option value={ResourceType.PERSONNEL}>Personnel</option>
                <option value={ResourceType.SHELTER}>Shelters</option>
                <option value={ResourceType.MEDICAL}>Medical</option>
                <option value={ResourceType.FOOD}>Food</option>
                <option value={ResourceType.WATER}>Water</option>
                <option value={ResourceType.OTHER}>Other</option>
              </select>
            </div>
            <div className="flex items-center">
              <FunnelIcon className="h-5 w-5 text-gray-400 mr-2" />
              <select
                className="block w-full pl-3 pr-10 py-2 border border-gray-300 rounded-md leading-5 bg-white focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value as ResourceStatus | 'all')}
              >
                <option value="all">All Statuses</option>
                <option value={ResourceStatus.AVAILABLE}>Available</option>
                <option value={ResourceStatus.IN_USE}>In Use</option>
                <option value={ResourceStatus.RESERVED}>Reserved</option>
                <option value={ResourceStatus.UNAVAILABLE}>Unavailable</option>
              </select>
            </div>
          </div>

          {/* Resources List */}
          <div className="bg-white dark:bg-gray-800 shadow overflow-hidden sm:rounded-md">
            <ul className="divide-y divide-gray-200 dark:divide-gray-700">
              {resourcesLoading ? (
                Array.from({ length: 5 }).map((_, i) => (
                  <li key={i} className="px-4 py-4 sm:px-6">
                    <div className="animate-pulse flex items-center justify-between">
                      <div className="flex items-center">
                        <div className="bg-gray-200 dark:bg-gray-700 h-10 w-10 rounded-full"></div>
                        <div className="ml-4">
                          <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-40"></div>
                          <div className="mt-2 h-3 bg-gray-200 dark:bg-gray-700 rounded w-24"></div>
                        </div>
                      </div>
                      <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded w-24"></div>
                    </div>
                  </li>
                ))
              ) : resourcesError ? (
                <li role="status" className="px-4 py-10 sm:px-6 text-center">
                  <TruckIcon className="mx-auto h-12 w-12 text-gray-400" />
                  <h3 className="mt-2 text-sm font-medium text-gray-900 dark:text-gray-100">Resources unavailable</h3>
                  <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                    Could not load resources from the API. This is not the same as there being no resources.
                  </p>
                </li>
              ) : filteredResources.length === 0 ? (
                <li className="px-4 py-10 sm:px-6 text-center">
                  <TruckIcon className="mx-auto h-12 w-12 text-gray-400" />
                  <h3 className="mt-2 text-sm font-medium text-gray-900 dark:text-gray-100">No resources found</h3>
                  <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                    {searchQuery || filter !== 'all' || statusFilter !== 'all'
                      ? 'No resources match your current filters.'
                      : 'There are no resources available at this time.'}
                  </p>
                </li>
              ) : (
                filteredResources.map((resource: Resource) => (
                  <li key={resource.id} className="px-4 py-4 sm:px-6 hover:bg-gray-50 dark:hover:bg-gray-700">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <div className="flex-shrink-0 bg-gray-100 dark:bg-gray-700 rounded-full p-2">
                          {getResourceTypeIcon(resource.type)}
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-medium text-gray-900 dark:text-gray-100">{resource.name}</div>
                          <div className="text-sm text-gray-500 dark:text-gray-400">
                            Type: {resource.type.replace('_', ' ')}
                          </div>
                          <div className="text-sm text-gray-500 dark:text-gray-400 flex items-center mt-1">
                            <MapPinIcon className="h-4 w-4 mr-1 text-gray-400" />
                            {formatCoordinates(resource.location)}
                          </div>
                          <div className="text-sm text-gray-500 dark:text-gray-400">
                            Quantity: {resource.quantity}
                          </div>
                          {resource.assignedTo && (
                            <div className="text-sm text-gray-500 dark:text-gray-400">
                              Assigned to: ID {resource.assignedTo}
                            </div>
                          )}
                        </div>
                      </div>
                      <div className="flex flex-col space-y-2 items-end">
                        <div>{getStatusBadge(resource.status)}</div>
                        <div className="flex space-x-2">
                          <select
                            className="block w-full pl-3 pr-10 py-1 text-xs border border-gray-300 dark:border-gray-600 rounded-md leading-5 bg-white dark:bg-gray-800 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                            value={resource.status}
                            onChange={(e) => handleStatusChange(resource.id, e.target.value as ResourceStatus)}
                            disabled={updateLoading}
                          >
                            <option value={ResourceStatus.AVAILABLE}>Available</option>
                            <option value={ResourceStatus.IN_USE}>In Use</option>
                            <option value={ResourceStatus.RESERVED}>Reserved</option>
                            <option value={ResourceStatus.UNAVAILABLE}>Unavailable</option>
                          </select>
                        </div>
                      </div>
                    </div>
                  </li>
                ))
              )}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
} 