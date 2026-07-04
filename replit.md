# KaroTradz

## Overview

KaroTradz is a full-stack web application built with React and Express that serves as a landing page with waitlist functionality. The application allows users to join a waitlist by providing their email address, which is stored in a PostgreSQL database using Drizzle ORM. The frontend features a modern design built with shadcn/ui components and TailwindCSS, while the backend provides REST API endpoints for waitlist management.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript using Vite as the build tool
- **UI Library**: shadcn/ui components built on top of Radix UI primitives
- **Styling**: TailwindCSS with custom CSS variables for theming
- **State Management**: TanStack Query (React Query) for server state management
- **Routing**: Wouter for lightweight client-side routing
- **Form Handling**: React Hook Form with Zod schema validation
- **Build Tool**: Vite with TypeScript support and hot module replacement

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **API Design**: RESTful API with JSON request/response format
- **Error Handling**: Centralized error handling middleware with proper HTTP status codes
- **Development**: Hot reload using tsx for TypeScript execution

### Data Storage
- **Database**: PostgreSQL with connection via Neon serverless driver
- **ORM**: Drizzle ORM for type-safe database operations
- **Schema Management**: Drizzle migrations with schema defined in shared directory
- **Session Storage**: PostgreSQL-based session storage using connect-pg-simple
- **Development Storage**: In-memory storage implementation for development/testing

### Authentication and Authorization
- **Session Management**: Express sessions with PostgreSQL storage backend
- **CORS**: Configured for cross-origin requests in development
- **Input Validation**: Server-side validation using Zod schemas shared between client and server

### Component Design System
- **Design System**: shadcn/ui with "new-york" style variant
- **Component Library**: Comprehensive set of reusable UI components (buttons, forms, cards, dialogs, etc.)
- **Theming**: CSS custom properties for consistent color scheme and typography
- **Responsive Design**: Mobile-first approach with Tailwind responsive utilities
- **Accessibility**: Built on Radix UI primitives ensuring ARIA compliance

### Build and Deployment
- **Build Process**: Vite builds the client-side application, esbuild bundles the server
- **Output Structure**: Client builds to `dist/public`, server builds to `dist`
- **Environment Handling**: Environment-specific configurations for development and production
- **Static Assets**: Served from the `dist/public` directory in production

## External Dependencies

### Database Services
- **Neon**: Serverless PostgreSQL database hosting
- **Environment**: Requires `DATABASE_URL` environment variable for database connection

### Development Tools
- **Replit Integration**: Vite plugins for Replit-specific development features including runtime error overlay and cartographer
- **Development Banner**: Replit development banner integration for external access

### UI and Styling Libraries
- **Radix UI**: Comprehensive set of low-level UI primitives for accessibility and functionality
- **TailwindCSS**: Utility-first CSS framework with PostCSS processing
- **Lucide React**: Icon library for consistent iconography throughout the application

### Form and Validation
- **React Hook Form**: Performant form library with built-in validation
- **Zod**: TypeScript-first schema validation library used for both client and server validation
- **Hookform Resolvers**: Integration between React Hook Form and Zod schemas

### Development Dependencies
- **TypeScript**: Type safety across the entire application stack
- **ESLint/Prettier**: Code quality and formatting tools
- **Drizzle Kit**: Database migration and introspection tools