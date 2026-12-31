# BrainyBeam Public Portal

A full-stack web application developed as part of the BrainyBeam internship project. The project follows a **Monorepo Architecture**, maintaining the frontend and backend in a single Git repository.

**GitHub Repository:** [JtinPGoswami/public-portal](https://github.com/JtinPGoswami/public-portal)

## Project Structure

```text
public-portal/
│
├── client/                     # React frontend
│   ├── src/
│   │   ├── api/
│   │   ├── assets/
│   │   ├── components/
│   │   │   └── common/
│   │   ├── context/
│   │   ├── hooks/
│   │   └── pages/
│   ├── package.json
│   └── ...
│
├── server/                     # Express backend
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   └── utils/
│   ├── package.json
│   └── ...
│
├── .gitignore
└── README.md
```

## Technology Stack

### Frontend
- React.js
- Vite
- Tailwind CSS
- Lucide React
- Axios
- React Router DOM

### Backend
- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- JSON Web Token (JWT)
- Bcrypt
- CORS
- Helmet
- Dotenv

## Features

### Authentication & Security
- User registration with input validation.
- Secure password hashing using Bcrypt (10 salt rounds).
- User login with credential verification.
- JWT-based authentication with 24-hour token expiry.
- JWT storage in browser Local Storage.
- Protected routes and authenticated API requests.
- Logout functionality.
- Trader and Admin account support.

### Common UI Components
- Navbar
- Footer
- Button
- Input
- Modal
- Alert
- FormCard
- ErrorBanner

## Getting Started

### Prerequisites

- Node.js and npm
- MongoDB Atlas account
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/JtinPGoswami/public-portal.git
cd public-portal
```

### 2. Install dependencies from the repository root

```bash
npm ci
npm ci --prefix client
npm ci --prefix server
```

### 3. Configure Environment Variables

Create a `.env` file inside the `server` directory.

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
CLIENT_URL=http://localhost:5173
```

Replace the placeholder values with your actual configuration. Never commit your `.env` file.

### 4. Run from the repository root

Run `npm run dev` to start Vite and Express together. The backend requires a valid Atlas database user and connection string.

For a demo without Atlas, run `npm run dev:local` instead. It generates a temporary JWT secret and discards accounts on shutdown. Run `npm test` for isolated API tests. Both commands download a MongoDB binary on first use (about 600 MB on Windows).

The application will be available at:

- Frontend: http://localhost:5173
- Backend: http://localhost:5000

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Check server health |
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Authenticate a user |
| GET | `/api/auth/me` | Retrieve authenticated user details |

### Authentication

Registration and login both return a token and user. The client asks users to log in after registration.

Protected API requests require a valid JWT in the Authorization header:

```http
Authorization: Bearer <your_jwt_token>
```

## Development Workflow

The project uses feature branches for development.

- `develop` – Development integration branch.
- `web/auth` – Week 1 monorepo setup and authentication implementation.

## Security Notes

- Passwords are stored as Bcrypt hashes.
- JWT tokens expire after 24 hours.
- Protected endpoints validate JWT authentication.
- Environment variables are used for sensitive configuration.
- Helmet is used to apply HTTP security headers.

## Project Status

**Week 1 – Monorepo Setup & Authentication Core**

- Frontend and backend project structure established.
- MongoDB Atlas connection configured.
- Authentication APIs implemented.
- Registration and login functionality implemented.
- JWT-based authentication integrated.
- Run `npm test` to check registration, hashing, login, roles and token verification.

---

Developed as part of the **BrainyBeam Internship Program**.