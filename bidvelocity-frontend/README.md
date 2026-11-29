# BidVelocity frontend

React and Vite frontend for the BidVelocity auction platform.

## Deploy on Render

The single Render Blueprint at the repository root deploys the frontend,
backend services, and PostgreSQL database together.

1. In Render, create a Blueprint from the combined repository and deploy it.
2. Set the frontend service's `API_BASE_URL` environment variable to the
   backend API gateway's **public URL**, for example
   `https://bidvelocity-gateway.onrender.com` (without a trailing slash).
3. Redeploy the frontend after changing the environment variable.

The frontend sends REST requests and WebSocket connections to the API gateway;
it does not connect to PostgreSQL. The backend services must be configured to
use the Render PostgreSQL database. The WebSocket endpoint is derived from
`API_BASE_URL` by switching `https` to `wss` (or `http` to `ws`) and appending
`/ws`. Set `VITE_API_BASE_URL` or `VITE_WEBSOCKET_URL` for a Vite build outside
the Docker deployment.

## Local development

```sh
npm ci
npm run dev
```

By default, local API and WebSocket connections use `http://localhost:8080`
and `ws://localhost:8080/ws`. Override them with `VITE_API_BASE_URL` and
`VITE_WEBSOCKET_URL` if needed.
