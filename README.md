# Octopus Portfolio

My personal portfolio as a software engineer.

> Work in progress — built step by step.

## Stack

- [Vite](https://vite.dev) + [React](https://react.dev) + TypeScript
- [Tailwind CSS v4](https://tailwindcss.com)
- ESLint + Prettier

## Getting started

Requires Node.js 22.12 or newer.

```sh
npm install
npm run dev
```

Then open the URL shown in the terminal (by default `http://localhost:5173`).

## Scripts

| Command                | What it does                            |
| ---------------------- | --------------------------------------- |
| `npm run dev`          | Start the dev server with hot reload    |
| `npm run build`        | Type-check and build for production     |
| `npm run preview`      | Serve the production build locally      |
| `npm run lint`         | Check the code with ESLint              |
| `npm run format`       | Format every file with Prettier         |
| `npm run format:check` | Check formatting without changing files |

## Project structure

```
src/
  main.tsx     Entry point: mounts the React app into index.html
  App.tsx      Root component
  index.css    Tailwind import and design tokens (fonts)
```
