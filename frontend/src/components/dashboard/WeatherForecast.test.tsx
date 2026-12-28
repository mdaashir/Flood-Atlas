import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import WeatherForecast from './WeatherForecast';
import { WeatherForecast as WeatherForecastType } from '@/types';

// Mock Chart.js Line component to avoid canvas dependency in jsdom
jest.mock('react-chartjs-2', () => ({
  Line: ({ data }: { data: { labels: string[]; datasets: { label: string }[] } }) => (
    <div data-testid="mock-line-chart">
      <span data-testid="chart-labels">{data.labels.join(',')}</span>
      <span data-testid="chart-datasets">{data.datasets.map(d => d.label).join(',')}</span>
    </div>
  ),
}));

const mockForecasts: WeatherForecastType[] = [
  {
    timestamp: '2026-01-02T08:00:00.000Z',
    temperature: 18,
    precipitation: 30,
    windSpeed: 12,
    windDirection: 180,
    humidity: 75,
    pressure: 1012,
  },
  {
    timestamp: '2026-01-02T12:00:00.000Z',
    temperature: 22,
    precipitation: 45,
    windSpeed: 15,
    windDirection: 190,
    humidity: 70,
    pressure: 1010,
  },
  {
    timestamp: '2026-01-02T16:00:00.000Z',
    temperature: 20,
    precipitation: 60,
    windSpeed: 10,
    windDirection: 200,
    humidity: 85,
    pressure: 1008,
  },
];

describe('WeatherForecast', () => {
  it('renders forecast cards', () => {
    render(<WeatherForecast forecasts={mockForecasts} />);
    screen.getByText('18°C');
    screen.getByText('22°C');
    screen.getByText('20°C');
  });

  it('displays precipitation and wind speed', () => {
    render(<WeatherForecast forecasts={mockForecasts} />);
    screen.getByText('30%');
    screen.getByText('12 km/h');
  });

  it('renders loading state', () => {
    const { getByText } = render(<WeatherForecast forecasts={mockForecasts} isLoading />);
    getByText('Weather Forecast');
  });

  it('reports unavailable instead of empty when the request failed', () => {
    render(<WeatherForecast forecasts={[]} isUnavailable />);
    screen.getByText(/Weather forecast unavailable/);
    expect(screen.queryByText('No forecast data available.')).not.toBeInTheDocument();
  });

  it('shows an empty state when the API has no forecasts', () => {
    render(<WeatherForecast forecasts={[]} />);
    screen.getByText('No forecast data available.');
  });
});
