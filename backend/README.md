# Flood Emergency Management System - Backend

This is the backend server for the Flood Emergency Management System, providing RESTful API endpoints for the frontend application.

## Technology Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Language**: TypeScript
- **Database**: MongoDB
- **Authentication**: JWT (JSON Web Tokens)
- **Logging**: Winston

## Features

- User authentication and authorization
- Flood risk zone management
- Critical infrastructure tracking
- Resource allocation and management
- Alert notifications
- Weather forecasting
- Reporting system
- Real-time statistics

## Getting Started

### Prerequisites

- Node.js 22 or later (the Docker images use Node 26)
- MongoDB 5.0 or later
- npm or yarn

### Installation

1. Clone the repository
```bash
git clone https://github.com/yourusername/flood-emergency-management.git
```

2. Navigate to the server directory
```bash
cd flood-emergency-management/backend
```

3. Install dependencies
```bash
npm install
# or
yarn install
```

4. Create a `.env` file from the provided example
```bash
cp backend.env.example .env
```

5. Update the .env file with your configuration. `JWT_SECRET` is required and has no default: the server exits at startup without it. Generate one with:
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

6. Start the development server
```bash
npm run dev
# or
yarn dev
```

### Building for Production

```bash
npm run build
# or
yarn build
```

### Running in Production

```bash
npm start
# or
yarn start
```

### Testing

```bash
npm test
```

The integration tests start a temporary in-memory MongoDB, so no database server is needed. The first run downloads a MongoDB binary and can take several minutes.

## API Documentation

The running backend mounts all route modules: health, users, flood zones, infrastructure, resources, alerts, weather forecasts, reports, and statistics. Requests to mounted routes require authentication (JWT Bearer token) unless documented as public.

Response payloads are mapped to the frontend contract by `backend/src/utils/serializers.ts`: Mongo `_id` becomes `id`, GeoJSON Points become `{ lat, lng }`, and creation time becomes `timestamp`. Controllers must return serialized documents, not raw Mongoose documents.

### Implemented routes

- `GET /health` - Process health endpoint (available only after the server starts)

### Authentication

- `POST /api/users/login` - Login user
- `POST /api/users` - Register a new user (Admin only)

### Users

Every other role gets `403` on the admin-only routes, including for its own account. Use `/api/users/me` to read your own profile; there is no self-service update route.

- `GET /api/users` - Get all users (Admin only)
- `GET /api/users/me` - Get current user profile
- `GET /api/users/:id` - Get user by ID (Admin only)
- `PUT /api/users/:id` - Update user (Admin only)
- `DELETE /api/users/:id` - Delete user (Admin only)

### Flood Risk Zones

- `GET /api/flood-zones` - Get all flood risk zones
- `GET /api/flood-zones/:id` - Get flood risk zone by ID
- `GET /api/flood-zones/risk-level/:level` - Get flood risk zones by risk level
- `POST /api/flood-zones` - Create a new flood risk zone (Command Center/Admin only)
- `PUT /api/flood-zones/:id` - Update a flood risk zone (Command Center/Admin only)
- `DELETE /api/flood-zones/:id` - Delete a flood risk zone (Admin only)

### Infrastructure

- `GET /api/infrastructure` - Get all infrastructure
- `GET /api/infrastructure/:id` - Get infrastructure by ID
- `POST /api/infrastructure` - Create a new infrastructure (Command Center/Admin only)
- `PUT /api/infrastructure/:id` - Update an infrastructure (Command Center/Admin only)
- `DELETE /api/infrastructure/:id` - Delete an infrastructure (Admin only)

### Resources

- `GET /api/resources` - Get all resources
- `GET /api/resources/:id` - Get resource by ID
- `GET /api/resources/type/:type` - Get resources by type
- `GET /api/resources/status/:status` - Get resources by status
- `POST /api/resources` - Create a new resource (Command Center/Admin only)
- `PUT /api/resources/:id` - Update a resource (Command Center/Admin only)
- `DELETE /api/resources/:id` - Delete a resource (Admin only)
- `PUT /api/resources/:id/status` - Update a resource status (Command Center/Admin only)

### Alerts

- `GET /api/alerts` - Get all alerts
- `GET /api/alerts/:id` - Get alert by ID
- `GET /api/alerts/severity/:severity` - Get alerts by severity
- `POST /api/alerts` - Create a new alert (Command Center/Admin only)
- `PUT /api/alerts/:id` - Update an alert (Command Center/Admin only)
- `DELETE /api/alerts/:id` - Delete an alert (Admin only)
- `PUT /api/alerts/:id/read` - Mark an alert as read
- `PUT /api/alerts/:id/acknowledge` - Acknowledge an alert

### Weather Forecasts

- `GET /api/weather` - Get all weather forecasts
- `GET /api/weather/latest` - Get latest weather forecast
- `POST /api/weather` - Create a new weather forecast (Command Center/Admin only)

### Reports

- `GET /api/reports` - Get all reports
- `GET /api/reports/:id` - Get report by ID
- `GET /api/reports/type/:type` - Get reports by type
- `GET /api/reports/status/:status` - Get reports by status
- `POST /api/reports` - Create a new report
- `PUT /api/reports/:id` - Update a report (Command Center/Admin only)
- `DELETE /api/reports/:id` - Delete a report (Admin only)
- `PUT /api/reports/:id/status` - Update report status (Command Center/Admin only)

### Statistics

- `GET /api/stats` - Get current statistics
- `GET /api/stats/history` - Get historical statistics
- `POST /api/stats` - Create/update statistics (Command Center/Admin only)

## License

This project is licensed under the MIT License - see the LICENSE file for details. 