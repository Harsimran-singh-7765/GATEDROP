# Gatedrop API

This Express API is a separate workspace package and can be deployed independently from the Next.js frontend.

For local development, copy `.env.example` to `.env` and fill in the MongoDB, JWT, and Mailjet settings. The verified Mailjet sender address must be set as `MJ_SENDER_EMAIL`. `FRONTEND_URL` controls the production CORS origin.

From the workspace root, `pnpm dev` starts this API and the frontend together. To run just the API, use `pnpm --filter @gatedrop/backend dev`.
