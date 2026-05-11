---
id: story.1.1.add-health-route
title: "Add health route"
status: ready-for-review
epic: epic.1.health-endpoint
github_issue: 1
---

# Story 1.1: Add health route

**Status:** Ready for Review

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

- [x] Add `/health` route handler
- [x] Write Jest test using supertest
- [x] Ensure route is registered before `app.listen`

## Dev Agent Record

**Implementation Summary:** Added `GET /health` route returning `200 { status: "ok" }`. Extracted route to `src/routes/health.js`, registered in `src/index.js` before `app.listen`. Installed `jest` and `supertest` as devDeps, scoped test runner to `src/` to avoid picking up skill test files.

**Start Date:** 2026-05-11
**Completion Date:** 2026-05-11

### Implementation Approach

- Extracted health route to `src/routes/health.js` using Express Router for clean separation
- Updated `src/index.js` to require and `app.use()` the router before `app.listen`
- Installed `jest@^30` and `supertest@^7` as devDependencies
- Set `"test": "jest"` in package.json scripts
- Added `jest.testMatch` config scoped to `<rootDir>/src/**/*.test.js` to prevent jest from scanning `.agents/skills/` test files
- Co-located test at `src/routes/health.test.js` using supertest against the exported `app`

### Testing Results

1/1 tests passing. Test covers happy path: HTTP 200 + `{ status: "ok" }` body.

### File List

- `src/routes/health.js` — created
- `src/routes/health.test.js` — created
- `src/index.js` — modified (added router import and registration)
- `package.json` — modified (added jest/supertest devDeps, test script, jest config)

### Change Log

| Date | Change |
|------|--------|
| 2026-05-11 | Implemented health route, tests, jest config |
