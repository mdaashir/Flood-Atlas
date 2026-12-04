import { render, screen } from '@testing-library/react';
import StatsGrid from './StatsGrid';

describe('StatsGrid', () => {
  const stats = {
    activeAlerts: 5,
    affectedPopulation: 12500,
    affectedBuildings: 8,
    deployedResources: 15,
  };

  it('renders all four stat cards', () => {
    render(<StatsGrid stats={stats} />);
    screen.getByText('Active Alerts');
    screen.getByText('Affected Population');
    screen.getByText('Affected Buildings');
    screen.getByText('Deployed Resources');
  });

  it('displays formatted stat values', () => {
    render(<StatsGrid stats={stats} />);
    screen.getByText('5');
    screen.getByText('12,500');
    screen.getByText('8');
    screen.getByText('15');
  });

  it('renders loading state without crashing', () => {
    const { container } = render(<StatsGrid stats={stats} isLoading />);
    expect(container).toBeDefined();
  });
});
