# GuruKrupa Bird Netting Services

## Overview

GuruKrupa Bird Netting Services is a professional service website for a bird netting and safety net installation company based in Pune, India. The application is a single-page marketing website designed to generate customer inquiries through phone calls, WhatsApp, and contact form submissions.

The site showcases various services including balcony nets, window safety nets, pigeon nets, invisible grills, sports nets, and bird spikes. It emphasizes trust-building through professional presentation, prominent call-to-action buttons, and a gallery of completed installations.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React with TypeScript using Vite as the build tool

**Routing**: Wouter library for lightweight client-side routing (currently single-page application with Home and NotFound routes)

**State Management**: TanStack Query (React Query) for server state management and data fetching

**UI Component Library**: Custom component library based on shadcn/ui with Radix UI primitives
- Comprehensive set of accessible, customizable components
- Tailwind CSS for styling with custom theme configuration
- Design system follows "new-york" style variant

**Styling Approach**:
- Tailwind CSS with custom configuration
- CSS variables for theming (supports light mode with potential dark mode support)
- Custom color palette focused on professional green/teal primary colors (HSL 152 65% 38%)
- Mobile-first responsive design philosophy
- Typography uses Inter font family

**Key Design Decisions**:
- Trust and professionalism emphasized through clean layouts
- Action-oriented design with prominent CTAs for phone (7798857558) and WhatsApp
- Gallery-driven visual proof of installation work
- Mobile-first approach (most customers browse from mobile devices)

### Backend Architecture

**Server Framework**: Express.js with TypeScript running on Node.js

**API Design**: RESTful API endpoints
- POST `/api/inquiries` - Submit customer inquiry from contact form
- GET `/api/inquiries` - Retrieve all inquiries (admin functionality)

**Request Handling**:
- JSON body parsing with raw body preservation for potential webhook integrations
- URL-encoded form data support
- Custom logging middleware for request/response tracking

**Error Handling**: Zod validation with user-friendly error messages using zod-validation-error

**Development Setup**:
- Hot module replacement (HMR) via Vite in development
- Middleware mode Vite server integrated with Express
- Replit-specific plugins for runtime error overlay and development tools

**Production Build**:
- esbuild for server bundling
- Vite for client bundling
- Selected dependencies bundled to reduce filesystem syscalls for faster cold starts
- Static file serving from dist/public directory

### Data Storage

**Database**: PostgreSQL via Neon serverless database

**ORM**: Drizzle ORM with Drizzle Kit for schema management
- Type-safe database queries
- Schema-first approach with TypeScript inference
- Migration support through drizzle-kit

**Database Schema**:

1. **users table**:
   - id (UUID, primary key, auto-generated)
   - username (text, unique, not null)
   - password (text, not null)
   - Purpose: Authentication system (not currently utilized in frontend)

2. **inquiries table**:
   - id (UUID, primary key, auto-generated)
   - name (text, not null)
   - phone (text, not null)
   - service (text, optional)
   - message (text, optional)
   - createdAt (timestamp, auto-generated)
   - Purpose: Store customer inquiries from contact form

**Data Validation**: Zod schemas derived from Drizzle schema definitions using drizzle-zod

**Connection Pooling**: Neon serverless connection pooling for PostgreSQL

### External Dependencies

**Third-Party UI Libraries**:
- Radix UI - Complete suite of accessible UI primitives (accordion, dialog, dropdown, popover, etc.)
- Lucide React - Icon library
- class-variance-authority - Component variant management
- tailwind-merge & clsx - Conditional className utilities
- cmdk - Command palette component
- embla-carousel-react - Carousel/slider functionality

**Form Management**:
- react-hook-form - Form state and validation
- @hookform/resolvers - Form validation resolver integration with Zod

**Date Handling**:
- date-fns - Date manipulation and formatting

**Development Tools**:
- @replit/vite-plugin-runtime-error-modal - Runtime error overlay for Replit
- @replit/vite-plugin-cartographer - Code mapping for Replit
- @replit/vite-plugin-dev-banner - Development banner

**Build Tools**:
- Vite - Frontend build tool and dev server
- esbuild - Backend bundling for production
- tsx - TypeScript execution for development and build scripts
- Tailwind CSS - Utility-first CSS framework with autoprefixer

**Assets**: Images stored in attached_assets directory and imported via Vite alias (@assets)

### Authentication

Basic user authentication schema exists (users table with username/password) but is not currently implemented in the application frontend. The application currently focuses on public-facing marketing content without authentication requirements.