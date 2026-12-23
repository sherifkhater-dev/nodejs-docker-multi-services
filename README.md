# Node.js Docker Multi-Services

A containerized Node.js application built with Docker and Docker Compose. This project demonstrates how to run a Node.js application alongside multiple services using separate development and production configurations.

## 🚀 Technologies Used

- **Node.js** – JavaScript runtime.
- **Express.js** – Web application framework.
- **Docker** – Application containerization.
- **Docker Compose** – Multi-container orchestration.
- **MongoDB** – NoSQL database.
- **Mongo Express** – MongoDB web-based administration interface.
- **PostgreSQL** – Relational database.
- **Redis** – In-memory data store.
- **Nginx** – Reverse proxy.
- **Mongoose** – MongoDB object modeling.
- **node-postgres (pg)** – PostgreSQL client.
- **node-redis** – Redis client.

## 🏗️ Architecture

The application runs the following services:

| Service | Description | Port |
|---|---|---|
| Node.js | Express application | 4000 |
| MongoDB | NoSQL database | 27017 |
| Mongo Express | MongoDB web interface | 8081 |
| Redis | In-memory data store | 6379 |
| PostgreSQL | Relational database | 5432 |
| Nginx | Reverse proxy | 8082 (host) / 80 (container) |

### Request Flow

```text
Browser
   |
   v
 Nginx
   |
   v
Node.js (Express)
   |
   +------ MongoDB
   |
   +------ PostgreSQL
   |
   +------ Redis
```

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

## 🔧 Environment Variables

Create a `.env` file in the project root:

```env
PORT=4000
DB_PASSWORD=example
MONGO_URI=mongodb://root:example@mongo:27017/?authSource=admin
POSTGRES_URI=postgresql://root:example@postgres:5432/mydatabase
REDIS_URI=redis://redis:6379
```

**Note:** These are development credentials for local testing only. Do not use them in production.

## ▶️ Running the Application

### Development Mode

```bash
docker compose -f docker-compose.yml -f docker-compose.dev.yml up --build -d
```

Development mode uses Nodemon and a bind mount to reflect source code changes.

### Production Mode

```bash
docker compose -f docker-compose.yml -f docker-compose.prod.yml up --build -d
```

Production mode installs production dependencies only and runs the application using Node.js.

## 🌐 Accessing the Services

After starting the containers:

| Service | URL |
|---|---|
| Node.js Application | http://localhost:4000 |
| Application through Nginx | http://localhost:8082 |
| Mongo Express | http://localhost:8081 |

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

Database data is preserved when containers are stopped or recreated.

## 🛑 Stopping the Containers

```bash
docker compose -f docker-compose.yml -f docker-compose.dev.yml down
```

For production:

```bash
docker compose -f docker-compose.yml -f docker-compose.prod.yml down
```

To remove containers and networks without deleting database volumes, use the corresponding `down` command without `-v`.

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

## 👨‍💻 Author

**Sherif Khater**

Full Stack JavaScript Developer | React.js | Node.js | Express.js

GitHub: [@sherifkhater-dev](https://github.com/sherifkhater-dev)
