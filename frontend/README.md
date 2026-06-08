# Frontend

React frontend for the platform, organized as one portal shell.

## Structure

```text
frontend/
	src/
		App.tsx
		main.tsx
```

## Responsibility Split

- Frontend developer owns the single portal shell, shared component strategy, data fetching, routing, and state handling.
- The portal shell can switch between auth, workspace, meeting, task, and dashboard areas inside one app.
