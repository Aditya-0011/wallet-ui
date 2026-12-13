# Wallet UI

The personal income and expense tracker for the platform.

[![React Version](https://img.shields.io/badge/React-19.3-61DAFB?style=flat-square&logo=react)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-Build-646CFF?style=flat-square&logo=vite)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-v4.3-38B2AC?style=flat-square&logo=tailwind-css)](https://tailwindcss.com/)

## Overview

The wallet UI is the personal income and expense tracker for the platform. It talks to the `wallet` gRPC backend through the API gateway to record income and expenses, organise them into categories, review edit history, and export transactions.

## Architecture

This section explains the technologies and physical layout of the wallet UI.

- **Framework**: Built with React 19 and compiled using Vite for hot-module replacement
- **Package manager**: Managed and executed using `bun`
- **Styling**: Styled with Tailwind CSS v4, utilizing `shadcn` tooling and `@base-ui/react` primitives
- **State**: Uses `@tanstack/react-query` for asynchronous state management and `@tanstack/react-form` for complex form handling
- **Data grids**: Implements highly interactive, paginated financial tables using `@tanstack/react-table`
- **Routing**: Client-side navigation handled by TanStack Router (file-based routes in `src/routes`)

### Project structure

- `public/`: Static assets
- `src/`: React component source code
- `index.html`: Application entrypoint template
- `package.json`: Dependencies and scripts
- `vite.config.ts`: Vite configuration; fails the build when a required variable is missing or invalid
- `env.config.ts`: Required environment variables and their check, shared by `vite.config.ts` and `src/lib/env.ts`

## Features

This section outlines the capabilities of the wallet UI.

- **Performance**: Bootstrapped with Vite and React 19 Compiler plugins for rendering performance.
- **Design**: Built using `@base-ui/react` and Tailwind CSS, with a dark-only theme.
- **App links**: The sidebar's Apps section, above Logout, links to Console and every other app you can open. The list comes from the same Auth `/projects` call as Console's Apps page, so a new service appears without a code change. Non-admins see only active apps, and project icons are lucide icons loaded on demand.
- **Reactive data**: Uses TanStack Query to provide caching, background data synchronization, and invalidation after mutations.
- **Type-safe validation**: Form input is validated on the client with `zod` before it is sent. API responses are typed but not validated at runtime.
- **Financial precision**: Relies on `bignumber.js` to ensure zero floating-point precision loss when calculating and rendering transaction balances.

## Platform routing

The wallet dashboard is structured around these core financial entities:

- `/dashboard`: The high-level overview of balances and financial health
- `/transactions`: Add, edit, filter, sort (server-side, by created or updated date) and export transactions. Exports cover at most 366 days
- `/categories`: Manage the taxonomy of income and spending categories

## Getting started

This section explains how to run the wallet UI locally.

### Prerequisites

- [Bun](https://bun.sh/) to manage dependencies and run scripts

### Configuration

Copy `.env.sample` to `.env` and fill in these variables. The build fails when a required one is missing or invalid.

| Variable              | Description                               | Required |
| :-------------------- | :---------------------------------------- | :------: |
| `VITE_AUTH_API_URL`   | Endpoint for the public auth API routes   | **Yes**  |
| `VITE_WALLET_API_URL` | Endpoint for the public wallet API routes | **Yes**  |
| `VITE_CONSOLE_URL`    | Base URL of the deployed console UI       | **Yes**  |

### Running locally

Install dependencies and start the development server:

```bash
bun install
bun run dev
```

### Lint and type-check

```bash
bun run lint
bunx --bun tsc -b
```

### Build for production

Compile the application into static HTML, CSS, and JS assets for deployment:

```bash
bun run build
```
