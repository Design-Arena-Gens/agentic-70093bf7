# Zarvis - Ultra-Luxury International Trade Platform

A sophisticated digital platform for Zarvis, featuring a neumorphic design system, secure admin panel, and containerized architecture.

## Features

- **Neumorphic Design System**: Elegant soft UI with depth and tactile interactions
- **Secure Authentication**: Admin panel with JWT-based authentication
- **Content Management**: Full CMS capabilities for managing all site content
- **Containerized**: Docker-ready for easy deployment
- **Offline-First**: SQLite database for complete portability

## Tech Stack

- **Backend**: Node.js, Express, SQLite, JWT
- **Frontend**: React, Vite, React Router
- **Containerization**: Docker, Docker Compose

## Quick Start

### Using Docker (Recommended)

```bash
docker-compose up --build
```

The application will be available at:
- Frontend: http://localhost:5173
- Backend API: http://localhost:3001

### Manual Setup

#### Backend

```bash
cd backend
npm install
npm start
```

#### Frontend

```bash
cd frontend
npm install
npm run dev
```

## Default Credentials

- **Username**: admin
- **Password**: admin

⚠️ **Important**: Change these credentials in production!

## Admin Panel

Access the admin panel by clicking "Sign In" on the public website and using the default credentials. The admin panel allows you to:

- Manage all page content
- Edit services
- Update global settings
- Control visibility of services

## API Endpoints

### Authentication
- `POST /api/auth/login` - Login with username and password
- `GET /api/auth/verify` - Verify JWT token

### Content Management
- `GET /api/content` - Get all content (optional ?page= filter)
- `PUT /api/content/:id` - Update content (requires auth)
- `POST /api/content` - Create new content (requires auth)
- `DELETE /api/content/:id` - Delete content (requires auth)

### Services
- `GET /api/services` - Get visible services
- `GET /api/services/all` - Get all services (requires auth)
- `POST /api/services` - Create service (requires auth)
- `PUT /api/services/:id` - Update service (requires auth)
- `DELETE /api/services/:id` - Delete service (requires auth)

### Settings
- `GET /api/settings` - Get all settings
- `PUT /api/settings/:key` - Update setting (requires auth)

## Design System

The platform uses a refined neumorphic design with:

- **Background**: #E0E5EC (soft gray)
- **Light Shadow**: #FFFFFF
- **Dark Shadow**: #A3B1C6
- **Accent**: #D4AF37 (pale gold)
- **Typography**: Cormorant Garamond (serif) + Inter (sans-serif)

### Signature Interactions

- **Soft Press Elements**: Buttons transform from raised to inset on interaction
- **Depth Breathing**: UI elements animate shadow depth on hover
- **Ambient Light Tracking**: Dynamic shadows based on cursor position
- **Scroll Animations**: Elements rise from and sink into the neumorphic surface

## Project Structure

```
zarvis-platform/
├── backend/
│   ├── server.js           # Express server
│   ├── database.js         # SQLite database setup
│   ├── middleware/
│   │   └── auth.js         # JWT authentication middleware
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/     # Reusable components
│   │   ├── pages/          # Page components
│   │   ├── App.jsx         # Main app component
│   │   └── main.jsx        # Entry point
│   ├── index.html
│   └── package.json
├── Dockerfile
├── docker-compose.yml
└── README.md
```

## Environment Variables

### Backend (.env)
```
PORT=3001
JWT_SECRET=your-secret-key
NODE_ENV=development
```

### Frontend (.env)
```
VITE_API_URL=http://localhost:3001
```

## Production Deployment

1. Update environment variables for production
2. Build the frontend: `cd frontend && npm run build`
3. Deploy using Docker or your preferred hosting platform
4. Ensure the backend URL is properly configured in the frontend

## License

Proprietary - Zarvis International Trade

## Support

For support, contact: contact@zarvis.luxury
