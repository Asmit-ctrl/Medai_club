# 🚀 Deployment Guide - Vercel & GitHub

## Complete guide to deploy Med AI Club website to Vercel

---

## 📋 Prerequisites

1. ✅ GitHub account
2. ✅ Vercel account (sign up at https://vercel.com)
3. ✅ MongoDB Atlas database (already configured)
4. ✅ All code pushed to GitHub

---

## Step 1: Prepare GitHub Repository

### 1.1 Commit All Changes
```bash
cd "E:\code\mediai-Website-2.0\Medai_club"
git add .
git commit -m "Prepare for Vercel deployment - Add configs & env files"
git push origin main
```

### 1.2 Verify .gitignore
Make sure these are in your `.gitignore`:
```
node_modules/
.env
.env.local
dist/
build/
*.log
.DS_Store
```

---

## Step 2: Deploy Backend (Server) to Vercel

### 2.1 Install Vercel CLI (Optional)
```bash
npm install -g vercel
```

### 2.2 Deploy via Vercel Dashboard

1. Go to https://vercel.com/dashboard
2. Click **"Add New..."** → **"Project"**
3. Import your GitHub repository: `Asmit-ctrl/Medai_club`
4. Configure the project:

**Framework Preset:** Other  
**Root Directory:** `server`  
**Build Command:** (leave empty)  
**Output Directory:** (leave empty)  
**Install Command:** `npm install`

### 2.3 Set Environment Variables

In Vercel Dashboard → Project Settings → Environment Variables, add:

```env
NODE_ENV=production
MONGODB_URI=mongodb+srv://Asmit:asmitmongodb1234@autocluster.dqdo47e.mongodb.net/medai_club?retryWrites=true&w=majority&appName=autocluster
JWT_SECRET=medai_club_secret_key_2026_production_CHANGE_THIS_IN_PROD
JWT_EXPIRE=7d
FRONTEND_URL=https://your-frontend-url.vercel.app
ADMIN_EMAIL=admin@medaiclub.com
ADMIN_PASSWORD=Admin@123456
PORT=5000
```

⚠️ **Important**: 
- Change `JWT_SECRET` to a secure random string for production
- Update `FRONTEND_URL` after deploying frontend (Step 3)

### 2.4 Deploy
Click **"Deploy"** button

Your backend will be available at: `https://your-project-name.vercel.app`

### 2.5 Test Backend
Visit: `https://your-backend-url.vercel.app/api/health` (if health endpoint exists)

---

## Step 3: Deploy Frontend (Client) to Vercel

### 3.1 Create New Vercel Project

1. In Vercel Dashboard, click **"Add New..."** → **"Project"**
2. Import the SAME GitHub repository again
3. Configure the project:

**Framework Preset:** Vite  
**Root Directory:** `client`  
**Build Command:** `npm run build`  
**Output Directory:** `dist`  
**Install Command:** `npm install`

### 3.2 Set Environment Variables

In Vercel Dashboard → Project Settings → Environment Variables, add:

```env
VITE_API_URL=https://your-backend-url.vercel.app/api
```

Replace `your-backend-url` with the URL from Step 2.4

### 3.3 Deploy
Click **"Deploy"** button

Your frontend will be available at: `https://your-frontend-name.vercel.app`

---

## Step 4: Update CORS & Environment Variables

### 4.1 Update Backend FRONTEND_URL

1. Go to backend Vercel project
2. Settings → Environment Variables
3. Edit `FRONTEND_URL` to your frontend URL: `https://your-frontend-name.vercel.app`
4. Redeploy backend (Deployments tab → three dots → Redeploy)

### 4.2 Update CORS in Code (Already Done)

The `server/src/app.js` file already includes dynamic CORS configuration:
```javascript
const allowedOrigins = [
  'http://localhost:5173',
  'http://localhost:5174',
  config.frontendUrl,
  process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : null,
].filter(Boolean);
```

---

## Step 5: Configure MongoDB Atlas Network Access

### 5.1 Allow Vercel IP Addresses

1. Go to MongoDB Atlas Dashboard
2. Network Access → IP Access List
3. Click **"Add IP Address"**
4. Click **"Allow Access from Anywhere"** (0.0.0.0/0)
   - Or add specific Vercel IPs from: https://vercel.com/docs/concepts/functions/serverless-functions/regions

⚠️ For production, consider using MongoDB IP whitelisting with Vercel's IP ranges.

---

## Step 6: Test Deployment

### 6.1 Test Backend API
```bash
# Test health/stats endpoint
curl https://your-backend-url.vercel.app/api/content/stats

# Expected: JSON response with stats data
```

### 6.2 Test Frontend
1. Visit: `https://your-frontend-name.vercel.app`
2. Verify homepage loads
3. Test navigation (About, Projects, Events, Team, Contact)
4. Test login with admin credentials
5. Test admin panel functionality

### 6.3 Test CORS
1. Open browser console (F12)
2. Check for CORS errors
3. If errors appear, verify:
   - Backend `FRONTEND_URL` env var is correct
   - Frontend `VITE_API_URL` env var is correct
   - Both projects redeployed after env changes

---

## Step 7: Custom Domain (Optional)

### 7.1 Add Custom Domain to Frontend
1. Vercel Dashboard → Your Frontend Project
2. Settings → Domains
3. Add your domain (e.g., `medaiclub.com`)
4. Follow Vercel's DNS configuration instructions

### 7.2 Add Custom Domain to Backend
1. Vercel Dashboard → Your Backend Project
2. Settings → Domains
3. Add subdomain (e.g., `api.medaiclub.com`)
4. Update frontend `VITE_API_URL` to use new domain
5. Update backend `FRONTEND_URL` to use new frontend domain

---

## Step 8: Seed Production Database (One Time)

### Option A: Run Locally
```bash
# Use production MongoDB URI
cd server
node src/seed/seedData.js
```

### Option B: Run via Vercel Function
Create a temporary API endpoint:
```javascript
// server/src/routes/seedRoutes.js
import express from 'express';
import seedData from '../seed/seedData.js';

const router = express.Router();

router.post('/run-seed', async (req, res) => {
  const secret = req.headers['x-seed-secret'];
  if (secret !== process.env.SEED_SECRET) {
    return res.status(403).json({ message: 'Unauthorized' });
  }
  await seedData();
  res.json({ message: 'Seeded successfully' });
});

export default router;
```

Then call it once via Postman/curl with secret header, then delete the route.

---

## 🔧 Troubleshooting

### Issue: "Module not found" errors
**Solution**: Ensure all dependencies are in `package.json` dependencies (not devDependencies)

### Issue: CORS errors
**Solution**: 
1. Verify environment variables are correct
2. Redeploy both frontend and backend
3. Check browser console for exact error

### Issue: "Function execution timeout"
**Solution**: 
1. Optimize database queries
2. Add indexes to MongoDB collections
3. Consider upgrading Vercel plan for longer timeouts

### Issue: Database connection fails
**Solution**:
1. Verify MongoDB Atlas allows connections from anywhere (0.0.0.0/0)
2. Check MONGODB_URI is correct in Vercel env vars
3. Ensure database user has read/write permissions

### Issue: Build fails
**Solution**:
1. Check build logs in Vercel dashboard
2. Ensure Node version compatibility (use Node 18+)
3. Verify all imports use correct file extensions (.js, .jsx)

---

## 📊 Production Checklist

Before going live, verify:

- [ ] All environment variables set correctly
- [ ] MongoDB Atlas network access configured
- [ ] CORS configured for production URLs
- [ ] JWT_SECRET changed to secure value
- [ ] Database seeded with initial data
- [ ] Admin login works
- [ ] All pages load correctly
- [ ] API endpoints respond correctly
- [ ] No console errors
- [ ] Mobile responsive design works
- [ ] SSL/HTTPS enabled (automatic with Vercel)
- [ ] Error pages configured (404, 500)
- [ ] Rate limiting enabled
- [ ] Security headers configured

---

## 🎉 Deployment URLs

After deployment, you'll have:

- **Frontend**: `https://medai-club-frontend.vercel.app`
- **Backend API**: `https://medai-club-api.vercel.app`
- **Admin Panel**: `https://medai-club-frontend.vercel.app/admin`

---

## 🔄 Continuous Deployment

Vercel automatically redeploys on every push to `main` branch:

```bash
# Make changes
git add .
git commit -m "Update feature"
git push origin main

# Vercel automatically builds and deploys! 🚀
```

---

## 📱 Monitoring & Analytics

### Enable Vercel Analytics
1. Vercel Dashboard → Project → Analytics
2. Enable Web Analytics
3. Add to your site (automatic with Vercel)

### Enable Error Tracking
Consider integrating:
- Sentry (https://sentry.io)
- LogRocket (https://logrocket.com)

---

## 🔒 Security Recommendations for Production

1. **Environment Variables**
   - Use strong, unique JWT_SECRET
   - Rotate secrets regularly
   - Never commit .env files

2. **Database Security**
   - Use strong database password
   - Enable MongoDB encryption at rest
   - Regular backups

3. **API Security**
   - Keep rate limiting enabled
   - Monitor API usage
   - Implement request validation

4. **CORS**
   - In production, list specific domains only
   - Don't use "Allow all origins" for production

5. **HTTPS Only**
   - Vercel provides automatic HTTPS
   - Force HTTPS redirects

---

## 📞 Support

If deployment issues persist:
- Check Vercel documentation: https://vercel.com/docs
- MongoDB Atlas docs: https://docs.atlas.mongodb.com
- Open GitHub issue in your repository

---

**Deployment Date**: February 3, 2026  
**Last Updated**: February 3, 2026  
**Status**: Ready for Production! 🚀
