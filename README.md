# Secure Microservices Application

This project demonstrates a secure microservices architecture using Spring Boot, React, and Keycloak.

## Architecture

- **Frontend**: React (Vite) + TailwindCSS
- **API Gateway**: Spring Cloud Gateway (Port 8080)
- **Identity Provider**: Keycloak (Port 8180)
- **Microservices**:
  - `product-service`: Manages product catalog (Port 8081 internal)
  - `order-service`: Manages orders (Port 8082 internal)
- **Databases**: PostgreSQL per service.

## Prerequisites

- Docker & Docker Compose
- Java 17+ (for local dev)
- Node.js 18+ (for local dev)

## Setup & Run

1.  **Clone the infrastructure**:
    ```bash
    git clone <url>
    cd <project-folder>
    ```

2.  **Start Services via Docker Compose**:
    ```bash
    docker-compose up --build -d
    ```
    This will start Keycloak, Postgres databases, Backend Services, and Frontend.

3.  **Access the Application**:
    - **Frontend**: [http://localhost:3000](http://localhost:3000)
    - **Keycloak Admin**: [http://localhost:8180](http://localhost:8180) (user: admin, pass: admin)
    - **API Gateway**: [http://localhost:8080](http://localhost:8080)

## Configuration

### Keycloak Setup (Manual Step)
1.  Log in to Keycloak Admin Console.
2.  Create a Realm `microservices-realm`.
3.  Create a Client `frontend-client` (Public access, Redirect URIs: `http://localhost:3000/*`).
4.  Create Roles: `ADMIN`, `CLIENT`.
5.  Create Users and assign roles.

## Development

- **Backend**: Each service is a standard Maven Spring Boot project.
- **Frontend**: React app in `frontend` folder.
