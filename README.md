# AI Meeting Notes Platform

Monorepo scaffold for a meeting intelligence platform designed around microservices and portal-based frontend ownership.

## Architecture Direction

- Backend: Java microservices split by business capability
- Frontend: one React portal shell that routes and orchestrates the backend services

## Product Scope

- Google / GitHub login
- Create workspace
- Upload audio and video files
- AI transcription
- AI meeting summary
- Generate action items
- Assign tasks
- Analytics dashboard

## Current Structure

```text
AI-Meeting-Notes-Platform/
  backend/
    services/  # Java microservices by domain
  frontend/
    src/       # Single portal shell and frontend modules
  docs/      # Architecture and product notes
```

## Next Step

This scaffold is intentionally minimal. The next step is to add build configurations for each service and implement the single frontend portal shell that talks to the backend services.
