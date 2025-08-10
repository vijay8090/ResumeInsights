# Resume Analysis System

## Overview

This is a full-stack web application that analyzes resumes against job descriptions using AI. The system allows users to upload PDF resumes and provide job descriptions, then leverages OpenAI's GPT models to generate comprehensive analysis reports including skills matching, experience evaluation, and improvement recommendations.

The application provides detailed scoring across multiple dimensions (skills, experience, education, keywords), visual charts for skills comparison, employment history timelines, and actionable recommendations for both candidates and hiring managers.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern development
- **Routing**: Wouter for lightweight client-side routing
- **Styling**: Tailwind CSS with shadcn/ui component library for consistent, accessible UI components
- **State Management**: TanStack Query (React Query) for server state management and caching
- **Form Handling**: React Hook Form with Zod validation for type-safe form processing
- **Charts**: Chart.js for data visualization (skills radar charts, progress bars)
- **File Upload**: React Dropzone for drag-and-drop PDF upload functionality

### Backend Architecture
- **Runtime**: Node.js with Express.js framework for RESTful API
- **Language**: TypeScript for full-stack type safety
- **File Processing**: Multer for handling multipart form data and file uploads
- **PDF Processing**: Custom PDF text extraction service (placeholder for production PDF parsing library)
- **AI Integration**: OpenAI GPT-4o for resume analysis and scoring
- **Data Storage**: In-memory storage with planned database integration using Drizzle ORM

### Database Design
- **Schema**: PostgreSQL schema defined with Drizzle ORM
- **Tables**: Single `analyses` table storing complete analysis results
- **Fields**: Resume text, job descriptions, scoring metrics, JSON objects for complex data (gap analysis, employment history, recommendations)
- **Migration**: Drizzle Kit for database schema management and migrations

### Development Environment
- **Build Tool**: Vite for fast development and optimized production builds
- **Development**: Hot module replacement and development server integration
- **TypeScript**: Shared types between frontend and backend via `shared/` directory
- **Path Aliases**: Organized imports with `@/` for client code and `@shared/` for shared types

### API Architecture
- **REST Endpoints**: Single `/api/analyze` POST endpoint for resume analysis
- **File Upload**: Multipart form data handling with PDF validation
- **Request Validation**: Zod schemas for runtime type checking
- **Error Handling**: Centralized error middleware with proper HTTP status codes
- **Response Format**: Structured JSON responses with detailed analysis data

### Security & Validation
- **File Validation**: PDF-only uploads with 10MB size limit
- **Input Sanitization**: Zod validation for all user inputs
- **CORS**: Express CORS middleware for cross-origin requests
- **Error Boundaries**: Graceful error handling throughout the application

## External Dependencies

### Core Technologies
- **React Ecosystem**: React 18, React DOM, React Hook Form, TanStack Query
- **TypeScript**: Full-stack type safety with shared schemas
- **Node.js/Express**: Backend runtime and web framework
- **Tailwind CSS**: Utility-first CSS framework with shadcn/ui components

### AI & Processing
- **OpenAI API**: GPT-4o model for resume analysis and scoring
- **PDF Processing**: Multer for file uploads, custom PDF text extraction

### Database & ORM
- **Drizzle ORM**: Type-safe database operations and schema management
- **PostgreSQL**: Production database (Neon serverless recommended)
- **Database Migrations**: Drizzle Kit for schema versioning

### Development Tools
- **Vite**: Build tool and development server
- **ESBuild**: Fast TypeScript compilation for production
- **PostCSS**: CSS processing with Tailwind CSS
- **Replit Integration**: Cartographer plugin for Replit-specific features

### UI/UX Libraries
- **Radix UI**: Accessible component primitives for complex UI elements
- **Lucide React**: Consistent icon library
- **Chart.js**: Data visualization for analysis results
- **Class Variance Authority**: Component variant management
- **React Dropzone**: File upload interface

### Utility Libraries
- **Zod**: Runtime type validation and schema definition
- **Date-fns**: Date manipulation and formatting
- **clsx/tailwind-merge**: Conditional CSS class management
- **Nanoid**: Unique ID generation for client-side operations