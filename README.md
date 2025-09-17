# Notification Service Frontend

This is the frontend for the Real-time Notification Service, built with Angular and Angular Material.

## Prerequisites

- Node.js (v16 or later)
- npm (v7 or later) or yarn
- Angular CLI (v17 or later)

## Installation

1. Install dependencies:
   ```bash
   npm install
   ```
   or
   ```bash
   yarn install
   ```

2. Configure environment:
   - Update the API and WebSocket URLs in `src/environments/environment.ts`
   - For production, update the URLs in `src/environments/environment.prod.ts`

## Development server

Run `ng serve` for a dev server. Navigate to `http://localhost:4200/`. The application will automatically reload if you change any of the source files.

## Build

Run `ng build` to build the project. The build artifacts will be stored in the `dist/` directory. Use the `--prod` flag for a production build.

## Features

- Real-time notifications using WebSocket
- Responsive design
- Clean, modern UI with Angular Material
- Notification management (mark as read, delete)
- Loading states and error handling

## Project Structure

```
src/
├── app/
│   ├── components/
│   │   └── notification-list/    # Notification list component
│   ├── services/
│   │   └── notification.service.ts # API and WebSocket service
│   ├── app.component.*           # Root component
│   ├── app.module.ts             # Root module
│   └── app-routing.module.ts     # Application routes
├── assets/                      # Static assets
├── environments/                # Environment configurations
└── styles.scss                  # Global styles
```

## Dependencies

- @angular/*: Angular framework
- @angular/material: Material Design components
- rxjs: Reactive Extensions for JavaScript
- tslib: Runtime library for TypeScript

## Development Dependencies

- @angular-devkit/build-angular: Angular build tools
- @angular/cli: Angular CLI
- @angular/compiler-cli: Angular compiler
- typescript: TypeScript compiler

## License

This project is licensed under the MIT License.
