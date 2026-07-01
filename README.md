# KMS

KMS is a modern knowledge management dashboard built with Next.js, React, and Tailwind CSS. The app provides a polished interface for exploring knowledge content, community activity, innovation ideas, surveys, and other internal knowledge workflows.

## Features

- Modern dashboard experience with analytics cards and quick access actions
- Multi-page knowledge and community navigation
- Search and recommendation sections
- Responsive layout for desktop and mobile
- Internationalization support (Thai / English)
- Built with shadcn-style UI components and Lucide icons

## Tech Stack

- Next.js 15
- React 19
- TypeScript
- Tailwind CSS
- shadcn/ui-style component system
- Sonner for toasts

## Getting Started

### Prerequisites

- Node.js 18+ or 20+
- pnpm

### Installation

```bash
pnpm install
```

### Run locally

```bash
pnpm dev
```

Then open http://localhost:3000 in your browser.

### Build for production

```bash
pnpm build
```

## Project Structure

- app/ - Next.js app router pages
- components/ - UI components and layout pieces
- lib/ - auth and i18n helpers
- public/ - static assets
- styles/ - global styling

## Docker

You can also run the project using Docker:

```bash
docker compose up --build
```

## Notes

This repository currently contains the UI and dashboard experience for a knowledge management system and is ready for further extension with real backend integration, authentication, and data persistence.
