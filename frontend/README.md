# Gatedrop on Next.js

This package contains the Next.js frontend in the Gatedrop pnpm monorepo.

## Run locally

From the workspace root, follow the setup in `../README.md` and run `pnpm dev` to start the frontend and backend together. To run only the frontend, use `pnpm --filter @gatedrop/frontend dev`.

Set `NEXT_PUBLIC_API_URL` to the backend origin when it is not running at `http://localhost:5000`.

The current screens retain their React Router paths inside the Next.js App Router catch-all entry while the UI and API code are migrated. Toast calls go through one shared Sonner provider.
