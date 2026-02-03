# Railway Deployment Guide

## Step 1: Push to GitHub

```bash
git add .
git commit -m "Ready for Railway"
git push origin main
```

## Step 2: Create Railway Account

1. Go to https://railway.app
2. Click "Login" → Sign in with GitHub
3. Authorize Railway to access your repositories

## Step 3: Deploy Backend

1. Click **"New Project"**
2. Select **"Deploy from GitHub repo"**
3. Choose your portfolio repository
4. Railway creates a service automatically

5. **Configure Backend Service:**
   - Click on the service
   - Go to **Settings** tab
   - **Service Name**: Change to `backend`
   - **Root Directory**: Set to `backend`
   - **Start Command**: Leave empty (uses railway.toml)

6. **Add Environment Variables:**
   - Go to **Variables** tab
   - Click **"+ New Variable"**
   - Add these exactly:
   
   ```
   PORT=8080
   CORS_ORIGIN=*
   RAILWAY_ENVIRONMENT=production
   ```

7. **Generate Public URL:**
   - Go to **Settings** tab
   - Scroll to **Networking** section
   - Click **"Generate Domain"**
   - **COPY THIS URL** (e.g., `https://backend-production-xxxx.up.railway.app`)

8. Wait 3-5 minutes for deployment to complete (watch the logs)

## Step 4: Deploy Frontend

1. In the same project, click **"+ New"** button
2. Select **"GitHub Repo"**
3. Choose the same repository

4. **Configure Frontend Service:**
   - Click on the new service
   - Go to **Settings** tab
   - **Service Name**: Change to `frontend`
   - **Root Directory**: Leave empty or set to `/`
   - **Start Command**: Leave empty (uses railway.toml)

5. **Add Environment Variables:**
   - Go to **Variables** tab
   - Click **"+ New Variable"**
   - Add these exactly:
   
   ```
   NODE_ENV=production
   NEXT_PUBLIC_API_URL=https://backend-production-xxxx.up.railway.app
   ```
   
   **IMPORTANT:** Replace `https://backend-production-xxxx.up.railway.app` with YOUR actual backend URL from Step 3

6. **Generate Public URL:**
   - Go to **Settings** tab
   - Scroll to **Networking** section
   - Click **"Generate Domain"**
   - **COPY THIS URL** (e.g., `https://frontend-production-xxxx.up.railway.app`)

7. Wait 3-5 minutes for deployment to complete

## Step 5: Update Backend CORS

1. Go back to **backend service**
2. Click **Variables** tab
3. Find `CORS_ORIGIN` variable
4. Click to edit it
5. Change from `*` to your frontend URL:
   
   ```
   CORS_ORIGIN=https://frontend-production-xxxx.up.railway.app
   ```
   
   **IMPORTANT:** Use YOUR actual frontend URL from Step 4

6. Backend will automatically redeploy (takes 2-3 minutes)

## Step 6: Test Your Site

1. Open your frontend URL in browser
2. Check:
   - ✅ Site loads without errors
   - ✅ All sections display
   - ✅ Contact form works
   - ✅ No CORS errors in browser console (F12)

## Environment Variables Summary

### Backend Service Variables:
```
PORT=8080
CORS_ORIGIN=https://your-frontend-url.railway.app
RAILWAY_ENVIRONMENT=production
```

### Frontend Service Variables:
```
NODE_ENV=production
NEXT_PUBLIC_API_URL=https://your-backend-url.railway.app
```

## Custom Domain (Optional)

1. Go to frontend service → **Settings** → **Networking**
2. Click **"Custom Domain"**
3. Enter your domain: `yourdomain.com`
4. Add DNS records as shown by Railway
5. Update backend `CORS_ORIGIN` to `https://yourdomain.com`

## Auto-Deploy

Railway automatically deploys when you push to GitHub:

```bash
git add .
git commit -m "Update site"
git push origin main
```

Wait 2-3 minutes and your changes are live.

## Troubleshooting

### Build Fails
- Check **Deployments** tab for error logs
- Verify Root Directory is set correctly
- Make sure all files are pushed to GitHub

### CORS Errors
- Verify `CORS_ORIGIN` on backend matches frontend URL exactly
- Must include `https://`
- No trailing slash
- Redeploy backend after changing

### Frontend Can't Reach Backend
- Check `NEXT_PUBLIC_API_URL` on frontend is correct
- Verify backend service is running (green status)
- Test backend: Open `https://your-backend-url.railway.app/health` in browser

### Service Won't Start
- Check environment variables are set correctly
- View logs in **Deployments** tab
- Verify Dockerfile exists in correct location

## Cost

- **Free Tier**: $5 credit per month
- **Your Usage**: ~$4-6/month
- **Result**: Should stay within free tier

Monitor usage: Project → **Usage** tab

## Your Live URLs

After deployment, save these:

- **Frontend**: `https://frontend-production-xxxx.up.railway.app`
- **Backend**: `https://backend-production-xxxx.up.railway.app`
- **Backend Health**: `https://backend-production-xxxx.up.railway.app/health`

---

**Done! Your portfolio is live on Railway 🚀**
