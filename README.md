# Flood Risk Assessment and Response Planning Application

A comprehensive web-based emergency management application for flood risk assessment and response planning. This application serves government officials and NGOs during emergency situations, providing robust GIS capabilities for spatial analysis and visualization.

## Features

- Real-time flood risk assessment
- Interactive GIS mapping
- Multi-level access for different stakeholders
- Resource allocation planning
- Emergency response coordination
- Situation awareness dashboards
- Data visualization and reporting

## Technology Stack

### Frontend
- **Framework**: Next.js, React
- **Language**: TypeScript
- **Styling**: TailwindCSS
- **Mapping**: Leaflet, MapBox GL
- **Data Visualization**: Chart.js
- **UI Components**: Headless UI, Heroicons

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Language**: TypeScript
- **Database**: MongoDB
- **Authentication**: JWT (JSON Web Tokens)
- **Logging**: Winston

## Getting Started

### Prerequisites

- Node.js 18.0.0 or later
- MongoDB 5.0 or later (for backend)
- npm or yarn
- Docker and Docker Compose (optional, for containerized setup)

### Installation

#### Option 1: Standard Installation

1. Clone the repository
```bash
git clone https://github.com/mdaashir/flood-emergency-management.git
```

2. Navigate to the project directory
```bash
cd flood-emergency-management
```

3. Install frontend dependencies
```bash
npm install
# or
yarn install
```

4. Install backend dependencies
```bash
cd server
npm install
# or
yarn install
cd ..
```

5. Set up environment variables

For the backend:
```bash
cd server
cp .env.example .env
# Edit .env with your configuration
cd ..
```

For the frontend:
```bash
cp .env.example .env.local
# Edit .env.local with your configuration
```

### Running the Application

#### Option 1: Using Docker (recommended)

##### Production Mode

```bash
# Build and start all services
docker-compose up -d

# View logs
docker-compose logs -f
```

##### Development Mode

```bash
# Build and start all services in development mode
docker-compose -f docker-compose.dev.yml up -d

# View logs
docker-compose -f docker-compose.dev.yml logs -f
```

##### Seeding the Database with Docker

```bash
# Run the seeding service
docker-compose -f docker-compose.seed.yml up -d

# View seeding logs
docker-compose -f docker-compose.seed.yml logs -f seed

# Stop and remove seeding containers when done
docker-compose -f docker-compose.seed.yml down
```

#### Option 2: Using the start script

This will start MongoDB, backend, and frontend servers together:

```bash
node start.js
```

#### Option 3: Running services separately

1. Start MongoDB server (if not already running)
```bash
mongod --dbpath data/db
```

2. Start the backend server
```bash
cd server
npm run dev
# or
yarn dev
cd ..
```

3. Start the frontend development server
```bash
npm run dev
# or
yarn dev
```

4. Open your browser and navigate to `http://localhost:3000`

### Seeding the Database

#### Using Docker

```bash
docker-compose -f docker-compose.seed.yml up -d
```

#### Without Docker

```bash
cd server
npm run seed
# or
yarn seed
cd ..
```

This will create:
- Sample users with different roles (admin, command center, field personnel)
- Flood risk zones
- Infrastructure (hospitals, fire stations, etc.)
- Resources (vehicles, shelters, supplies)
- Alerts and notifications
- Weather forecasts
- Reports
- Statistics

#### Demo Credentials

After seeding, you can log in with the following credentials:

- **Admin User**:
  - Email: admin@example.com
  - Password: password123

- **Command Center User**:
  - Email: command@example.com
  - Password: password123

- **Field Personnel**:
  - Email: field@example.com
  - Password: password123

## Usage

The application provides different views and functionalities based on user roles:

- **Field Personnel**: Mobile-friendly interface for reporting and receiving instructions
- **Command Center Operators**: Comprehensive dashboard for monitoring and coordinating response
- **Senior Officials**: High-level overview and decision-making tools

## Project Structure

- `/docs`: Project architecture and Docker guides (`ARCHITECTURE.md`, `DOCKER.md`)
- `/src`: Frontend application
  - `/app`: Main application pages
  - `/components`: Reusable UI components
  - `/lib`: Utility functions and services
  - `/types`: TypeScript type definitions
- `/server`: Backend application
  - `/src`: Source code
    - `/controllers`: API controllers
    - `/models`: MongoDB models
    - `/routes`: API routes
    - `/middleware`: Express middleware
    - `/utils`: Utility functions
    - `/types`: TypeScript type definitions
- `/public`: Static assets

## API Documentation

The backend provides a RESTful API for the frontend. See the [Server README](./server/README.md) for detailed API documentation.

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Acknowledgments

- This project was developed as part of an emergency management system for district government.
