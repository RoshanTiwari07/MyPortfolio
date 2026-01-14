# Backend Engineer Portfolio - Roshan Tiwari

A modern, interactive portfolio showcasing backend development expertise with FastAPI, DevOps practices, and cloud technologies. Features a CI/CD pipeline-themed navigation, real-time analytics, and professional project demonstrations.

## 🚀 Live Demo

[Your Portfolio URL]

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
- **Docker**: Containerization for both services
- **Docker Compose**: Multi-service orchestration
- **Health Checks**: Service monitoring and reliability

## 🚀 Quick Start

### Prerequisites

- Docker and Docker Compose
- Node.js 18+ (for local development)
- Python 3.11+ (for backend development)

### One-Command Deployment

```bash
# Clone the repository
git clone [repository-url]
cd portfolio

# Start the entire stack
docker-compose up -d
```

The application will be available at:
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:8081
- **API Health Check**: http://localhost:8081/api/health
- **API Documentation**: http://localhost:8081/docs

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

# Docker
docker-compose up -d              # Start all services
docker-compose logs -f frontend   # View frontend logs
docker-compose logs -f backend    # View backend logs
docker-compose down               # Stop all services
docker-compose up --build --no-cache  # Rebuild from scratch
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

## 🌐 Deployment Options

### Option 1: Docker Compose (Recommended)

Deploy both frontend and backend together:

```bash
docker-compose up -d
```

### Option 2: Separate Deployments

**Frontend (Vercel)**
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```

**Backend (Railway/Render)**
- Connect your GitHub repository
- Set build command: `pip install -r requirements.txt`
- Set start command: `uvicorn main:app --host 0.0.0.0 --port $PORT`

### Option 3: Cloud Platforms

- **AWS**: ECS for containers, or EC2 with Docker
- **DigitalOcean**: App Platform or Droplet with Docker
- **Google Cloud**: Cloud Run for serverless containers
- **Azure**: Container Instances or App Service

### Environment Variables

**Frontend (.env.local)**
```bash
NEXT_PUBLIC_API_URL=http://localhost:8081
```

**Backend**
```bash
PORT=8080
CORS_ORIGIN=http://localhost:3000
```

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
│   └── Dockerfile               # Backend container
├── public/                       # Static assets
│   ├── Roshan-profile.jpg       # Profile image
│   └── Roshan Tiwari_resume.pdf # Resume document
├── docker-compose.yml            # Multi-service orchestration
├── Dockerfile.frontend           # Frontend container
├── package.json                 # Node.js dependencies
├── tailwind.config.js           # Tailwind configuration
├── tsconfig.json                # TypeScript configuration
└── README.md                    # This documentation
```

## 🔧 Configuration

### Docker Compose Configuration

The `docker-compose.yml` includes:
- Health checks for both services
- Resource limits (memory and CPU)
- Automatic restart policies
- Log rotation
- Network isolation

### Next.js Configuration

The `next.config.js` includes:
- Standalone output for Docker
- Image optimization
- Environment variable handling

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
- Multi-stage builds for minimal images
- Resource limits for controlled usage
- Graceful shutdown handling
- Log rotation to prevent disk overflow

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
