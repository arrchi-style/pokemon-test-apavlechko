# Pokémon Battle Simulator API

A scalable REST API built with **Node.js**, **TypeScript**, **Express**, and **MongoDB** that simulates turn-based Pokémon team battles. The application validates incoming requests, automatically seeds the Pokémon dataset, and generates detailed battle logs for every simulation.

---

## 🚀 Features

- Turn-based Pokémon battle simulation
- Team vs Team combat engine
- Request validation using **Zod**
- Centralized error handling
- Automatic MongoDB seeding on application startup
- Dockerized development environment
- Integration testing with **Jest** and **Supertest**
- TypeScript with strict typing

---

## 🛠️ Tech Stack

| Technology | Description |
|------------|-------------|
| Node.js 20 | Runtime |
| TypeScript | Programming language |
| Express | REST API Framework |
| MongoDB | Database |
| Mongoose | ODM |
| Zod | Request validation |
| Jest + Supertest | Integration testing |
| Docker & Docker Compose | Containerization |

---

## 📦 Project Structure

```text
.
├── data/                   # Pokémon dataset
├── src/
│   ├── config/             # Environment configuration
│   ├── controllers/        # Request handlers
│   ├── middlewares/        # Validation & error handling
│   ├── models/             # Mongoose models
│   ├── routes/             # API routes
│   ├── services/           # Business logic
│   ├── tests/              # Integration tests
│   ├── types/              # Shared TypeScript types
│   ├── utils/              # Seeder & utilities
│   └── validators/         # Zod schemas
├── Dockerfile
├── docker-compose.yml
├── package.json
└── tsconfig.json
```

---

## 🏃 Getting Started

### Prerequisites

Make sure you have installed:

- Docker
- Docker Compose

---

### Clone the repository

```bash
git clone <repository-url>
cd pokemon-test-apavlechko
```

---

### Environment Variables

The application is preconfigured with default values.

Optionally, create a `.env` file:

```env
PORT=3000
MONGO_URI=mongodb://mongo:27017/pokemon
```

---

### Run the application

Build and start all containers:

```bash
docker compose up --build
```

The API will be available at:

```
http://localhost:3000
```

On startup the application automatically:

- starts MongoDB
- waits until the database becomes healthy
- seeds the Pokémon dataset (if needed)
- starts the API server

---

## 🧪 Running Tests

Integration tests can be executed inside Docker:

```bash
npm run test:docker
```

---

## 🔌 API Documentation

### Simulate Battle

```
POST /api/battle
```

### Request Body

```json
{
  "teamAIds": [1, 4, 7],
  "teamBIds": [2, 5, 8]
}
```

### Success Response (200)

```json
{
  "winnerTeam": "Team B",
  "survivingPokemon": [
    "Ivysaur"
  ],
  "log": [
    {
      "type": "system",
      "message": "--- Round 1: Bulbasaur vs Venusaur ---"
    },
    {
      "type": "attack",
      "attacker": "Venusaur",
      "defender": "Bulbasaur",
      "damageDealt": 22,
      "defenderHpRemaining": 83,
      "isCritical": false
    },
    {
      "type": "system",
      "message": "Bulbasaur fainted!"
    }
  ]
}
```

### Validation Error (400)

```json
{
  "status": "error",
  "statusCode": 400,
  "message": "Validation failed: teamBIds: teamBIds cannot be empty"
}
```

---

## ⚔️ Battle Rules

- Battles are fought sequentially using the Pokémon order supplied by each team.
- Each Pokémon fights until it faints.
- Damage is calculated from the Pokémon's stats.
- Critical hits are supported.
- When a Pokémon faints, the next Pokémon from the same team enters the battle.
- The battle ends when one team has no remaining Pokémon.
- The API returns the winning team, surviving Pokémon, and a detailed combat log.

---

## 🏗️ Design Decisions

The application follows a layered architecture:

```
Client
   │
   ▼
Routes
   │
   ▼
Controllers
   │
   ▼
Services
   │
   ▼
MongoDB
```

Key architectural decisions:

- Business logic is isolated inside services.
- Controllers only orchestrate requests and responses.
- Validation is performed before controller execution.
- Global error middleware ensures consistent API responses.
- MongoDB is seeded automatically during application startup.
- Docker healthchecks guarantee the database is ready before the API starts.

---

## 📌 Assumptions

- Pokémon IDs provided in the request must exist in the database.
- Teams cannot be empty.
- Duplicate Pokémon IDs within the same team are not allowed.
- A Pokémon can only participate once per battle.
- Battles continue until one team has no remaining Pokémon.

---

## ⏱️ Time Constraints & Future Improvements

Given the **5-hour** time limit for this challenge, the primary focus was on delivering a clean, maintainable architecture with strict typing, request validation, database persistence, and automated integration testing.

With additional development time, the following improvements would be implemented:

- Pokémon type effectiveness (Fire, Water, Grass, etc.)
- Speed-based turn ordering
- Status effects and abilities
- MongoDB indexing for improved performance
- Unit tests for the battle engine
- OpenAPI (Swagger) documentation
- GitHub Actions CI/CD pipeline
- Load and performance testing