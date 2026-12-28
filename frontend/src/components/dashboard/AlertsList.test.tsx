import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import AlertsList from './AlertsList';
import { Alert, AlertSeverity } from '@/types';

const mockAlerts: Alert[] = [
  {
    id: '1',
    title: 'Flash Flood Warning',
    message: 'Flash flood warning for downtown area.',
    severity: AlertSeverity.CRITICAL,
    timestamp: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
    location: { lat: 37.78, lng: -122.41 },
    isRead: false,
  },
  {
    id: '2',
    title: 'Road Closure',
    message: 'Main Street is closed due to flooding.',
    severity: AlertSeverity.WARNING,
    timestamp: new Date(Date.now() - 1000 * 60 * 60).toISOString(),
    location: { lat: 37.77, lng: -122.42 },
    isRead: true,
  },
  {
    id: '3',
    title: 'Weather Update',
    message: 'Heavy rainfall expected to continue.',
    severity: AlertSeverity.INFO,
    timestamp: new Date(Date.now() - 1000 * 60 * 120).toISOString(),
    location: { lat: 37.76, lng: -122.43 },
    isRead: false,
  },
];

describe('AlertsList', () => {
  it('renders all alerts', () => {
    render(<AlertsList alerts={mockAlerts} />);
    screen.getByText('Flash Flood Warning');
    screen.getByText('Road Closure');
    screen.getByText('Weather Update');
  });

  it('renders empty state when no alerts', () => {
    render(<AlertsList alerts={[]} />);
    screen.getByText('No alerts at this time');
  });

  it('does not claim there are no alerts when the request failed', () => {
    render(<AlertsList alerts={[]} isUnavailable />);
    screen.getByText(/Alerts unavailable/);
    expect(screen.queryByText('No alerts at this time')).not.toBeInTheDocument();
  });

  it('displays alert severity badges', () => {
    render(<AlertsList alerts={mockAlerts} />);
    expect(screen.getAllByText('Critical').length).toBeGreaterThan(0);
    expect(screen.getAllByText('Warning').length).toBeGreaterThan(0);
    expect(screen.getAllByText('Info').length).toBeGreaterThan(0);
  });

  it('displays alert time', () => {
    render(<AlertsList alerts={mockAlerts} />);
    expect(screen.getAllByText(/\d{1,2}:\d{2}/).length).toBeGreaterThan(0);
  });

  it('labels a danger alert', () => {
    render(<AlertsList alerts={[{ ...mockAlerts[0], severity: AlertSeverity.DANGER }]} />);
    expect(screen.getByText('Danger')).toBeTruthy();
  });
});
