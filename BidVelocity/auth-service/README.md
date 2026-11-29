# BidVelocity Auth Service

## Purpose

Handles user registration, authentication and JWT generation.

## Port

8081

## Responsibilities

- User registration
- Password encryption
- User authentication
- JWT generation
- Role management
- Authentication validation

## Database

PostgreSQL database configured with `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER`, and `DB_PASSWORD` environment variables.

## Main APIs

POST /api/auth/register
POST /api/auth/login

## Technology

- Spring Boot
- Spring Security
- JWT
- Spring Data JPA
- PostgreSQL
- Eureka
- Java 21