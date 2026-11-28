# DevOps KT3

Node.js application and GitHub Actions CI/CD pipeline for the third DevOps control point.

## Routes

- `GET /` returns `KT3 App`.
- `GET /health` returns `{ "status": "ok" }`.

## Local checks

```bash
npm ci
npm run lint
npm test
docker build -t kt3-app:test .
docker run -d --name kt3-app-test kt3-app:test
docker exec kt3-app-test node -e "fetch('http://localhost:3000/health').then(r => r.text()).then(console.log)"
```

The workflow runs lint, tests with a PostgreSQL service container, and publishes the Docker image to GHCR only after a successful push to `main`.
