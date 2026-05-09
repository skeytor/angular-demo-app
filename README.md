# Angular 21 Basic Structure Demo

This project is a demonstration application built to showcase a recommended basic folder structure and architectural patterns for **Angular 21** applications.

## Purpose

The primary goal of this app is to provide a clean, scalable, and maintainable project structure as a reference for Angular 21 development. It demonstrates:

## Project Structure Overview

```text
src/app/
 ├── core/         # Singleton services, global types, and core models
 ├── features/     # Feature-specific modules/components (e.g., contacts, orders)
 ├── layout/       # Structural UI components (e.g., root-layout, navbar)
 ├── shared/       # Reusable, domain-agnostic UI components (e.g., filter-item)
 └── app.*         # Root application bootstrapping and routing configuration
```

## Development server

To start a local development server, run:

```bash
ng serve
```

Navigate to `http://localhost:4200/`. The application will automatically reload if you change any of the source files.

## Build

Run `ng build` to build the project. The build artifacts will be stored in the `dist/` directory.

