# React Community Platform

A modern, feature-rich platform for building and managing online communities. This application provides a seamless user experience for discovering, creating, and interacting with communities, events, and members.

## High-Level Overview

This project is a frontend application built with **React** and **Vite**, designed to serve as a hub for online communities. It leverages a powerful tech stack to deliver a fast, scalable, and maintainable user interface.

### Tech Stack

- **Framework**: [React](https://react.dev/)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **State Management**: [Redux Toolkit](https://redux-toolkit.js.org/)
- **Routing**: [React Router](https://reactrouter.com/)
- **Authentication**: [Clerk](https://clerk.com/)
- **API Communication**: [Axios](https://axios-http.com/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Mock API**: [JSON Server](https://github.com/typicode/json-server)

## Installation & Setup

Follow these steps to get the project running locally.

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher)
- [npm](https://www.npmjs.com/)

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/react-project.git
cd react-project
```

### 2. Install Dependencies

Install the required npm packages.

```bash
npm install
```

### 3. Set Up Environment Variables

This project uses Clerk for authentication. You will need to create a `.env.local` file in the root directory and add your Clerk publishable key.

```
VITE_CLERK_PUBLISHABLE_KEY=your_publishable_key
```

### 4. Run the Development Server

This command starts both the Vite development server (on port 3000) and the mock API server (on port 5000) concurrently.

```bash
npm run dev
```

The application will be accessible at `http://localhost:3000`.

## Folder Structure

The project follows a modular structure, organizing files by features and components.

```

├── mock-api/
│   └── db.json         # Mock database for json-server
├── public/             # Static assets
├── src/
│   ├── api/            # Axios instance and API calls
│   ├── AppRoutes/      # Main application routing
│   ├── assets/         # Images, icons, etc.
│   ├── components/     # Reusable UI components
│   ├── pages/          # Top-level page components
│   ├── reduxTK/        # Redux Toolkit store and slices
│   │   ├── features/   # Redux slices for each feature
│   │   └── store.jsx   # Redux store configuration
│   ├── utils/          # Helper functions
│   ├── App.jsx         # Root component
│   ├── main.jsx        # Application entry point
│   └── index.css       # Global styles
├── .gitignore          # Git ignore file
├── package.json        # Project dependencies and scripts
└── vite.config.js      # Vite configuration
```

## Key Features

- **User Authentication**: Secure sign-up and sign-in functionality powered by Clerk.
- **Community Management**: Users can create, join, and manage communities.
- **Event Discovery**: Browse and discover events hosted by different communities.
- **Redux State Sync**: User and community data is seamlessly synced with the Redux store.
- **Responsive UI**: A modern and responsive user interface built with Tailwind CSS.

## State Management

State management is handled by **Redux Toolkit**, which simplifies Redux development and ensures a predictable state container.

- **Store**: The Redux store is configured in `src/reduxTK/store.jsx`.
- **Slices**: Feature-based slices (e.g., `communitySlice.jsx`) are used to manage state for different parts of the application.
- **Async Thunks**: Asynchronous operations, such as fetching data from the API, are handled using `createAsyncThunk`.

## Routing

Routing is managed by **React Router**. The main routes are defined in `src/AppRoutes/index.jsx`.

| Path                  | Component               | Description                               |
| --------------------- | ----------------------- | ----------------------------------------- |
| `/`                   | `HomePage`              | The main landing page.                    |
| `/sign-in`            | `SignInPage`            | User sign-in page.                        |
| `/sign-up`            | `SignUpPage`            | User sign-up page.                        |
| `/discover`           | `DiscoverPage`          | Page for discovering new communities.     |
| `/community/create`   | `CreateCommunityPage`   | Form for creating a new community.        |
| `/community/:slug`    | `CommunityDashboard`    | Dashboard for a specific community.       |

## Authentication

Authentication is handled by **Clerk**. Clerk provides a complete authentication solution, including pre-built UI components and hooks for managing user sessions.

- **Clerk Provider**: The root of the application is wrapped with the `ClerkProvider` to make authentication context available throughout the app.
- **State Synchronization**: The user's authentication state and profile information from Clerk are synced with the Redux store for easy access within components.

## API Communication

- **Axios**: All HTTP requests to the backend are made using `axios`. A pre-configured `axios` instance is available in `src/api/index.js`.
- **Proxy**: The Vite development server is configured to proxy requests from `/api` to the mock API server running on `http://localhost:5000`. This avoids CORS issues during development.
- **Mock API**: `json-server` is used to create a mock REST API, serving data from `mock-api/db.json`. This allows for frontend development without a live backend.

## Contributing

Contributions are welcome! If you have any ideas, suggestions, or bug reports, please open an issue or submit a pull request.

## License

This project is licensed under the MIT License.
