# Link Shortener Project

This project is a link shortener application that allows users to shorten URLs, view analytics, and generate QR codes for the shortened links. The application is built using a combination of frontend frameworks (Angular, React, Vue.js) and backend technologies (Go, Java, Dart). 

## Features

- **Custom Short URLs**: Users can create personalized short links.
- **Link Analytics**: Users can view analytics for their shortened links, including click counts and other metrics.
- **QR Code Generation**: Users can generate QR codes for their shortened URLs for easy sharing.

## Project Structure

```
link-shortener
├── frontend
│   ├── angular
│   ├── react
│   └── vue
├── backend
│   ├── go
│   ├── java
│   └── dart
├── mobile
│   └── flutter
├── shared
│   ├── api
│   ├── models
│   └── utils
├── infra
│   ├── docker
│   └── k8s
├── scripts
├── LICENSE
└── README.md
```

## Getting Started

### Prerequisites

- Node.js and npm for the frontend applications.
- Go, Java, or Dart installed for the backend services.
- Flutter SDK for the mobile application.
- Docker for containerization.
- Kubernetes for orchestration (optional).

### Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   cd link-shortener
   ```

2. Install frontend dependencies:
   - For Angular:
     ```
     cd frontend/angular
     npm install
     ```
   - For React:
     ```
     cd frontend/react
     npm install
     ```
   - For Vue:
     ```
     cd frontend/vue
     npm install
     ```

3. Set up the backend:
   - For Go:
     ```
     cd backend/go
     go mod tidy
     ```
   - For Java:
     ```
     cd backend/java
     mvn install
     ```
   - For Dart:
     ```
     cd backend/dart
     pub get
     ```

4. Run the applications:
   - Start the backend server (choose one):
     - Go: `go run cmd/server/main.go`
     - Java: `mvn spring-boot:run`
     - Dart: `dart run bin/server.dart`
   - Start the frontend applications (choose one):
     - Angular: `ng serve`
     - React: `npm start`
     - Vue: `npm run serve`

5. Access the application in your browser at `http://localhost:4200` (Angular), `http://localhost:3000` (React), or `http://localhost:8080` (Vue).

## Contributing

Contributions are welcome! Please open an issue or submit a pull request for any improvements or features.

## License

This project is licensed under the MIT License. See the LICENSE file for details.