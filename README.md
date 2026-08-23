# Perenti Web

Responsive community and event-management frontend for discovering members, publishing meetups, managing registrations, and handling member profiles.

Live site: [perenti.vercel.app](https://perenti.vercel.app)

## Public feature overview

- Member authentication and onboarding through Appwrite
- Member directory, discovery, profiles, and search
- Meetup publishing, registration, QR flows, and administration
- Responsive navigation and mobile layouts
- Cached REST API access with explicit invalidation after mutations

## Stack

- React 19 and React Router
- Vite
- Appwrite authentication
- Axios REST client
- Vitest and Testing Library
- ESLint
- Vercel deployment

## Local development

```bash
npm ci
cp .env.example .env
npm run dev
```

`VITE_API_BASE_URL` should point to the backend origin without the trailing `/api` segment. The public backend is used when the variable is omitted.

## Verification

```bash
npm test
npm run lint
npm run build
```

The repository currently treats lint warnings as non-blocking. New changes should avoid adding warnings and should include focused tests for behavior they modify.

## Repository scope

This repository contains the web frontend. Backend implementation and operational configuration are outside this repository, so local feature testing may require access to a compatible API.
