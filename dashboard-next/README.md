# Dashboard - Pokémon & Counter

A dashboard application built with **Next.js 16**, focused on learning and applying modern React and Next.js features, state management, data fetching, and static rendering.

## Features

### Pokémon Dashboard
- Fetching Pokémon data from the [PokéAPI](https://pokeapi.co/).
- Pokémon listing and individual detail pages.
- Dynamic routes using the App Router.
- Static generation with `generateStaticParams`.
- Dynamic metadata with `generateMetadata`.
- Data caching and revalidation.
- Server and Client Components.
- Loading and not-found handling.

### Favorites
- Favorite Pokémon management using **Redux Toolkit**.
- Global state management with React-Redux.
- Favorites persistence using `localStorage`.
- Custom Redux middleware to synchronize state changes with localStorage.
- Initial state restoration through React `useEffect`.

### Counter
- Counter functionality with Redux Toolkit.
- Global state shared across components.

## Technologies

- Next.js 16
- React
- TypeScript
- Redux Toolkit
- React-Redux
- Tailwind CSS
- PokéAPI
- pnpm

## Getting Started

### Requirements
- Node.js
- pnpm

### Installation

Clone the repository:

```bash
git clone https://github.com/dennis-salas/dashboard.git
cd dashboard
```

Install dependencies:

```bash
pnpm install
```

Run the development server:

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

To generate the production build:

```bash
pnpm build
```

## What I Learned

This project helped me strengthen my understanding of:

- Next.js App Router architecture.
- Server Components and Client Components.
- Static Site Generation (SSG) and Partial Prerendering.
- Data fetching, caching, and revalidation.
- Dynamic routing and metadata generation.
- Redux Toolkit architecture and middleware.
- State persistence with localStorage.
- TypeScript integration in a Next.js application.

## Acknowledgments

This project was developed as part of my ongoing Next.js learning journey, following the course by Fernando Herrera.


