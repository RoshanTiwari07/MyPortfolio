# Deployment Guide

Complete guide for deploying the portfolio to production.

## Pre-Deployment Checklist

- [ ] All code tested locally
- [ ] Docker containers build successfully
- [ ] Environment variables configured
- [ ] Resume PDF is up to date
- [ ] Contact information is correct
- [ ] All links work (GitHub, LinkedIn, etc.)

## Deployment Options

### Option 1: Docker Compose (Full Stack)

**Best for**: VPS, dedicated servers, or local hosting

**Steps:**

1. Clone repository on your server:
```bash
git clone [your-repo-url]
cd portfolio
```

2. Start services:
```bash
docker-compose up -d
```

3. Verify deployment:
```bash
# Check services are running
docker-compose ps

# Check logs
docker-compose logs -f

# Test endpoints
curl http://localhost:3000
curl http://localhost:8081/api/health
```

4. Configure reverse proxy (optional):
```nginx
# Nginx configuration
server {
    listen 80;
    server_name yourdomain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }

    location /api {
        proxy_pass http://localhost:8081;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}
```

### Option 2: Vercel (Frontend) + Railway (Backend)

**Best for**: Quick deployment with minimal configuration

**Frontend on Vercel:**

1. Install Vercel CLI:
```bash
npm i -g vercel
```

2. Deploy:
```bash
vercel --prod
```

3. Set environment variable in Vercel dashboard:
```
NEXT_PUBLIC_API_URL=https://your-backend-url.railway.app
```

**Backend on Railway:**

1. Go to [railway.app](https://railway.app)
2. Create new project from GitHub repo
3. Select `backend` folder as root directory
4. Set build command: `pip install -r requirements.txt`
5. Set start command: `uvicorn main:app --host 0.0.0.0 --port $PORT`
6. Add environment variable:
```
CORS_ORIGIN=https://your-frontend.vercel.app
```

### Option 3: AWS (Production Grade)

**Frontend on AWS Amplify:**

1. Connect GitHub repository
2. Build settings:
```yaml
version: 1
frontend:
  phases:
    preBuild:
      commands:
        - npm ci
    build:
      commands:
        - npm run build
  artifacts:
    baseDirectory: .next
    files:
      - '**/*'
  cache:
    paths:
      - node_modules/**/*
```

**Backend on AWS ECS:**

1. Build and push Docker image:
```bash
cd backend
docker build -t portfolio-backend .
docker tag portfolio-backend:latest [your-ecr-repo]:latest
docker push [your-ecr-repo]:latest
```

2. Create ECS task definition with:
   - Container port: 8080
   - Health check: `/api/health`
   - Environment variables

3. Create ECS service with load balancer

### Option 4: DigitalOcean App Platform

**Full Stack Deployment:**

1. Connect GitHub repository
2. Configure components:

**Frontend:**
- Type: Web Service
- Build Command: `npm run build`
- Run Command: `npm start`
- Port: 3000

**Backend:**
- Type: Web Service
- Build Command: `pip install -r requirements.txt`
- Run Command: `uvicorn main:app --host 0.0.0.0 --port $PORT`
- Port: 8080

3. Set environment variables:
```
NEXT_PUBLIC_API_URL=${backend.PUBLIC_URL}
CORS_ORIGIN=${frontend.PUBLIC_URL}
```

## Environment Variables

### Frontend (.env.local)
```bash
NEXT_PUBLIC_API_URL=http://localhost:8081  # Change to production URL
```

### Backend
```bash
PORT=8080
CORS_ORIGIN=http://localhost:3000  # Change to production URL
```

## Post-Deployment

### 1. Verify Deployment

```bash
# Check frontend
curl https://yourdomain.com

# Check backend health
curl https://your-api-domain.com/api/health

# Test contact form
curl -X POST https://your-api-domain.com/api/contact \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","email":"test@example.com","message":"Test message"}'
```

### 2. Monitor Services

**Docker Compose:**
```bash
# View logs
docker-compose logs -f

# Check resource usage
docker stats

# Restart services
docker-compose restart
```

**Cloud Platforms:**
- Check platform-specific monitoring dashboards
- Set up alerts for downtime
- Monitor error rates and response times

### 3. Set Up SSL/HTTPS

**With Nginx + Let's Encrypt:**
```bash
# Install certbot
sudo apt install certbot python3-certbot-nginx

# Get certificate
sudo certbot --nginx -d yourdomain.com

# Auto-renewal is configured automatically
```

**Cloud Platforms:**
- Most platforms provide automatic SSL
- Verify HTTPS is enabled in settings

### 4. Configure Custom Domain

**Vercel:**
1. Go to project settings
2. Add custom domain
3. Update DNS records as instructed

**Railway:**
1. Go to project settings
2. Add custom domain
3. Update CNAME record to Railway

**DigitalOcean:**
1. Go to app settings
2. Add domain
3. Update DNS records

## Maintenance

### Update Deployment

**Docker Compose:**
```bash
git pull
docker-compose down
docker-compose up -d --build --no-cache
```

**Vercel:**
```bash
git push  # Auto-deploys on push
# Or manually: vercel --prod
```

**Railway/Other Platforms:**
```bash
git push  # Auto-deploys on push
```

### Backup

**Important files to backup:**
- Resume PDF: `public/Roshan Tiwari_resume.pdf`
- Configuration: `docker-compose.yml`, `.env` files
- Custom content: All component files in `app/components/`

### Rollback

**Docker Compose:**
```bash
git checkout [previous-commit]
docker-compose up -d --build
```

**Cloud Platforms:**
- Use platform's rollback feature
- Or deploy previous commit

## Troubleshooting

### Frontend Issues

**Build fails:**
```bash
# Clear cache and rebuild
rm -rf .next node_modules
npm install
npm run build
```

**Can't connect to backend:**
- Check `NEXT_PUBLIC_API_URL` environment variable
- Verify backend is running
- Check CORS configuration

### Backend Issues

**Container won't start:**
```bash
# Check logs
docker-compose logs backend

# Rebuild without cache
docker-compose build --no-cache backend
docker-compose up -d
```

**Health check failing:**
```bash
# Test health endpoint
curl http://localhost:8081/api/health

# Check if port is accessible
netstat -tulpn | grep 8080
```

### Common Issues

**Port already in use:**
```bash
# Find process using port
lsof -i :3000  # or :8080

# Kill process
kill -9 [PID]
```

**Out of memory:**
- Increase Docker memory limits in `docker-compose.yml`
- Or upgrade server resources

**Rate limiting issues:**
- Adjust rate limits in `backend/main.py`
- Consider using Redis for distributed rate limiting

## Performance Optimization

### Frontend
- Enable CDN for static assets
- Configure caching headers
- Use image optimization
- Enable compression (gzip/brotli)

### Backend
- Use production ASGI server (Uvicorn with workers)
- Enable response caching
- Configure connection pooling
- Monitor and optimize slow endpoints

### Infrastructure
- Use load balancer for high traffic
- Set up auto-scaling
- Configure CDN (CloudFlare, AWS CloudFront)
- Enable monitoring and alerting

## Security Checklist

- [ ] HTTPS enabled
- [ ] Environment variables secured
- [ ] Rate limiting configured
- [ ] CORS properly configured
- [ ] Security headers set
- [ ] Dependencies updated
- [ ] Secrets not in code
- [ ] Monitoring enabled

## Support

For issues or questions:
- Check logs first
- Review this guide
- Check GitHub issues
- Contact: roshantiwaridev@gmail.com

---

**Last Updated**: January 2026
