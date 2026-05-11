# App Core — Product Requirements Document

## Goals and Background Context

Provide a stable, observable API for the platform. Uptime monitors need a reliable probe endpoint.

## Requirements

### Functional

FR1: The API must expose a `GET /health` endpoint that returns HTTP 200.

### Non Functional

NFR1: Response time under 50 ms at p99.

## Epic List

- Epic 1: Health Endpoint — add `/health` route with tests.

## Epic Details

### Epic 1: Health Endpoint

**Stories:**
- Story 1.1: Add health route — implement `GET /health` returning `{ status: "ok" }`.
