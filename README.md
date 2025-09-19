# Notification Service Frontend

A modern, responsive frontend for the Real-time Notification Service built with Angular and Angular Material.

## Features

- Real-time notifications via WebSocket
- Responsive design that works on desktop and mobile
- Clean, modern UI with Angular Material
- Mark notifications as read
- Delete notifications
- Filter notifications by type
- Loading and error states

## Prerequisites

- Node.js (v16 or later)
- npm (v8 or later) or yarn
- Angular CLI (v17 or later)

## Getting Started

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/real-time-notification-service-frontend.git
   cd real-time-notification-service-frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   # or
   yarn install
   ```

### Configuration

Update the environment variables in `src/environments/environment.ts` to point to your backend API and WebSocket endpoints:

```typescript
export const environment = {
  production: false,
  apiUrl: 'http://localhost:8080/api',
  wsUrl: 'ws://localhost:8080/ws'
};
```

### Development Server

Run `ng serve` for a dev server. Navigate to `http://localhost:4200/`. The application will automatically reload if you change any of the source files.

```bash
ng serve --port 4201
```

### Build

Run `ng build` to build the project. The build artifacts will be stored in the `dist/` directory.

```bash
ng build
```

### Running Unit Tests

Run `ng test` to execute the unit tests via [Karma](https://karma-runner.github.io).

```bash
ng test
```

## Project Structure

```
src/
├── app/
│   ├── components/               # Reusable components
│   │   └── notification-list/    # Notification list component
│   ├── models/                   # Data models and interfaces
│   ├── services/                 # Application services
│   ├── app.component.*           # Root component
│   ├── app.module.ts             # Root module
│   └── app-routing.module.ts     # Application routes
├── assets/                      # Static assets
├── environments/                # Environment configurations
└── styles.scss                  # Global styles
```

## Dependencies

- [Angular](https://angular.io/) - The web framework used
- [Angular Material](https://material.angular.io/) - UI component library
- [RxJS](https://rxjs.dev/) - Reactive programming library
- [TypeScript](https://www.typescriptlang.org/) - Typed superset of JavaScript

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- [Angular](https://angular.io/) team for the amazing framework
- [Angular Material](https://material.angular.io/) team for the UI components
- All contributors who have helped improve this project
