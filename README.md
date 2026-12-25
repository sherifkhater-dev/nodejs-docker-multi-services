# Node.js Docker Multi-Services & Swarm Orchestration

A containerized Node.js application built with Docker, Docker Compose, and Docker Swarm. This project demonstrates how to build, run, and manage a multi-service application across development and production environments, including container orchestration, service replication, resource management, and rolling updates.

## 🚀 Technologies Used

- **Node.js** – JavaScript runtime.
- **Express.js** – Web application framework.
- **Docker** – Application containerization.
- **Docker Compose** – Multi-container application management.
- **Docker Swarm** – Container orchestration and service management.
- **Docker Hub** – Container image registry.
- **MongoDB** – NoSQL database.
- **Mongo Express** – MongoDB web-based administration interface.
- **PostgreSQL** – Relational database.
- **Redis** – In-memory data store.
- **Nginx** – Reverse proxy and request routing.
- **Mongoose** – MongoDB object modeling.
- **node-postgres (pg)** – PostgreSQL client.
- **node-redis** – Redis client.
- **Watchtower** – Automated container image monitoring and updates.

## 🏗️ Architecture

The application consists of multiple services managed through Docker Compose and Docker Swarm.

| Service | Description | Port |
|---|---|---|
| Node.js | Express application (3 replicas) | 4000 (internal) |
| MongoDB | NoSQL database | 27017 (internal) |
| Mongo Express | MongoDB web interface | 8081 |
| Redis | In-memory data store | 6379 (internal) |
| PostgreSQL | Relational database | 5432 |
| Nginx | Reverse proxy | 80 |
| Watchtower | Container image monitoring | Internal |

### Request Flow

```text
                  Browser
                     |
                     v
                  Nginx
                 Port 80
                     |
                     v
             Docker Swarm Service
                     |
          +----------+----------+
          |          |          |
          v          v          v
        Node.js    Node.js    Node.js
        Replica 1  Replica 2  Replica 3
          |          |          |
          +----------+----------+
                     |
          +----------+----------+
          |          |          |
          v          v          v
       MongoDB   PostgreSQL   Redis
```

Nginx acts as a reverse proxy, forwarding incoming HTTP requests to the Node.js application.

Docker Swarm manages the Node.js service replicas and distributes incoming requests through its routing mesh when using the published service endpoint.

## 📁 Project Structure

```text
nodejs-docker-multi-services/
│
├── nginx/
│   └── default.conf
│
├── src/
│   └── app.js
│
├── .dockerignore
├── .gitignore
├── Dockerfile
├── docker-compose.yml
├── docker-compose.dev.yml
├── docker-compose.prod.yml
├── package.json
└── package-lock.json
```

## ⚙️ Prerequisites

Make sure you have installed:

- Docker Desktop
- Docker Compose
- Docker Hub account (for image publishing)

## 🔧 Environment Variables

Create a `.env` file in the project root:

```env
PORT=4000
DB_PASSWORD=example
MONGO_URI=mongodb://root:example@mongo:27017/?authSource=admin
POSTGRES_URI=postgresql://root:example@postgres:5432/mydatabase
REDIS_URI=redis://redis:6379
```

**Note:** These are development credentials for local testing only. Use secure credentials and proper secrets management in production.

## ▶️ Running with Docker Compose

### Development Mode

```bash
docker compose -f docker-compose.yml -f docker-compose.dev.yml up --build -d
```

Development mode uses Nodemon and bind mounts to reflect source code changes without rebuilding the image.

### Production Mode

```bash
docker compose -f docker-compose.yml -f docker-compose.prod.yml up --build -d
```

Production mode installs production dependencies only and runs the application using Node.js.

## 🐳 Docker Hub

The application image is published to Docker Hub:

**Image:** `sherift866/express-node-app`

### Build the Image

```bash
docker compose -f docker-compose.yml -f docker-compose.prod.yml build
```

### Push the Image

```bash
docker compose -f docker-compose.yml -f docker-compose.prod.yml push node-app
```

## 🐝 Docker Swarm

The project also demonstrates deploying and managing the application using Docker Swarm.

### Initialize Swarm

```bash
docker swarm init
```

This initializes a Swarm cluster and makes the current Docker Engine a Manager node.

### Deploy the Stack

```bash
docker stack deploy -c docker-compose.yml -c docker-compose.prod.yml express-app
```

The command deploys the application stack using both Compose configuration files.

### Swarm Features Implemented

**1. Service Replication**

The Node.js service runs with three replicas:

```yaml
deploy:
  replicas: 3
```

**2. Resource Management**

CPU and memory limits and reservations are configured for the Node.js service:

```yaml
resources:
  limits:
    cpus: "0.50"
    memory: 512m
  reservations:
    cpus: "0.25"
    memory: 256m
```

**3. Restart Policy**

```yaml
restart_policy:
  condition: on-failure
```

Swarm restarts failed tasks according to the configured policy.

**4. Rolling Updates**

```yaml
update_config:
  parallelism: 2
  delay: 10s
  order: stop-first
```

This configures rolling updates, controlling how many tasks are updated at a time and the delay between update batches.

**5. Rollback Configuration**

```yaml
rollback_config:
  parallelism: 1
  delay: 5s
  order: stop-first
```

Configures how Swarm performs a rollback when an update needs to be reverted.

### Managing the Stack

List deployed stacks:

```bash
docker stack ls
```

List services:

```bash
docker stack services express-app
```

List stack tasks:

```bash
docker stack ps express-app
```

Display the merged configuration:

```bash
docker stack config -c docker-compose.yml -c docker-compose.prod.yml
```

Remove the stack:

```bash
docker stack rm express-app
```

## 🔄 Updating the Swarm Service

After building and pushing a new image version to Docker Hub, the Swarm service must be updated to use the new image.

Redeploy the stack:

```bash
docker stack deploy -c docker-compose.yml -c docker-compose.prod.yml express-app
```

Swarm manages the service update according to the configured update policy.

**Note:** Docker Swarm does not automatically detect new images pushed to Docker Hub just because they use the same image tag. A service update or redeployment is required.

## 🌐 Accessing the Services

When running the production Compose configuration or the Swarm stack with the published ports configured:

| Service | URL |
|---|---|
| Node.js Application through Nginx | http://localhost |
| Mongo Express | http://localhost:8081 |

The Node.js application listens internally on port `4000`. Nginx receives external HTTP requests on port `80` and forwards them to the Node.js service.

Mongo Express credentials:

- Username: `mongoexpressuser`
- Password: `mongoexpresspass`

PostgreSQL and Redis are database services, not web interfaces.

## 🧪 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Stores a sample value in Redis |
| GET | `/data` | Retrieves the stored value from Redis |

## 💾 Data Persistence

Docker named volumes are used to persist database data:

- `mongo-db` – MongoDB data.
- `postgres-db` – PostgreSQL data.

Database data is preserved when containers are stopped or recreated, as long as the named volumes are not deleted.

**Note:** Docker named volumes are local to their Docker Engine by default. In a multi-node Swarm cluster, shared or distributed storage requires additional configuration.

## 🛑 Stopping the Application

### Docker Compose

Development:

```bash
docker compose -f docker-compose.yml -f docker-compose.dev.yml down
```

Production:

```bash
docker compose -f docker-compose.yml -f docker-compose.prod.yml down
```

### Docker Swarm

```bash
docker stack rm express-app
```

Removing the stack does not automatically delete its named volumes.

## 🎯 Learning Objectives

This project was built to practice:

- Dockerfile and Multi-stage Builds.
- Docker Compose and multi-container applications.
- Development and production environments.
- Docker Bind Mounts and Named Volumes.
- Container networking and service discovery.
- Environment variables.
- Nginx reverse proxy configuration.
- Connecting Node.js applications to MongoDB, PostgreSQL, and Redis.
- Building and publishing Docker images to Docker Hub.
- Docker Swarm initialization and stack deployment.
- Service replication and orchestration.
- Resource limits and reservations.
- Restart policies.
- Rolling updates and rollback configurations.
- Managing and monitoring Swarm services.
- Container image monitoring with Watchtower.

## 👨‍💻 Author

**Sherif Khater**

Full Stack JavaScript Developer | React.js | Node.js | Express.js

GitHub: [@sherifkhater-dev](https://github.com/sherifkhater-dev)
