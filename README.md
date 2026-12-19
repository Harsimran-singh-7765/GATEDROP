<p align="center">
  <img src="./frontend/public/logo.png" alt="Gatedrop Logo" width="320" />
</p>

<h1 align="center">Gatedrop: P2P Campus Delivery</h1>

<p align="center">
  A real-time, peer-to-peer delivery platform that connects students who need items delivered with students who can run them across campus.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=next.js&logoColor=white" alt="Next.js" />
  <img src="https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React" />
  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white" alt="Express" />
  <img src="https://img.shields.io/badge/Socket.io-010101?style=for-the-badge&logo=socket.io&logoColor=white" alt="Socket.io" />
  <img src="https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white" alt="MongoDB" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
</p>

## Monorepo layout

```text
frontend/   Next.js web app
backend/    Express API, Socket.IO server, and MongoDB models
```

Turborepo runs and builds both packages from the repository root. The frontend and backend remain independently deployable.

## Features

- Live job marketplace updates through Socket.IO.
- Requester and runner flows for applying, assigning, and completing campus deliveries.
- Live runner location tracking on the campus map.
- Email OTP signup for `@mail.jiit.ac.in` accounts through Mailjet.
- Wallet, payment, cashout, history, ratings, and reporting flows.
- Responsive interface with shared components and a single Sonner toast system.

## Run locally

Requirements: Node.js and pnpm.

```sh
pnpm install
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env.local
```

Fill in the backend values in `backend/.env`, then start both applications:

```sh
pnpm dev
```

The web app runs at [http://localhost:3000](http://localhost:3000) and the API runs at [http://localhost:5000](http://localhost:5000).

## Workspace commands

| Command | Action |
| --- | --- |
| `pnpm dev` | Run the frontend and backend together |
| `pnpm build` | Build both workspace packages |
| `pnpm --filter @gatedrop/frontend dev` | Run only the frontend |
| `pnpm --filter @gatedrop/backend dev` | Run only the backend |

## Environment variables

Backend (`backend/.env`):

```text
PORT=5000
MONGODB_URI=your-mongodb-connection-string
JWT_SECRET=your-jwt-secret
MJ_APIKEY_PUBLIC=your-mailjet-public-key
MJ_APIKEY_PRIVATE=your-mailjet-private-key
MJ_SENDER_EMAIL=your-verified-mailjet-sender
MJ_SENDER_NAME=Gatedrop Team
FRONTEND_URL=http://localhost:3000
```

The sender address must be verified in Mailjet. The frontend uses `NEXT_PUBLIC_API_URL` from `frontend/.env.local`; for local development it defaults to port 5000 and follows the browser’s host when opened from another device on the LAN.

## Deployment

Deploy `frontend/` and `backend/` as separate services. Configure the frontend API URL to the backend’s public origin, and set `FRONTEND_URL` on the backend to the frontend’s public origin. Keep secrets in each deployment provider’s environment settings; do not commit `.env` files.

## Demo

<p align="center">
  <a href="https://gatedrop.vercel.app">Live demo</a> ·
  <a href="https://drive.google.com/drive/folders/1OZWvhk9z0_tRpqdNZtztnWJWmbQLDBcW?usp=sharing">Demo video</a>
</p>
