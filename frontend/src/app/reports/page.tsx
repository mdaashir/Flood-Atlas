'use client';

import React, { useState } from 'react';
import { useReports, useUpdateReportStatus, useCreateReport } from '@/lib/hooks/useApi';
import { ReportStatus, ReportType } from '@/types';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import { 
  FunnelIcon, 
  MagnifyingGlassIcon,
  MapPinIcon,
  DocumentTextIcon,
  PlusIcon,
  ClockIcon,
  UserIcon
} from '@heroicons/react/24/outline';
import { formatDate } from '@/lib/utils/formatters';

export default function ReportsPage() {
  const { data: reports, loading: reportsLoading, error: reportsError, refresh: refreshReports } = useReports();
  const { execute: updateReportStatus } = useUpdateReportStatus();
  const { execute: createReport } = useCreateReport();
  const [filter, setFilter] = useState<ReportType | 'all'>('all');
  const [statusFilter, setStatusFilter] = useState<ReportStatus | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showNewReportForm, setShowNewReportForm] = useState(false);
  const [newReport, setNewReport] = useState({
    title: '',
    description: '',
    reportType: ReportType.INCIDENT,
    location: { lat: 38.9, lng: -77.03 },
    submittedBy: '1',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleStatusChange = async (id: string, newStatus: ReportStatus) => {
    await updateReportStatus(id, newStatus);
    refreshReports();
  };

  const handleSubmitReport = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await createReport(newReport);
      setNewReport({
        title: '',
        description: '',
        reportType: ReportType.INCIDENT,
        location: { lat: 38.9, lng: -77.03 },
        submittedBy: '1',
      });
      setShowNewReportForm(false);
      refreshReports();
    } catch (error) {
      console.error('Failed to submit report:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const getReportTypeBadge = (type: ReportType) => {
    switch (type) {
      case ReportType.INCIDENT:
        return <Badge variant="danger">Incident</Badge>;
      case ReportType.DAMAGE:
        return <Badge variant="warning">Damage</Badge>;
      case ReportType.RESCUE_REQUEST:
        return <Badge variant="danger" className="bg-purple-100 text-purple-800">Rescue</Badge>;
      case ReportType.RESOURCE_REQUEST:
        return <Badge variant="info">Resource Request</Badge>;
      case ReportType.SITUATION_UPDATE:
        return <Badge variant="success">Update</Badge>;
      default:
        return <Badge>Unknown</Badge>;
    }
  };

  const getStatusBadge = (status: ReportStatus) => {
    switch (status) {
      case ReportStatus.SUBMITTED:
        return <Badge variant="info">Submitted</Badge>;
      case ReportStatus.IN_PROGRESS:
        return <Badge variant="warning">In Progress</Badge>;
      case ReportStatus.RESOLVED:
        return <Badge variant="success">Resolved</Badge>;
      case ReportStatus.CLOSED:
        return <Badge variant="secondary">Closed</Badge>;
      default:
        return <Badge variant="secondary">Unknown</Badge>;
    }
  };

  const filteredReports = reports
    ? reports
        .filter(report => filter === 'all' || report.reportType === filter)
        .filter(report => statusFilter === 'all' || report.status === statusFilter)
        .filter(report => 
          searchQuery === '' || 
          report.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
          report.description.toLowerCase().includes(searchQuery.toLowerCase())
        )
    : [];

  return (
    <div className="py-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-semibold text-gray-900">Reports</h1>
          <Button 
            onClick={() => setShowNewReportForm(!showNewReportForm)} 
            icon={<PlusIcon className="h-5 w-5" />}
          >
            New Report
          </Button>
        </div>
        {reportsError && (
          <div
            role="alert"
            className="mb-4 rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800 dark:border-red-400 dark:bg-red-900 dark:text-red-200"
          >
            Failed to load reports. Check your connection or API configuration.
            <button
              onClick={() => refreshReports()}
              className="ml-4 text-sm text-blue-600 hover:text-blue-800 dark:text-blue-400"
            >
              Retry
            </button>
          </div>
        )}
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        <div className="py-4">
          {/* New Report Form */}
          {showNewReportForm && (
            <Card className="mb-6">
              <form onSubmit={handleSubmitReport}>
                <div className="space-y-4">
                  <div>
                    <label htmlFor="title" className="block text-sm font-medium text-gray-700">
                      Title
                    </label>
                    <input
                      type="text"
                      id="title"
                      className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                      value={newReport.title}
                      onChange={(e) => setNewReport({ ...newReport, title: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="description" className="block text-sm font-medium text-gray-700">
                      Description
                    </label>
                    <textarea
                      id="description"
                      rows={3}
                      className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                      value={newReport.description}
                      onChange={(e) => setNewReport({ ...newReport, description: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="reportType" className="block text-sm font-medium text-gray-700">
                      Report Type
                    </label>
                    <select
                      id="reportType"
                      className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                      value={newReport.reportType}
                      onChange={(e) => setNewReport({ ...newReport, reportType: e.target.value as ReportType })}
                      required
                    >
                      <option value={ReportType.INCIDENT}>Incident</option>
                      <option value={ReportType.DAMAGE}>Damage</option>
                      <option value={ReportType.RESCUE_REQUEST}>Rescue Request</option>
                      <option value={ReportType.RESOURCE_REQUEST}>Resource Request</option>
                      <option value={ReportType.SITUATION_UPDATE}>Situation Update</option>
                    </select>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="latitude" className="block text-sm font-medium text-gray-700">
                        Latitude
                      </label>
                      <input
                        type="number"
                        id="latitude"
                        step="0.000001"
                        className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                        value={newReport.location.lat}
                        onChange={(e) => setNewReport({ 
                          ...newReport, 
                          location: { 
                            ...newReport.location, 
                            lat: parseFloat(e.target.value) 
                          } 
                        })}
                        required
                      />
                    </div>
                    <div>
                      <label htmlFor="longitude" className="block text-sm font-medium text-gray-700">
                        Longitude
                      </label>
                      <input
                        type="number"
                        id="longitude"
                        step="0.000001"
                        className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                        value={newReport.location.lng}
                        onChange={(e) => setNewReport({ 
                          ...newReport, 
                          location: { 
                            ...newReport.location, 
                            lng: parseFloat(e.target.value) 
                          } 
                        })}
                        required
                      />
                    </div>
                  </div>
                </div>
                <div className="mt-5 flex justify-end space-x-3">
                  <Button 
                    variant="secondary" 
                    className="bg-transparent border border-gray-300 text-gray-700 dark:border-gray-600 dark:text-gray-300"
                    onClick={() => setShowNewReportForm(false)}
                  >
                    Cancel
                  </Button>
                  <Button 
                    type="submit"
                    isLoading={isSubmitting}
                  >
                    Submit Report
                  </Button>
                </div>
              </form>
            </Card>
          )}

          {/* Search and Filters */}
          <div className="mb-6 grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <MagnifyingGlassIcon className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                placeholder="Search reports..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <div className="flex items-center">
              <FunnelIcon className="h-5 w-5 text-gray-400 mr-2" />
              <select
                className="block w-full pl-3 pr-10 py-2 border border-gray-300 rounded-md leading-5 bg-white focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                value={filter}
                onChange={(e) => setFilter(e.target.value as ReportType | 'all')}
              >
                <option value="all">All Types</option>
                <option value={ReportType.INCIDENT}>Incidents</option>
                <option value={ReportType.DAMAGE}>Damage</option>
                <option value={ReportType.RESCUE_REQUEST}>Rescue Requests</option>
                <option value={ReportType.RESOURCE_REQUEST}>Resource Requests</option>
                <option value={ReportType.SITUATION_UPDATE}>Situation Updates</option>
              </select>
            </div>
            <div className="flex items-center">
              <FunnelIcon className="h-5 w-5 text-gray-400 mr-2" />
              <select
                className="block w-full pl-3 pr-10 py-2 border border-gray-300 rounded-md leading-5 bg-white focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value as ReportStatus | 'all')}
              >
                <option value="all">All Statuses</option>
                <option value={ReportStatus.SUBMITTED}>Submitted</option>
                <option value={ReportStatus.IN_PROGRESS}>In Progress</option>
                <option value={ReportStatus.RESOLVED}>Resolved</option>
                <option value={ReportStatus.CLOSED}>Closed</option>
              </select>
            </div>
          </div>

          {/* Reports List */}
          <div className="bg-white shadow overflow-hidden sm:rounded-md">
            <ul className="divide-y divide-gray-200">
              {reportsLoading ? (
                Array.from({ length: 5 }).map((_, i) => (
                  <li key={i} className="px-4 py-4 sm:px-6">
                    <div className="animate-pulse flex items-center justify-between">
                      <div className="flex items-center">
                        <div className="bg-gray-200 h-10 w-10 rounded-full"></div>
                        <div className="ml-4">
                          <div className="h-4 bg-gray-200 rounded w-40"></div>
                          <div className="mt-2 h-3 bg-gray-200 rounded w-24"></div>
                        </div>
                      </div>
                      <div className="h-8 bg-gray-200 rounded w-24"></div>
                    </div>
                  </li>
                ))
              ) : reportsError ? (
                <li role="status" className="px-4 py-10 sm:px-6 text-center">
                  <DocumentTextIcon className="mx-auto h-12 w-12 text-gray-400" />
                  <h3 className="mt-2 text-sm font-medium text-gray-900">Reports unavailable</h3>
                  <p className="mt-1 text-sm text-gray-500">
                    Could not load reports from the API. This is not the same as there being no reports.
                  </p>
                </li>
              ) : filteredReports.length === 0 ? (
                <li className="px-4 py-10 sm:px-6 text-center">
                  <DocumentTextIcon className="mx-auto h-12 w-12 text-gray-400" />
                  <h3 className="mt-2 text-sm font-medium text-gray-900">No reports found</h3>
                  <p className="mt-1 text-sm text-gray-500">
                    {searchQuery || filter !== 'all' || statusFilter !== 'all'
                      ? 'No reports match your current filters.'
                      : 'There are no reports available at this time.'}
                  </p>
                </li>
              ) : (
                filteredReports.map((report) => (
                  <li key={report.id} className="px-4 py-4 sm:px-6 hover:bg-gray-50">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                      <div className="mb-2 sm:mb-0">
                        <div className="flex items-center">
                          <DocumentTextIcon className="h-5 w-5 text-gray-400 mr-2" />
                          <div className="text-sm font-medium text-gray-900">{report.title}</div>
                          <div className="ml-2">{getReportTypeBadge(report.reportType)}</div>
                        </div>
                        <div className="mt-2 text-sm text-gray-500">
                          {report.description.length > 100 
                            ? `${report.description.substring(0, 100)}...` 
                            : report.description}
                        </div>
                        <div className="mt-2 flex flex-wrap gap-4 text-xs text-gray-500">
                          <div className="flex items-center">
                            <ClockIcon className="h-4 w-4 mr-1" />
                            {formatDate(report.timestamp)}
                          </div>
                          <div className="flex items-center">
                            <MapPinIcon className="h-4 w-4 mr-1" />
                            {report.location.lat.toFixed(4)}, {report.location.lng.toFixed(4)}
                          </div>
                          <div className="flex items-center">
                            <UserIcon className="h-4 w-4 mr-1" />
                            ID: {report.submittedBy}
                          </div>
                        </div>
                      </div>
                      <div className="flex flex-col space-y-2 items-end">
                        <div>{getStatusBadge(report.status)}</div>
                        <div className="flex space-x-2">
                          <select
                            className="block w-full pl-3 pr-10 py-1 text-xs border border-gray-300 rounded-md leading-5 bg-white focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                            value={report.status}
                            onChange={(e) => handleStatusChange(report.id, e.target.value as ReportStatus)}
                          >
                            <option value={ReportStatus.SUBMITTED}>Submitted</option>
                            <option value={ReportStatus.IN_PROGRESS}>In Progress</option>
                            <option value={ReportStatus.RESOLVED}>Resolved</option>
                            <option value={ReportStatus.CLOSED}>Closed</option>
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