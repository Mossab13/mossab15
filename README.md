# 🛒 NovaMart — E-Commerce Microservices Platform

A production-ready e-commerce application built with **microservices architecture**, designed for learning and practicing **DevOps tools** including Docker, Kubernetes, CI/CD, and infrastructure as code.

## 🏗️ Architecture

```
┌─────────────┐     ┌──────────────────┐     ┌─────────────────┐
│   Frontend   │────▶│  Product Service  │     │  Order Service   │
│  (React/Nginx)│    │  (Node.js/Express)│     │ (Node.js/Express)│
│   Port: 80   │────▶│    Port: 3001     │◀───▶│   Port: 3002     │
└─────────────┘     └────────┬─────────┘     └───────┬─────────┘
                              │                       │
                              ▼                       ▼
                        ┌──────────┐           ┌──────────┐
                        │ MongoDB  │           │ MongoDB  │
                        │ Products │           │ Orders   │
                        └──────────┘           └──────────┘
```

## 📁 Project Structure

```
ecommerce/
├── frontend/                    # React SPA (Vite + Nginx)
│   ├── src/
│   ├── Dockerfile               # Multi-stage: Node build → Nginx
│   ├── nginx.conf               # Reverse proxy to APIs
│   └── package.json
├── services/
│   ├── product-service/         # Product CRUD Microservice
│   │   ├── src/
│   │   ├── tests/               # Jest unit tests
│   │   ├── Dockerfile           # Multi-stage: non-root user
│   │   └── package.json
│   └── order-service/           # Order Management Microservice
│       ├── src/
│       ├── Dockerfile
│       └── package.json
├── k8s/                         # Kubernetes Manifests
│   ├── namespace.yaml
│   ├── configmap.yaml
│   ├── mongodb-deployment.yaml
│   ├── product-service-deployment.yaml
│   ├── order-service-deployment.yaml
│   ├── frontend-deployment.yaml
│   └── ingress.yaml
├── .github/workflows/
│   └── ci-cd.yml                # GitHub Actions Pipeline
├── docker-compose.yml           # Local development orchestration
├── Jenkinsfile                  # Jenkins Pipeline (alternative)
└── README.md
```

---

## 🚀 Quick Start

### Option 1: Docker Compose (Recommended)

Run the entire system with a single command:

```bash
# Build and start all services
docker-compose up --build

# Seed the database with sample products
docker-compose run --rm seed

# Access the app
# Frontend:        http://localhost
# Product API:     http://localhost:3001/api/products
# Order API:       http://localhost:3002/api/orders
```

### Option 2: Run Locally (Development)

```bash
# 1. Start MongoDB (must be running on localhost:27017)
mongod

# 2. Start Product Service
cd services/product-service
npm install
npm run seed    # Seed sample data
npm run dev     # Runs on port 3001

# 3. Start Order Service (new terminal)
cd services/order-service
npm install
npm run dev     # Runs on port 3002

# 4. Start Frontend (new terminal)
cd frontend
npm install
npm run dev     # Runs on port 3000 with API proxy
```

---

## 🔧 DevOps Tools You Can Practice

### 🐳 Docker
- **Multi-stage builds** in all Dockerfiles (reduces image size)
- **Non-root users** for security best practices
- **Health checks** configured in every container
- **`.dockerignore`** files to keep images lean

```bash
# Build individual images
docker build -t product-service ./services/product-service
docker build -t order-service ./services/order-service
docker build -t frontend ./frontend

# Run full stack
docker-compose up --build -d
docker-compose ps        # Check status
docker-compose logs -f   # Follow logs
docker-compose down      # Stop everything
```

### ☸️ Kubernetes
- **Deployments** with replicas, resource limits, readiness & liveness probes
- **Services** (ClusterIP) for internal communication
- **ConfigMaps & Secrets** for configuration management
- **Ingress** for external access routing
- **PersistentVolumeClaim** for MongoDB data persistence

```bash
# Deploy to a Kubernetes cluster
kubectl apply -f k8s/namespace.yaml
kubectl apply -f k8s/

# Check status
kubectl -n ecommerce get all
kubectl -n ecommerce get ingress

# Scale services
kubectl -n ecommerce scale deployment/product-service --replicas=3

# View logs
kubectl -n ecommerce logs -f deployment/product-service

# Rolling update
kubectl -n ecommerce rollout restart deployment/product-service
kubectl -n ecommerce rollout status deployment/product-service
```

### 🔄 CI/CD

#### GitHub Actions (`.github/workflows/ci-cd.yml`)
- Runs tests for all services in parallel
- Builds and pushes Docker images to GitHub Container Registry
- Deploys to Kubernetes on `main` branch

#### Jenkins (`Jenkinsfile`)
- Parallel test and build stages
- Docker image build and push
- Kubernetes deployment with rollout verification

### 🏗️ Terraform (Infrastructure as Code)
You can extend this project with Terraform to provision:
- AWS EKS / GCP GKE / Azure AKS cluster
- Container registries (ECR, GCR, ACR)
- Load balancers and networking
- MongoDB Atlas cluster

### 📊 Monitoring (Extensible)
Ideas for adding observability:
- **Prometheus** + **Grafana** for metrics
- **ELK Stack** (Elasticsearch, Logstash, Kibana) for logs
- **Jaeger** for distributed tracing

---

## 📡 API Endpoints

### Product Service (Port 3001)

| Method | Endpoint             | Description          |
|--------|----------------------|----------------------|
| GET    | `/api/products`      | List all products    |
| GET    | `/api/products/:id`  | Get single product   |
| POST   | `/api/products`      | Create product       |
| PUT    | `/api/products/:id`  | Update product       |
| DELETE | `/api/products/:id`  | Delete product       |
| GET    | `/health`            | Health check         |

### Order Service (Port 3002)

| Method | Endpoint                 | Description         |
|--------|--------------------------|---------------------|
| GET    | `/api/orders`            | List all orders     |
| GET    | `/api/orders/:id`        | Get single order    |
| POST   | `/api/orders`            | Create order        |
| PATCH  | `/api/orders/:id/status` | Update order status |
| DELETE | `/api/orders/:id`        | Cancel order        |
| GET    | `/health`                | Health check        |

---

## 🧪 Testing

```bash
# Product Service tests
cd services/product-service
npm test

# Run with coverage
npm test -- --coverage
```

---

## 📝 Environment Variables

| Variable             | Service         | Default                                      |
|----------------------|-----------------|----------------------------------------------|
| `PORT`               | All backends    | 3001 / 3002                                  |
| `MONGO_URI`          | All backends    | `mongodb://localhost:27017/ecommerce_*`      |
| `PRODUCT_SERVICE_URL`| Order Service   | `http://localhost:3001`                       |
| `NODE_ENV`           | All backends    | `development`                                |
| `VITE_API_BASE`      | Frontend        | (empty, uses proxy in dev)                   |

---

## 📄 License

MIT — Feel free to use this project for learning and practice!
