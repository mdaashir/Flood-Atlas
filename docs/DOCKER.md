# Docker Setup for Flood Emergency Management System

This document provides detailed instructions for setting up and running the Flood Emergency Management System using Docker.

## Prerequisites

- [Docker](https://docs.docker.com/get-docker/) (version 20.10.0 or later)
- [Docker Compose](https://docs.docker.com/compose/install/) (version 2.0.0 or later)

## Docker Configuration Files

The project includes several Docker-related files:

- `frontend/Dockerfile` - Production build for the frontend Next.js application
- `backend/Dockerfile` - Production build for the backend Express.js application
- `frontend/Dockerfile.dev` - Development configuration for the frontend
- `backend/Dockerfile.dev` - Development configuration for the backend
- `docker-compose.yml` - Production deployment configuration
- `docker-compose.dev.yml` - Development environment configuration
- `docker-compose.seed.yml` - Database seeding configuration

All four Dockerfiles use `node:26-alpine`. The frontend cannot be built on Node older than 20.9.

Compose does not rebuild an image that already exists. After the Node version changes, rebuild the stack you use and replace the `node_modules` volumes built by the old version:

```bash
docker compose -f <compose-file> up -d --build --renew-anon-volumes
```

The databases live in named volumes, which this command keeps.

## Environment Variables

Before running the Docker containers, make sure to set up your environment variables:

1. For the frontend, copy `frontend/frontend.env.example` to `frontend/.env.local`:
   ```
   cp frontend/frontend.env.example frontend/.env.local
   ```

2. For the backend, copy `backend/backend.env.example` to `backend/.env` (Compose provides its own container environment values):
   ```
   cp backend/backend.env.example backend/.env
   ```

Edit these files to include your specific configuration values.

Frontend build variables (`NEXT_PUBLIC_API_URL` and `NEXT_PUBLIC_USE_MOCK_API`) are passed as build arguments in production Docker Compose (`docker-compose.yml`) and default to `http://localhost:5000/api` and `false` (live API mode). For development (`docker-compose.dev.yml`), they are passed as container environment variables.

## Running in Production Mode

The production stack requires a `JWT_SECRET` and has no default: Compose stops with an error until it is set. Put it in a `.env` file at the repository root (ignored by Git) or export it in your shell. Generate a value with:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

The development and seed stacks use a fixed, publicly known secret, so do not expose them outside your machine.

To build and start all services in production mode:

```bash
docker-compose up -d
```

This will start three containers:
- MongoDB database
- Backend Express.js API
- Frontend Next.js application

To view the logs:

```bash
docker-compose logs -f
```

To stop all services:

```bash
docker-compose down
```

## Running in Development Mode

For development with hot-reloading:

```bash
docker-compose -f docker-compose.dev.yml up -d
```

This configuration mounts your local directories into the containers, enabling hot-reloading when you make changes to the code.

To stop the development environment:

```bash
docker-compose -f docker-compose.dev.yml down
```

## Seeding the Database

To populate the database with sample data:

```bash
docker-compose -f docker-compose.seed.yml up -d
```

This will:
1. Start a MongoDB container
2. Run the seeder script to populate the database with sample data

To view the seeding logs:

```bash
docker-compose -f docker-compose.seed.yml logs -f seed
```

To stop and remove the seeding containers:

```bash
docker-compose -f docker-compose.seed.yml down
```

## Accessing the Services

- Frontend: http://localhost:3000
- Backend API: http://localhost:5000
- MongoDB: mongodb://localhost:27017

## Docker Volumes

The following Docker volumes are created:

- `mongodb_data` - Persists MongoDB data in production
- `mongodb_data_dev` - Persists MongoDB data in development
- `mongodb_data_seed` - Used during the seeding process

## Useful Docker Commands

```bash
# View running containers
docker ps

# View all containers (including stopped ones)
docker ps -a

# View Docker images
docker images

# View Docker volumes
docker volume ls

# View Docker networks
docker network ls

# Remove all unused containers, networks, images, and volumes
docker system prune -a --volumes

# View container logs
docker logs <container_id_or_name>

# Execute a command in a running container
docker exec -it <container_id_or_name> <command>

# Example: Access MongoDB shell in the container
docker exec -it flood-emergency-mongodb mongosh
```

## Troubleshooting

### Connection Issues

If the frontend cannot connect to the backend, check:

1. The `NEXT_PUBLIC_API_URL` environment variable in the frontend configuration
2. Network configuration in Docker Compose
3. That the backend container is running properly

### Database Connection Issues

If the backend cannot connect to MongoDB, check:

1. The `MONGODB_URI` environment variable in the backend configuration
2. That the MongoDB container is running properly
3. Network configuration in Docker Compose

### Container Startup Issues

If containers fail to start:

1. Check the logs: `docker-compose logs -f`
2. Verify that ports are not already in use on your host machine
3. Ensure Docker has sufficient resources allocated