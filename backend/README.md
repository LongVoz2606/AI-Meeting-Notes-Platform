# Backend

Java backend for the platform, organized as microservices.

## Structure

```text
backend/
	services/
		identity-service/
			src/main/java/tech/app/identityservice/
				bootstrap/
				controller/
				domain/
				repository/
				service/
		workspace-service/
		media-service/
		meeting-intelligence-service/
		task-service/
		analytics-service/
```

## Responsibility Split

- Backend developer owns service boundaries, API contracts, data ownership, messaging, and integration between services.
- Each service should own its own domain logic and storage model.
- Each service should use the same package layers: `bootstrap`, `controller`, `domain`, `repository`, and `service`.
