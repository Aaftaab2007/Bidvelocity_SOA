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
- MySQL
- WebSocket/STOMP
- Maven
- Actuator

## Architecture Principles

- Independent microservices
- Database per service
- Service discovery through Eureka
- API Gateway as the client entry point
- JWT-based authentication
- REST/Feign communication
- Real-time WebSocket bidding
- Centralized request routing
- Health monitoring using Actuator