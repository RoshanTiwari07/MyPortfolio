# Backend Engineer Portfolio - Roshan Tiwari

A modern, interactive portfolio showcasing backend development expertise with FastAPI, DevOps practices, and cloud technologies. Features a CI/CD pipeline-themed navigation, real-time analytics, and professional project demonstrations.

## 🚀 Live Demo

**Deployed on Railway.app**

- Frontend: `https://your-frontend.railway.app`
- Backend API: `https://your-backend.railway.app`

> Update these URLs after deployment

## 🎯 Overview

This portfolio presents professional experience through an interactive 7-stage CI/CD pipeline journey, demonstrating backend engineering skills, cloud infrastructure knowledge, and modern development practices.

### Key Highlights

- **Interactive Pipeline Navigation**: 7-stage CI/CD metaphor with progress tracking
- **Real Build Counter**: Persistent visitor analytics with localStorage
- **Professional Analytics Dashboard**: DevOps-style metrics and insights
- **Full-Stack Architecture**: Next.js frontend with FastAPI backend
- **Docker Deployment**: One-command deployment with Docker Compose
- **Production Ready**: Optimized for performance and scalability

## ✨ Features

### 🔄 Interactive CI/CD Pipeline Journey

Navigate through 7 stages that mirror real-world DevOps processes:

- **Initialization** → Welcome & system overview
- **Source** → Professional background & experience
- **Build** → Technical skills compilation
- **Test** → Project portfolio & case studies
- **Deploy** → Live project demonstrations
- **Monitor** → Real-time analytics dashboard
- **Resume/Contact** → Professional documents & contact form

### 📊 Real-Time Analytics

- Persistent visitor tracking with localStorage
- Live build counter with session management
- DevOps-style metrics dashboard
- Performance monitoring and engagement stats

### 🎨 Modern User Experience

- **Responsive Design**: Mobile-first with Tailwind CSS
- **Accessibility**: WCAG 2.1 compliant, keyboard navigation
- **Performance**: Optimized load times and animations
- **Progressive Enhancement**: Core functionality without JavaScript

## 🛠️ Technology Stack

### Frontend
- **Next.js 14**: React framework with App Router
- **TypeScript**: Type-safe development
- **Tailwind CSS**: Utility-first styling
- **Framer Motion**: Smooth animations
- **React Hooks**: Modern state management

### Backend
- **FastAPI**: Modern Python web framework
- **Uvicorn**: ASGI server
- **Pydantic**: Data validation
- **slowapi**: Rate limiting middleware

### DevOps & Deployment
- **Docker**: Containerized services for consistency
- **Railway.app**: Production hosting platform
- **Health Checks**: Service monitoring and reliability
- **Auto-Deploy**: CI/CD on git push

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ (for local development)
- Python 3.11+ (for backend development)
- Docker (optional, for local testing)

### Local Development

```bash
# Clone the repository
git clone [repository-url]
cd portfolio

# Install frontend dependencies
npm install

# Install backend dependencies
cd backend
pip install -r requirements.txt
cd ..

# Start frontend (Terminal 1)
npm run dev

# Start backend (Terminal 2)
cd backend
python main.py
```

The application will be available at:
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:8080
- **API Health Check**: http://localhost:8080/health
- **API Documentation**: http://localhost:8080/docs

### Production Deployment

See **[DEPLOY.md](DEPLOY.md)** for step-by-step Railway deployment.

## 💻 Development Setup

### Local Development

1. **Install Frontend Dependencies**
```bash
npm install
```

2. **Install Backend Dependencies**
```bash
cd backend
pip install -r requirements.txt
```

3. **Start Development Servers**
```bash
# Terminal 1: Frontend
npm run dev

# Terminal 2: Backend
cd backend
python main.py
# Or with auto-reload:
uvicorn main:app --host 0.0.0.0 --port 8080 --reload
```

### Development Commands

```bash
# Frontend
npm run dev          # Start development server
npm run build        # Production build
npm run start        # Start production server
npm run lint         # Run ESLint

# Backend
cd backend
python main.py       # Start server
uvicorn main:app --reload  # Start with auto-reload

# Docker (for local testing)
docker build -f Dockerfile.frontend -t frontend .
docker build -f backend/Dockerfile -t backend ./backend
docker run -p 3000:3000 frontend
docker run -p 8080:8080 backend
```

## 📡 API Reference

### Backend Endpoints

#### GET /api/health
Returns service health status and system information.

**Response:**
```json
{
  "status": "healthy",
  "timestamp": "2024-01-14T12:00:00Z",
  "version": "1.0.0",
  "uptime": "847d 12h 34m",
  "environment": "production",
  "services": {
    "api": "online",
    "database": "online",
    "cache": "online"
  }
}
```

#### POST /api/contact
Submit contact form message. Rate limited to 5 requests per minute per IP.

**Request:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "message": "Hello, I'd like to get in touch!"
}
```

**Response:**
```json
{
  "status": "delivered",
  "id": "msg_1705233600",
  "message": "Message received successfully. I'll get back to you soon!",
  "timestamp": "2024-01-14T12:00:00Z"
}
```

#### GET /api/metrics
Returns system and application metrics.

**Response:**
```json
{
  "system": {
    "cpu_usage": 23.4,
    "memory_usage": 67.8,
    "network_io": 45.2,
    "response_time": 89
  },
  "application": {
    "uptime": "847d 12h 34m",
    "requests_total": 15847,
    "errors_total": 23,
    "active_users": 156
  },
  "infrastructure": {
    "pods_running": 12,
    "services_active": 8,
    "deployments": 5,
    "namespaces": 3
  }
}
```

### Interactive API Documentation

FastAPI provides automatic interactive documentation:
- **Swagger UI**: http://localhost:8081/docs
- **ReDoc**: http://localhost:8081/redoc

## 🌐 Production Deployment

### Railway.app (Recommended)

This project is configured for Railway.app deployment with:
- ✅ Automatic Docker builds
- ✅ Environment variable management
- ✅ Auto-deploy on git push
- ✅ Built-in monitoring and logs
- ✅ $5 free credit/month

**Quick Deploy:**
1. Push code to GitHub
2. Connect repo to Railway
3. Deploy backend service (set root directory: `backend`)
4. Deploy frontend service (set root directory: `/`)
5. Configure environment variables
6. Done! Your site is live

**Complete Guide:** See [DEPLOY.md](DEPLOY.md)

### Environment Variables

**Backend Service (Railway):**
```bash
PORT=8080
CORS_ORIGIN=https://your-frontend.railway.app
RAILWAY_ENVIRONMENT=production
```

**Frontend Service (Railway):**
```bash
NODE_ENV=production
NEXT_PUBLIC_API_URL=https://your-backend.railway.app
```

### Alternative Platforms

- **Vercel** (Frontend) + **Render** (Backend): Free tier available
- **DigitalOcean App Platform**: $10/month for both services
- **AWS ECS/Fargate**: Enterprise-grade, pay-as-you-go
- **Google Cloud Run**: Serverless containers

## 📁 Project Structure

```
portfolio/
├── app/                          # Next.js application
│   ├── components/              # React components
│   │   ├── AboutSection.tsx
│   │   ├── ExperienceSection.tsx
│   │   ├── SkillsSection.tsx
│   │   ├── ProjectsSection.tsx
│   │   ├── ResumeSection.tsx
│   │   └── ...
│   ├── hooks/                   # Custom React hooks
│   ├── utils/                   # Utility functions
│   ├── globals.css              # Global styles
│   ├── layout.tsx               # Root layout
│   └── page.tsx                 # Main application
├── backend/                      # FastAPI backend
│   ├── main.py                  # API server
│   ├── models.py                # Pydantic models
│   ├── requirements.txt         # Python dependencies
│   ├── test_backend.py          # API tests
│   ├── Dockerfile               # Backend container
│   ├── railway.toml             # Railway backend config
│   └── .env.example             # Backend env template
├── public/                       # Static assets
│   ├── Roshan-profile.jpg       # Profile image
│   └── Roshan Tiwari_resume.pdf # Resume document
├── Dockerfile.frontend           # Frontend container
├── railway.toml                  # Railway frontend config
├── .env.example                  # Frontend env template
├── package.json                 # Node.js dependencies
├── tailwind.config.js           # Tailwind configuration
├── tsconfig.json                # TypeScript configuration
├── DEPLOY.md                     # Railway deployment guide
└── README.md                    # This documentation
```

## 🔧 Configuration

### Railway Configuration

Both services include `railway.toml` files:
- Automatic Docker builds
- Health check endpoints
- Restart policies
- Service-specific settings

### Next.js Configuration

The `next.config.js` includes:
- Standalone output for optimized Docker builds
- Image optimization (WebP, AVIF)
- Environment variable handling

### Backend Configuration

FastAPI configured with:
- CORS middleware (configurable via env)
- Rate limiting (5 requests/minute on contact)
- Health check endpoints
- Structured logging

## 🚦 Performance

### Frontend Optimizations
- Static class helpers for Tailwind
- Memoized callbacks with React.useCallback
- Lazy loading for non-critical components
- Next.js automatic image optimization
- Automatic code splitting

### Backend Optimizations
- FastAPI async request handling
- Rate limiting on contact endpoint
- Efficient JSON serialization
- Health check monitoring

### Docker Optimizations
- Multi-stage builds for minimal image sizes
- Alpine Linux base for frontend
- Slim Python base for backend
- Optimized layer caching

## 🧪 Testing

```bash
# Backend tests
cd backend
python test_backend.py

# Frontend type checking
npm run lint
```

## 📝 License

MIT License - see LICENSE file for details.

---

**Built by Roshan Tiwari**

*Demonstrating modern full-stack development, backend engineering expertise, and DevOps best practices.*

## 📧 Contact

- **Email**: roshantiwaridev@gmail.com
- **GitHub**: [github.com/RoshanTiwari07](https://github.com/RoshanTiwari07)
- **LinkedIn**: [linkedin.com/in/RoshanTiwari](https://linkedin.com/in/RoshanTiwari)
