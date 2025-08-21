# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a Next.js 15.5.0 todo list application using the App Router architecture. Built with React 19.1.0, TypeScript, and Tailwind CSS 4 for a modern, responsive task management experience.

## Development Commands

- **Development server**: `npm run dev` (runs with Turbopack for faster development)
- **Build**: `npm run build` (production build with Turbopack)
- **Start production server**: `npm start`
- **Linting**: `npm run lint` (uses ESLint with Next.js TypeScript configuration)

## Architecture

- **Next.js App Router**: Uses the `src/app/` directory structure with App Router
- **TypeScript**: Full TypeScript setup with strict mode enabled
- **Styling**: Tailwind CSS 4 with PostCSS, includes dark mode support via CSS custom properties
- **Fonts**: Uses Next.js Google Fonts integration with Geist Sans and Geist Mono
- **Path aliases**: `@/*` maps to `./src/*` for cleaner imports

## Key Files

- `src/app/layout.tsx`: Root layout with font loading and metadata
- `src/app/page.tsx`: Main page component
- `src/app/globals.css`: Global styles with Tailwind and CSS custom properties
- `eslint.config.mjs`: ESLint configuration extending Next.js rules
- `tsconfig.json`: TypeScript configuration with path aliases

## Styling Notes

The project uses Tailwind's new CSS-first configuration with `@theme inline` directive. Dark mode is handled via CSS custom properties that automatically switch based on `prefers-color-scheme`.