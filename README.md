# EduLive

### Live Streaming Learning Platform

## Overview

EduLive is a full-stack e-learning platform that combines **recorded
courses** and **live interactive sessions** within a scalable,
production-ready architecture.

The system is built using:

- Clean Architecture
- CQRS (Command Query Responsibility Segregation)
- SOLID Principles
- Dependency Injection
- Modular Domain-driven structure

Designed for maintainability, scalability, and real-time interaction.

---

## Core Features

### Learning Experience

- Live streaming courses (HLS / MPEG-DASH)
- Real-time WebRTC sessions
- Recorded course playback
- Ratings & reviews
- Follow teachers & course notifications

### Enrollment System

- Single course enrollment
- Cart-based multi-course enrollment
- Strategy-based pricing & validation

### Security

- JWT + Refresh Tokens
- Password hashing (bcrypt)
- Rate limiting
- SQL Injection protection (ORM)
- XSS protection
- CORS policy enforcement
- HTTPS

---

## System Architecture

The project follows Clean Architecture layering:

    Frameworks & UI
        ↓
    Interface Adapters
        ↓
    Use Cases (Application Layer)
        ↓
    Entities (Core Business Rules)

### Architectural Principles

- Dependencies always point inward
- Business logic isolated from frameworks
- Infrastructure can be replaced without affecting core logic
- DTO-based boundary crossing
- Full separation between read and write models (CQRS)

---

## Backend Structure (NestJS)

    modules/
     ├── domain/
     │    ├── entities
     │    ├── use-cases
     │    ├── DTOs
     │    ├── models
     │    ├── strategies
     │    └── abstract-repositories
     │
     ├── infrastructure/
     │    ├── database-entities
     │    ├── concrete-repositories
     │    └── external-services
     │
     └── presentation/
          └── graphql-resolvers

### Implemented Patterns

- Repository Pattern
- Strategy Pattern
- Template Method
- Observer Pattern (notifications)
- Adapter Pattern
- Dependency Injection
- Decorators (GraphQL, Guards, Validation)

---

## Frontend Structure (React + TypeScript)

    modules/
     ├── domain/
     │    ├── DTOs
     │    ├── models
     │    ├── queries
     │    ├── mutations
     │    └── use-cases
     │
     ├── frameworks/
     │    └── hooks
     │
     ├── services
     ├── IOC
     └── UI/
          ├── components
          ├── layouts
          ├── routes
          └── store

### Frontend Design Concepts

- Domain-oriented modular design
- Apollo GraphQL integration
- React Query for server-state management
- Tailwind utility-first styling
- Strict TypeScript typing

---

## Streaming & Real-Time Communication

### Adaptive Streaming

- HLS for Apple ecosystem compatibility
- MPEG-DASH for cross-platform adaptive streaming
- Segmented media delivery
- Bandwidth-aware quality switching

### WebRTC Flow

1.  Offer / Answer exchange
2.  STUN for public IP discovery
3.  TURN fallback relay
4.  Peer-to-peer media transmission

---

## Tech Stack

### Frontend

- React
- TypeScript
- Apollo GraphQL
- React Query
- React Router
- Tailwind CSS

### Backend

- NestJS
- Node.js
- GraphQL
- PostgreSQL
- TypeORM
- WebRTC
- FFmpeg

### Deployment

- Frontend → Vercel
- Backend → Render
- Database → Render PostgreSQL

---

## Deployment Architecture

    Client (Browser)
          ↓
    Vercel (Frontend)
          ↓
    Render (NestJS Backend)
          ↓
    Render PostgreSQL Database

CI/CD enabled through GitHub integration.

---

## Scalability Vision

Planned improvements:

- Microservices migration
- Horizontal scaling
- CDN optimization for streaming
- AI-powered recommendations
- Advanced analytics dashboard
- Event-driven architecture expansion

---

## Design Goals

- Maintainable long-term architecture
- Clear domain separation
- Real-time interactive learning
- High security standards
- Framework-independent core logic

---

## Live Demo

https://edulive.vercel.app

---

Built for real-world scalability and clean engineering standards.
