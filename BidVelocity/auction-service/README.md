# BidVelocity Auction Service

## Purpose

Manages the complete auction lifecycle.

## Port

8082

## Responsibilities

- Create auctions
- Update scheduled auctions
- Activate auctions
- Close auctions
- Cancel auctions
- Track auction status
- Determine auction winner
- Trigger payment settlement

## Auction States

SCHEDULED
ACTIVE
CLOSED
CANCELLED

## Database

PostgreSQL database configured with `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER`, and `DB_PASSWORD` environment variables.

## Service Communication

Auction Service communicates with:

- Bidding Service
- Payment Service

using OpenFeign and Eureka.

## Technology

- Spring Boot
- Spring Data JPA
- PostgreSQL
- Eureka
- OpenFeign
- Scheduling
- Java 21