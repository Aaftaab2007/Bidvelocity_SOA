# BidVelocity frontend

React and Vite frontend for the BidVelocity auction platform.

## Deploy on Render

The single Render Blueprint at the repository root deploys the frontend,
backend services, and PostgreSQL database together using Render's free plans.

1. In Render, create a Blueprint from the combined repository and deploy it.
2. The Blueprint disables Eureka and uses public `onrender.com` URLs for
   backend-to-backend requests because free web services cannot receive
   private-network traffic. If Render assigns different URLs, update the
   corresponding `*_SERVICE_URL` and `*_SERVICE_WS_URL` variables in
   `render.yaml`.
3. The frontend's `VITE_API_BASE_URL` points to the gateway's public URL.

The frontend sends REST requests and WebSocket connections to the API gateway;
it does not connect to PostgreSQL. The backend services must be configured to
use the Render PostgreSQL database. The WebSocket endpoint is derived from
`API_BASE_URL` by switching `https` to `wss` (or `http` to `ws`) and appending
`/ws`. Set `VITE_API_BASE_URL` or `VITE_WEBSOCKET_URL` for a Vite build outside
the Docker deployment.

Free Render web services sleep after 15 minutes of inactivity and share a
750-instance-hour monthly workspace allowance, so services may take about a
minute to wake. Render's free PostgreSQL database expires after 30 days. Upgrade
it before it expires to retain its data; this setup is not permanently free.

## Local development

```sh
npm ci
npm run dev
```

By default, local API and WebSocket connections use `http://localhost:8080`
and `ws://localhost:8080/ws`. Override them with `VITE_API_BASE_URL` and
`VITE_WEBSOCKET_URL` if needed.
