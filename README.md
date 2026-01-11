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

- **Frontend**: React app in `frontend` folder.

## 6. Architecture Diagrams

### A. Global Architecture

```mermaid
graph TD
    User((Client / Browser)) --> ReactApp
    ReactApp[React Frontend] -->|REST + JWT| Gateway[API Gateway :8080]
    Gateway -->|Auth Check| Keycloak[Keycloak :8180]
    Gateway -->|/api/products| Product[Product Service :8081]
    Gateway -->|/api/orders| Order[Order Service :8082]
    Order -->|Feign Client| Product
    Product --> DB1[(Product DB)]
    Order --> DB2[(Order DB)]
```

### B. Order Process Sequence

```mermaid
sequenceDiagram
    actor Client
    participant Frontend
    participant Gateway
    participant OrderService
    participant ProductService

    Client->>Frontend: Add to Cart & Checkout
    Frontend->>Gateway: POST /orders (Items List)
    Gateway->>OrderService: Proxy Request
    loop Every Item
        OrderService->>ProductService: Check Stock & Price
        ProductService-->>OrderService: Product Details
    end
    OrderService->>OrderService: Calculate Total
    OrderService-->>Gateway: Order Created
    Gateway-->>Frontend: 201 OK
    Frontend-->>Client: Success Alert
```

## 7. Security Tool Captures

### Static Code Analysis (SonarQube)
*(Place your SonarQube Dashboard screenshot here)*
`![SonarQube Dashboard](screenshots/sonar_dashboard.png)`

### Dependency Analysis (OWASP)
1. Run: `mvn dependency-check:check`
2. Open: `target/dependency-check-report.html`
*(Place your report screenshot here)*
`![OWASP Report](screenshots/owasp_report.png)`

### Container Scanning (Trivy)
1. Run: `trivy image devoirbousselham-product-service`
*(Place your terminal screenshot here)*
`![Trivy Scan](screenshots/trivy_scan.png)`

