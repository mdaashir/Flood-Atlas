import mongoose from 'mongoose';
import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import User from '../models/User';
import FloodRiskZone from '../models/FloodRiskZone';
import Infrastructure from '../models/Infrastructure';
import Resource from '../models/Resource';
import Alert from '../models/Alert';
import Report from '../models/Report';
import Stats from '../models/Stats';
import WeatherForecast from '../models/WeatherForecast';
import { UserRole, RiskLevel, ResourceType, ResourceStatus, InfrastructureType, InfrastructureStatus, AlertSeverity, ReportType, ReportStatus } from '../types/enums';
import { logger } from './logger';

// Load environment variables
dotenv.config();

// Connect to MongoDB
mongoose
  .connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/flood-emergency')
  .then(() => {
    logger.info('Connected to MongoDB');
    seedDatabase();
  })
  .catch((error) => {
    logger.error('MongoDB connection error:', error);
    process.exit(1);
  });

// Seed database with initial data
async function seedDatabase() {
  try {
    logger.info('Seeding database...');

    // Clear existing data
    await clearDatabase();

    // Create admin user
    const adminUser = await User.create({
      name: 'Admin User',
      email: 'admin@example.com',
      password: await bcrypt.hash('password123', 10),
      role: UserRole.ADMIN,
      organization: 'Emergency Management Agency',
    });

    // Create command center user
    const commandUser = await User.create({
      name: 'Command Center User',
      email: 'command@example.com',
      password: await bcrypt.hash('password123', 10),
      role: UserRole.COMMAND_CENTER,
      organization: 'Emergency Management Agency',
    });

    // Create field personnel user
    const fieldUser = await User.create({
      name: 'Field Personnel',
      email: 'field@example.com',
      password: await bcrypt.hash('password123', 10),
      role: UserRole.FIELD_PERSONNEL,
      organization: 'Emergency Response Team',
      phone: '555-123-4567',
    });

    // Create senior official user
    const seniorUser = await User.create({
      name: 'Senior Official',
      email: 'senior@example.com',
      password: await bcrypt.hash('password123', 10),
      role: UserRole.SENIOR_OFFICIAL,
      organization: 'District Government',
    });

    logger.info('Users created');

    // Create flood risk zones
    const floodZone1 = await FloodRiskZone.create({
      name: 'Downtown Flood Zone',
      level: RiskLevel.HIGH,
      geometry: {
        type: 'Polygon',
        coordinates: [
          [
            [-77.05, 38.9],
            [-77.04, 38.9],
            [-77.04, 38.91],
            [-77.05, 38.91],
            [-77.05, 38.9],
          ],
        ],
      },
      affectedPopulation: 5000,
      description: 'Downtown area with high flood risk due to proximity to river',
      startDate: new Date(),
      createdBy: adminUser._id,
    });

    const floodZone2 = await FloodRiskZone.create({
      name: 'Riverside District',
      level: RiskLevel.SEVERE,
      geometry: {
        type: 'Polygon',
        coordinates: [
          [
            [-77.06, 38.89],
            [-77.05, 38.89],
            [-77.05, 38.9],
            [-77.06, 38.9],
            [-77.06, 38.89],
          ],
        ],
      },
      affectedPopulation: 3000,
      description: 'Riverside district with severe flood risk',
      startDate: new Date(),
      createdBy: commandUser._id,
    });

    const floodZone3 = await FloodRiskZone.create({
      name: 'Eastern Suburbs',
      level: RiskLevel.MEDIUM,
      geometry: {
        type: 'Polygon',
        coordinates: [
          [
            [-77.03, 38.91],
            [-77.02, 38.91],
            [-77.02, 38.92],
            [-77.03, 38.92],
            [-77.03, 38.91],
          ],
        ],
      },
      affectedPopulation: 7000,
      description: 'Eastern suburbs with medium flood risk',
      startDate: new Date(),
      createdBy: commandUser._id,
    });

    logger.info('Flood risk zones created');

    // Create infrastructure
    const hospital = await Infrastructure.create({
      name: 'Central Hospital',
      type: InfrastructureType.HOSPITAL,
      location: {
        type: 'Point',
        coordinates: [-77.045, 38.905],
      },
      status: InfrastructureStatus.OPERATIONAL,
      capacity: 500,
      contact: '555-123-4567',
      address: '123 Main St, Downtown',
      description: 'Main hospital serving the downtown area',
      floodRiskZone: floodZone1._id,
      createdBy: adminUser._id,
    });

    const fireStation = await Infrastructure.create({
      name: 'Riverside Fire Station',
      type: InfrastructureType.FIRE_STATION,
      location: {
        type: 'Point',
        coordinates: [-77.055, 38.895],
      },
      status: InfrastructureStatus.OPERATIONAL,
      capacity: 50,
      contact: '555-123-4568',
      address: '456 River Rd, Riverside',
      description: 'Fire station serving the riverside district',
      floodRiskZone: floodZone2._id,
      createdBy: adminUser._id,
    });

    const policeStation = await Infrastructure.create({
      name: 'Eastern Police Station',
      type: InfrastructureType.POLICE_STATION,
      location: {
        type: 'Point',
        coordinates: [-77.025, 38.915],
      },
      status: InfrastructureStatus.OPERATIONAL,
      capacity: 100,
      contact: '555-123-4569',
      address: '789 East St, Eastern Suburbs',
      description: 'Police station serving the eastern suburbs',
      floodRiskZone: floodZone3._id,
      createdBy: adminUser._id,
    });

    const bridge = await Infrastructure.create({
      name: 'Main Street Bridge',
      type: InfrastructureType.BRIDGE,
      location: {
        type: 'Point',
        coordinates: [-77.048, 38.9],
      },
      status: InfrastructureStatus.PARTIALLY_OPERATIONAL,
      description: 'Main bridge connecting downtown to riverside district',
      floodRiskZone: floodZone1._id,
      createdBy: commandUser._id,
    });

    logger.info('Infrastructure created');

    // Update flood zones with critical infrastructure
    await FloodRiskZone.findByIdAndUpdate(floodZone1._id, {
      criticalInfrastructure: [hospital._id, bridge._id],
    });

    await FloodRiskZone.findByIdAndUpdate(floodZone2._id, {
      criticalInfrastructure: [fireStation._id],
    });

    await FloodRiskZone.findByIdAndUpdate(floodZone3._id, {
      criticalInfrastructure: [policeStation._id],
    });

    // Create resources
    const ambulance = await Resource.create({
      name: 'Ambulance 1',
      type: ResourceType.VEHICLE,
      quantity: 1,
      location: {
        type: 'Point',
        coordinates: [-77.045, 38.905],
      },
      status: ResourceStatus.AVAILABLE,
      capacity: 4,
      description: 'Emergency ambulance stationed at Central Hospital',
      lastMaintenance: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000), // 30 days ago
      nextMaintenance: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000), // 60 days from now
      createdBy: adminUser._id,
    });

    const fireEngine = await Resource.create({
      name: 'Fire Engine 1',
      type: ResourceType.VEHICLE,
      quantity: 1,
      location: {
        type: 'Point',
        coordinates: [-77.055, 38.895],
      },
      status: ResourceStatus.IN_USE,
      assignedTo: fieldUser._id,
      capacity: 6,
      description: 'Fire engine stationed at Riverside Fire Station',
      lastMaintenance: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000), // 15 days ago
      nextMaintenance: new Date(Date.now() + 75 * 24 * 60 * 60 * 1000), // 75 days from now
      createdBy: adminUser._id,
    });

    const shelter = await Resource.create({
      name: 'Community Center Shelter',
      type: ResourceType.SHELTER,
      quantity: 1,
      location: {
        type: 'Point',
        coordinates: [-77.035, 38.91],
      },
      status: ResourceStatus.AVAILABLE,
      capacity: 200,
      description: 'Emergency shelter at the community center',
      createdBy: commandUser._id,
    });

    const foodSupplies = await Resource.create({
      name: 'Emergency Food Supplies',
      type: ResourceType.FOOD,
      quantity: 500,
      location: {
        type: 'Point',
        coordinates: [-77.035, 38.91],
      },
      status: ResourceStatus.AVAILABLE,
      description: 'Emergency food supplies stored at the community center',
      createdBy: commandUser._id,
    });

    logger.info('Resources created');

    // Create alerts
    const alert1 = await Alert.create({
      title: 'Flood Warning: Downtown Area',
      message: 'Flood warning issued for the downtown area. Expected water level rise of 3 feet in the next 24 hours.',
      severity: AlertSeverity.DANGER,
      location: {
        type: 'Point',
        coordinates: [-77.05, 38.9],
      },
      affectedAreas: ['Downtown', 'Riverside'],
      isRead: false,
      expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000), // 24 hours from now
      createdBy: commandUser._id,
    });

    const alert2 = await Alert.create({
      title: 'Road Closure: Main Street Bridge',
      message: 'Main Street Bridge is partially closed due to flooding. Use alternate routes.',
      severity: AlertSeverity.WARNING,
      location: {
        type: 'Point',
        coordinates: [-77.048, 38.9],
      },
      affectedAreas: ['Downtown', 'Riverside'],
      isRead: false,
      expiresAt: new Date(Date.now() + 48 * 60 * 60 * 1000), // 48 hours from now
      createdBy: fieldUser._id,
    });

    const alert3 = await Alert.create({
      title: 'Shelter Opening: Community Center',
      message: 'Community Center Shelter is now open for residents affected by flooding.',
      severity: AlertSeverity.INFO,
      location: {
        type: 'Point',
        coordinates: [-77.035, 38.91],
      },
      affectedAreas: ['Eastern Suburbs'],
      isRead: false,
      expiresAt: new Date(Date.now() + 72 * 60 * 60 * 1000), // 72 hours from now
      createdBy: commandUser._id,
    });

    logger.info('Alerts created');

    // Create reports
    const report1 = await Report.create({
      title: 'Flooding on Main Street',
      description: 'Water level is rising rapidly on Main Street near the bridge. Several cars are stranded.',
      reportType: ReportType.INCIDENT,
      location: {
        type: 'Point',
        coordinates: [-77.048, 38.9],
      },
      status: ReportStatus.IN_PROGRESS,
      submittedBy: fieldUser._id,
      assignedTo: commandUser._id,
      comments: [
        {
          text: 'Dispatching rescue team',
          user: commandUser._id,
          createdAt: new Date(),
        },
      ],
    });

    const report2 = await Report.create({
      title: 'Damage to Eastern Suburb Houses',
      description: 'Several houses in the Eastern Suburbs have reported basement flooding and damage.',
      reportType: ReportType.DAMAGE,
      location: {
        type: 'Point',
        coordinates: [-77.025, 38.915],
      },
      status: ReportStatus.SUBMITTED,
      submittedBy: fieldUser._id,
    });

    const report3 = await Report.create({
      title: 'Request for Additional Food Supplies',
      description: 'Community Center Shelter is running low on food supplies. Need additional 200 meals.',
      reportType: ReportType.RESOURCE_REQUEST,
      location: {
        type: 'Point',
        coordinates: [-77.035, 38.91],
      },
      status: ReportStatus.RESOLVED,
      submittedBy: fieldUser._id,
      assignedTo: commandUser._id,
      comments: [
        {
          text: 'Request received',
          user: commandUser._id,
          createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
        },
        {
          text: 'Additional supplies dispatched',
          user: commandUser._id,
          createdAt: new Date(Date.now() - 1 * 60 * 60 * 1000), // 1 hour ago
        },
        {
          text: 'Supplies received, thank you',
          user: fieldUser._id,
          createdAt: new Date(),
        },
      ],
    });

    logger.info('Reports created');

    // Create weather forecasts
    const currentDate = new Date();
    for (let i = 0; i < 7; i++) {
      const forecastDate = new Date(currentDate);
      forecastDate.setDate(currentDate.getDate() + i);

      // Simulate increasing precipitation for the first 3 days, then decreasing
      const precipitation = i < 3 ? (i + 1) * 10 : (7 - i) * 5;

      await WeatherForecast.create({
        location: {
          type: 'Point',
          coordinates: [-77.04, 38.9],
        },
        timestamp: forecastDate,
        temperature: 70 - i, // Decreasing temperature
        precipitation, // Increasing then decreasing precipitation
        windSpeed: 5 + i, // Increasing wind speed
        windDirection: (i * 45) % 360, // Changing wind direction
        humidity: 60 + i * 5, // Increasing humidity
        pressure: 1010 - i, // Decreasing pressure
        source: 'National Weather Service',
        createdBy: adminUser._id,
      });
    }

    logger.info('Weather forecasts created');

    // Create stats
    await Stats.create({
      affectedPopulation: 15000,
      evacuees: 2000,
      deployedResources: 25,
      activeAlerts: 3,
      rescueOperations: 5,
      date: new Date(),
      region: 'District',
      updatedBy: commandUser._id,
    });

    logger.info('Stats created');

    logger.info('Database seeded successfully');
    process.exit(0);
  } catch (error) {
    logger.error('Error seeding database:', error);
    process.exit(1);
  }
}

// Clear existing data from the database
async function clearDatabase() {
  try {
    logger.info('Clearing existing data...');
    await User.deleteMany({});
    await FloodRiskZone.deleteMany({});
    await Infrastructure.deleteMany({});
    await Resource.deleteMany({});
    await Alert.deleteMany({});
    await Report.deleteMany({});
    await WeatherForecast.deleteMany({});
    await Stats.deleteMany({});
    logger.info('Existing data cleared');
  } catch (error) {
    logger.error('Error clearing database:', error);
    throw error;
  }
} 