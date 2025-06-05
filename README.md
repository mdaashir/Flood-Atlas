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

- **Frontend**: Next.js, React, TypeScript, TailwindCSS
- **Mapping**: Leaflet, MapBox GL
- **Data Visualization**: Chart.js
- **UI Components**: Headless UI, Heroicons

## Getting Started

### Prerequisites

- Node.js 18.0.0 or later
- npm or yarn

### Installation

1. Clone the repository
```bash
git clone https://github.com/mdaashir/flood-emergency-management.git
```

2. Navigate to the project directory
```bash
cd flood-emergency-management
```

3. Install dependencies
```bash
npm install
# or
yarn install
```

4. Start the development server
```bash
npm run dev
# or
yarn dev
```

5. Open your browser and navigate to `http://localhost:3000`

## Usage

The application provides different views and functionalities based on user roles:

- **Field Personnel**: Mobile-friendly interface for reporting and receiving instructions
- **Command Center Operators**: Comprehensive dashboard for monitoring and coordinating response
- **Senior Officials**: High-level overview and decision-making tools

## Project Structure

- `/src/app`: Main application pages
- `/src/components`: Reusable UI components
- `/src/lib`: Utility functions and services
- `/src/types`: TypeScript type definitions
- `/public`: Static assets

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Acknowledgments

- This project was developed as part of an emergency management system for district government.
