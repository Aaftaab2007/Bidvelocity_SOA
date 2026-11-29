# BidVelocity

BidVelocity is a microservices-based online auction platform developed using Spring Boot and Spring Cloud.

## Architecture

Client
↓
API Gateway
↓
Microservices

- Auth Service
- Auction Service
- Bidding Service
- Payment Service

Eureka Server provides service discovery.

## Services

| Service | Port | Responsibility |
|---|---:|---|
| Eureka Server | 8761 | Service Discovery |
| API Gateway | 8080 | Routing & Security |
| Auth Service | 8081 | Authentication |
| Auction Service | 8082 | Auction Management |
| Bidding Service | 8083 | Bidding |
| Payment Service | 8084 | Payments |

## Technologies

- Java 21
- Spring Boot 4.1.1
- Spring Cloud 2025.1.2
- Spring Security
- JWT
- Spring Cloud Gateway
- Eureka
- OpenFeign
- Spring Data JPA
- PostgreSQL
- WebSocket/STOMP
- Maven
- Actuator

## Architecture Principles

- Independent microservices
- PostgreSQL persistence for backend services
- Eureka service discovery locally; direct public service URLs on Render's free tier
- API Gateway as the client entry point
- JWT-based authentication
- REST/Feign communication
- Real-time WebSocket bidding
- Centralized request routing
- Health monitoring using Actuator

## Render Deployment

The repository-root `render.yaml` deploys the frontend, API gateway, backend
services, and PostgreSQL database as one Render Blueprint. The static frontend
build uses `VITE_API_BASE_URL` to reach the gateway at
`https://bidvelocity-gateway.onrender.com`.

The Blueprint uses Render's free plans. Free web services sleep after 15 minutes
of inactivity and share a 750-instance-hour monthly workspace allowance. The
free PostgreSQL database expires after 30 days; upgrade it before it expires to
keep the database and its data.