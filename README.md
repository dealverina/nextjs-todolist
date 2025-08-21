# Learn Claude - Todo Application

A modern todo list application built with Next.js 15.5.0, React 19.1.0, and TypeScript. This project demonstrates a complete task management system with a clean, responsive interface powered by Tailwind CSS 4.

## Features

- ✅ Add, edit, and delete todos
- 🏷️ Filter todos by status (All, Active, Completed)
- 💾 Persistent storage using localStorage
- 🌙 Dark mode support via CSS custom properties
- 📱 Responsive design with Tailwind CSS
- ⚡ Fast development with Turbopack
- 🎨 Modern UI with Geist font family

## Tech Stack

- **Framework**: Next.js 15.5.0 with App Router
- **React**: 19.1.0
- **TypeScript**: Full TypeScript support
- **Styling**: Tailwind CSS 4 with PostCSS
- **Build Tool**: Turbopack for fast development
- **Fonts**: Next.js Google Fonts integration (Geist Sans & Geist Mono)

## Getting Started

### Prerequisites

- Node.js (version 18 or higher)
- npm, yarn, pnpm, or bun

### Installation

1. Clone the repository
2. Install dependencies:

```bash
npm install
```

3. Run the development server:

```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) to view the application

The page will automatically reload when you make changes to the code.

## Available Scripts

- `npm run dev` - Start the development server with Turbopack
- `npm run build` - Build the application for production
- `npm run start` - Start the production server
- `npm run lint` - Run ESLint for code linting

## Project Structure

```
src/
├── app/
│   ├── layout.tsx         # Root layout component
│   ├── page.tsx           # Main page component
│   └── globals.css        # Global styles
├── components/
│   ├── TodoApp.tsx        # Main todo application component
│   ├── TodoHeader.tsx     # Header with title and stats
│   ├── TodoInput.tsx      # Todo input form
│   ├── TodoList.tsx       # Todo list container
│   ├── TodoItem.tsx       # Individual todo item
│   ├── TodoFilter.tsx     # Filter controls
│   └── KeyboardHelp.tsx   # Keyboard shortcuts help
├── hooks/
│   └── useTodos.ts        # Custom hook for todo management
└── types/
    └── todo.ts            # TypeScript type definitions
```

## Development

The project uses modern development tools and practices:

- **Hot Reload**: Changes are automatically reflected in the browser
- **TypeScript**: Full type safety throughout the application  
- **ESLint**: Code linting with Next.js configuration
- **Tailwind CSS**: Utility-first styling with dark mode support
- **Custom Hooks**: Reusable logic with `useTodos` hook

## Learn More

To learn more about the technologies used:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API
- [React 19 Documentation](https://react.dev) - learn about the latest React features
- [TypeScript Documentation](https://www.typescriptlang.org/docs/) - learn about TypeScript
- [Tailwind CSS Documentation](https://tailwindcss.com/docs) - learn about utility-first styling

## Deployment

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out the [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more deployment options.
