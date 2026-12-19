# Portfolio

Personal portfolio website of Irfan Jesia Abyakta, a Fullstack Developer.

Built with a focus on responsive design, accessibility, maintainability,
and a consistent multilingual experience.

**Live website:** https://irfanjesia.github.io/portfolio/

## Features

- Responsive application layout.
- Daylight and Midnight themes.
- Persistent theme preferences with system appearance detection.
- English and Bahasa Indonesia language support.
- Persistent language preferences with browser language detection.
- Client-side routing.
- Automated validation and deployment.

## Technology Stack

- React
- TypeScript
- Vite
- Tailwind CSS v4
- React Router
- i18next
- Fontsource
- Oxlint
- Oxfmt
- pnpm

## Typography

- Space Grotesk — Headings
- Inter — Body text
- JetBrains Mono — Technical labels

## Getting Started

### Prerequisites

- Node.js — version specified in `.nvmrc`
- pnpm 10

### Installation

```bash
pnpm install
```

### Development

```bash
pnpm dev
```

### Validation

```bash
pnpm format:check
pnpm lint
pnpm build
```

### Production Preview

```bash
pnpm preview
```

## Available Scripts

| Command             | Description                  |
| ------------------- | ---------------------------- |
| `pnpm dev`          | Start the development server |
| `pnpm build`        | Create the production build  |
| `pnpm preview`      | Preview the production build |
| `pnpm lint`         | Run Oxlint                   |
| `pnpm format`       | Format source files          |
| `pnpm format:check` | Check source formatting      |

## Deployment

The application is deployed to GitHub Pages using GitHub Actions.

Pull requests targeting `main` are automatically validated.
Successful pushes to `main` are automatically deployed.

## Development Roadmap

| Version | Scope          |
| ------- | -------------- |
| v0.1.0  | Foundation     |
| v0.2.0  | Homepage       |
| v0.3.0  | Project System |
| v0.4.0  | Interactions   |
| v1.0.0  | Public Release |

## Author

Irfan Jesia Abyakta
