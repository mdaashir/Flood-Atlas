import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import StatsGrid from './StatsGrid';
import { StatsSummary } from '@/types';

describe('StatsGrid', () => {
  const stats: StatsSummary = {
    activeAlerts: 5,
    affectedPopulation: 12500,
    evacuees: 8,
    deployedResources: 15,
    rescueOperations: 2,
  };

  it('renders all four stat cards', () => {
    render(<StatsGrid stats={stats} />);
    screen.getByText('Active Alerts');
    screen.getByText('Affected Population');
    screen.getByText('Evacuees');
    screen.getByText('Deployed Resources');
    expect(screen.queryByText('Affected Buildings')).not.toBeInTheDocument();
  });

  it('displays formatted stat values', () => {
    render(<StatsGrid stats={stats} />);
    screen.getByText('5');
    screen.getByText('12,500');
    screen.getByText('8');
    screen.getByText('15');
  });

  it('shows Unavailable instead of zero when the request failed', () => {
    render(<StatsGrid stats={stats} isUnavailable />);
    expect(screen.getAllByText('Unavailable')).toHaveLength(4);
  });

  it('shows no values when unavailable and there is no previous data', () => {
    render(<StatsGrid stats={null} isUnavailable />);
    expect(screen.queryByText('0')).not.toBeInTheDocument();
    expect(screen.queryByText('No statistics recorded yet.')).not.toBeInTheDocument();
    expect(screen.getAllByText('Unavailable')).toHaveLength(4);
  });

  it('shows an empty state when the server has no statistics yet', () => {
    render(<StatsGrid stats={null} />);
    screen.getByText('No statistics recorded yet.');
    expect(screen.queryByText('0')).not.toBeInTheDocument();
    expect(screen.queryByText('Unavailable')).not.toBeInTheDocument();
  });

  it('renders loading state without crashing', () => {
    const { container } = render(<StatsGrid stats={stats} isLoading />);
    expect(container).toBeDefined();
  });
});
