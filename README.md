# 🛒 ShopNex — Modern E-Commerce Marketplace

![Docker](https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=for-the-badge&logo=postgresql&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=node.js&logoColor=white)
![React](https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Nginx](https://img.shields.io/badge/Nginx-009639?style=for-the-badge&logo=nginx&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)

A full-stack, containerized e-commerce marketplace built with **React**, **Node.js**, **PostgreSQL**, and **Docker**. Features user authentication, product browsing, cart management, and order processing.

---

## ✨ Features

- 🔐 **JWT Authentication** — Secure login/register with role-based access (admin & customer)
- 🛍️ **Product Catalog** — Browse, search, and filter products across 6 categories
- 🛒 **Shopping Cart** — Add/remove items with real-time quantity management
- 📦 **Order Management** — Place orders, track status, and view order history
- 👨‍💼 **Admin Dashboard** — Manage products, categories, users, and orders
- 📱 **Responsive Design** — Mobile-first UI built with modern React
- 🐳 **Fully Dockerized** — One-command deployment with Docker Compose
- 🗄️ **PostgreSQL** — Robust relational database with full schema and seed data

---

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    Docker Compose                       │
│                                                         │
│  ┌─────────────┐   ┌──────────────┐   ┌─────────────┐  │
│  │  Frontend    │   │   Backend    │   │  Database    │  │
│  │  (Nginx)     │──▶│  (Node.js)   │──▶│ (PostgreSQL) │  │
│  │  Port: 3000  │   │  Port: 5000  │   │  Port: 5432  │  │
│  │             │   │              │   │              │  │
│  │  React SPA   │   │  REST API    │   │  shopnex_db  │  │
│  │  + Reverse   │   │  Express.js  │   │  16-alpine   │  │
│  │    Proxy     │   │  JWT Auth    │   │              │  │
│  └─────────────┘   └──────────────┘   └─────────────┘  │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

**Request Flow:**
1. Browser → Nginx (**:3000**) — serves static React assets
2. Nginx proxies `/api/*` → Node.js backend (**:5000**)
3. Backend queries PostgreSQL (**:5432**) via connection pool
4. Responses flow back through the same chain

---

## 🚀 Quick Start (Docker)

### Prerequisites

- [Docker](https://www.docker.com/get-started) (v20+)
- [Docker Compose](https://docs.docker.com/compose/install/) (v2+)

### Launch

```bash
# Clone the repository
git clone <repo-url>
cd "Auto Scaling E-Commerce website"

# Build and start all services
docker compose up --build -d

# Check service status
docker compose ps

# View logs
docker compose logs -f
```

🎉 **That's it!** Open [http://localhost:3000](http://localhost:3000) in your browser.

### Stop & Clean Up

```bash
# Stop all services
docker compose down

# Stop and remove volumes (resets database)
docker compose down -v
```

---

## 🛠️ Development Setup (Without Docker)

### Prerequisites

- [Node.js](https://nodejs.org/) v20+
- [PostgreSQL](https://www.postgresql.org/) 16+

### Database Setup

```bash
# Create database
createdb shopnex_db

# Run schema and seed data
psql -U postgres -d shopnex_db -f backend/db/init.sql
```

### Backend

```bash
cd backend

# Copy environment template
cp .env.example .env

# Install dependencies
npm install

# Start development server
npm run dev
```

### Frontend

```bash
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

- **Frontend:** [http://localhost:5173](http://localhost:5173) (Vite dev server)
- **Backend API:** [http://localhost:5000](http://localhost:5000)

---

## 📡 API Documentation

### Authentication

| Method | Endpoint              | Description          | Auth     |
| ------ | --------------------- | -------------------- | -------- |
| POST   | `/api/auth/register`  | Register new user    | Public   |
| POST   | `/api/auth/login`     | Login & get JWT      | Public   |
| GET    | `/api/auth/profile`   | Get current user     | Required |

### Products

| Method | Endpoint              | Description          | Auth     |
| ------ | --------------------- | -------------------- | -------- |
| GET    | `/api/products`       | List all products    | Public   |
| GET    | `/api/products/:id`   | Get product details  | Public   |
| POST   | `/api/products`       | Create product       | Admin    |
| PUT    | `/api/products/:id`   | Update product       | Admin    |
| DELETE | `/api/products/:id`   | Delete product       | Admin    |

### Categories

| Method | Endpoint              | Description          | Auth     |
| ------ | --------------------- | -------------------- | -------- |
| GET    | `/api/categories`     | List all categories  | Public   |
| POST   | `/api/categories`     | Create category      | Admin    |

### Cart

| Method | Endpoint              | Description          | Auth     |
| ------ | --------------------- | -------------------- | -------- |
| GET    | `/api/cart`           | Get user's cart      | Required |
| POST   | `/api/cart`           | Add item to cart     | Required |
| PUT    | `/api/cart/:id`       | Update cart item qty | Required |
| DELETE | `/api/cart/:id`       | Remove from cart     | Required |

### Orders

| Method | Endpoint              | Description          | Auth     |
| ------ | --------------------- | -------------------- | -------- |
| GET    | `/api/orders`         | Get user's orders    | Required |
| POST   | `/api/orders`         | Place new order      | Required |
| PUT    | `/api/orders/:id`     | Update order status  | Admin    |

---

## 🔑 Default Credentials

| Role     | Email              | Password   |
| -------- | ------------------ | ---------- |
| Admin    | admin@shopnex.com  | Admin1234  |
| Customer | demo@shopnex.com   | Demo1234   |

> ⚠️ **Important:** Change these credentials in production!

---

## 📁 Project Structure

```
Auto Scaling E-Commerce website/
├── docker-compose.yml          # Docker orchestration
├── .gitignore                  # Git ignore rules
├── .dockerignore               # Docker build context filter
├── README.md                   # This file
│
├── backend/
│   ├── Dockerfile              # Backend container image
│   ├── .env.example            # Environment variable template
│   ├── package.json            # Node.js dependencies
│   ├── db/
│   │   └── init.sql            # Database schema & seed data
│   └── src/
│       ├── app.js              # Express app entry point
│       ├── config/             # DB connection, env config
│       ├── middleware/         # Auth, error handling
│       ├── routes/             # API route definitions
│       └── controllers/       # Route handler logic
│
├── frontend/
│   ├── Dockerfile              # Multi-stage build (Node → Nginx)
│   ├── nginx.conf              # Nginx SPA + reverse proxy config
│   ├── package.json            # Frontend dependencies
│   ├── vite.config.js          # Vite build configuration
│   ├── index.html              # HTML entry point
│   └── src/
│       ├── main.jsx            # React entry point
│       ├── App.jsx             # Root component + routing
│       ├── components/         # Reusable UI components
│       ├── pages/              # Page-level components
│       ├── context/            # React context providers
│       └── services/           # API service functions
│
└── terraform/                  # (Future) Infrastructure as Code
    └── ...
```

---

## 🐳 Docker Services

| Service    | Image              | Port Mapping | Description              |
| ---------- | ------------------ | ------------ | ------------------------ |
| `db`       | postgres:16-alpine | 5432:5432    | PostgreSQL database      |
| `backend`  | node:20-alpine     | 5000:5000    | Express.js REST API      |
| `frontend` | nginx:alpine       | 3000:80      | React SPA + Reverse Proxy|

---

## 🔧 Environment Variables

| Variable       | Default                  | Description                        |
| -------------- | ------------------------ | ---------------------------------- |
| `PORT`         | `5000`                   | Backend server port                |
| `NODE_ENV`     | `development`            | Environment mode                   |
| `DB_HOST`      | `localhost` / `db`       | Database hostname                  |
| `DB_PORT`      | `5432`                   | Database port                      |
| `DB_NAME`      | `shopnex_db`             | Database name                      |
| `DB_USER`      | `postgres`               | Database user                      |
| `DB_PASSWORD`  | `postgres123`            | Database password                  |
| `JWT_SECRET`   | —                        | Secret key for JWT signing         |
| `JWT_EXPIRES_IN`| `7d`                    | JWT token expiration               |
| `CORS_ORIGIN`  | `http://localhost:3000`  | Allowed CORS origin                |

---

## 📄 License

This project is licensed under the **MIT License**. See [LICENSE](LICENSE) for details.

---

<p align="center">
  Built with ❤️ by the ShopNex Team
</p>
