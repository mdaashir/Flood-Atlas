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

- Node.js 22 or later (the Docker images use Node 26)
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

3. Install frontend dependencies (the frontend has its own npm project; run commands from `frontend/`)
```bash
cd frontend
npm install
# or
yarn install
cd ..
```

4. Install backend dependencies
```bash
cd backend
npm install
# or
yarn install
cd ..
```

5. Set up environment variables

For the backend (copy `backend/backend.env.example` to `backend/.env`):
```bash
cp backend/backend.env.example backend/.env
# Edit backend/.env with your configuration.
# JWT_SECRET is required: the backend will not start while it is empty.
```

For the frontend (copy `frontend/frontend.env.example` to `frontend/.env.local`):
```bash
cp frontend/frontend.env.example frontend/.env.local
# Edit frontend/.env.local with your configuration
# Set NEXT_PUBLIC_USE_MOCK_API=true to run with sample mock data without backend services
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

2. Start the backend server in a terminal
```bash
cd backend
npm run dev
# or
yarn dev
```

3. Start the frontend development server in another terminal
```bash
cd frontend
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
cd backend
npm run seed
# or
yarn seed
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

### Data mode and unavailable data

Data comes either from the configured API (live mode, the default) or from explicit sample data when `NEXT_PUBLIC_USE_MOCK_API=true`; the banner at the top of each page says which. The banner describes the configured mode only. It does not check whether the API is reachable.

A failed request is shown as unavailable, never as zero or as a true empty state:

- Dashboard cards read "Unavailable", and the weather and recent alerts panels say they could not load.
- Alerts, resources and reports pages show an error bar and a "could not be loaded" message in place of the list.
- When the server answers that there are no statistics recorded yet, the dashboard says so instead of showing zeros. An empty list that loaded successfully reads as empty.

Live-mode data is whatever the configured database holds. Seeded records (demo accounts, sample statistics, alerts and forecasts) are sample data and are not current emergency information.

The frontend has Jest unit tests (`cd frontend && npm test`). There is no CI configuration in the repository, and Docker Compose stacks are not covered by automated tests.

Known sample-data mismatch: seeded weather forecasts store temperatures around 70 while the dashboard labels them in °C (the values read like Fahrenheit).

## Project Structure

- `/docs`: Project architecture and Docker guides (`ARCHITECTURE.md`, `DOCKER.md`)
- `/frontend`: Next.js client application and its npm project
  - `/src`: Application routes, shared components, API/hooks, utilities and types
  - `/public`: Static assets
- `/backend`: Express API and its npm project
  - `/src`: Source code
    - `/controllers`: API controllers
    - `/models`: MongoDB models
    - `/routes`: API routes
    - `/middleware`: Express middleware
    - `/utils`: Utility functions
    - `/types`: TypeScript type definitions
- Root `docker-compose*.yml`: shared service orchestration

## API Documentation

The backend provides a RESTful API for the frontend. See the [Backend README](./backend/README.md) for detailed API documentation.

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Acknowledgments

- This project was developed as part of an emergency management system for district government.
