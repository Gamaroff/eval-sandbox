---
id: story.1.1.add-health-route
title: "Add health route"
status: ready-for-development
epic: epic.1.health-endpoint
---

# Story 1.1: Add health route

**Status:** Ready for Development

## Story

As a platform operator
I want `GET /health` to return `200 { status: "ok" }`
So that uptime monitors can probe the service without triggering business logic.

## Acceptance Criteria

- [ ] `GET /health` returns HTTP 200
- [ ] Response body is `{ "status": "ok" }`
- [ ] No authentication required
- [ ] A Jest test covers the happy path

## Dev Notes

- Add the route in `src/index.js` or extract to `src/routes/health.js`
- Install `jest` + `supertest` as dev dependencies for the test
- Express is already bootstrapped in `src/index.js`

## Tasks / Subtasks

- [ ] Add `/health` route handler
- [ ] Write Jest test using supertest
- [ ] Ensure route is registered before `app.listen`
