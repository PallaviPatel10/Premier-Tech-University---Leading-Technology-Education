# Deployment Guide

This guide provides step-by-step instructions for deploying the University Landing Pages to various free hosting platforms with SSL.

## Quick Deployment Options

### 🚀 Option 1: Vercel (Easiest - Recommended)

**Pros:** Free SSL, automatic deployments, easy setup, great for Node.js

1. **Install Vercel CLI** (optional, can also use web interface):
   ```bash
   npm i -g vercel
   ```

2. **Deploy via CLI:**
   ```bash
   cd university-landing-assignment
   vercel
   ```
   Follow the prompts to link your project.

3. **Or Deploy via Web:**
   - Go to [vercel.com](https://vercel.com)
   - Sign up/login with GitHub
   - Click "New Project"
   - Import your repository
   - Vercel will auto-detect settings
   - Click "Deploy"

4. **Configure (if needed):**
   - Root Directory: `university-landing-assignment`
   - Build Command: `cd backend && npm install`
   - Output Directory: `frontend`

5. **Your site will be live at:** `https://your-project.vercel.app`

---

### 🌐 Option 2: Netlify

**Pros:** Free SSL, continuous deployment, form handling

1. **Go to [netlify.com](https://netlify.com)** and sign up/login

2. **Deploy via Web:**
   - Click "Add new site" → "Import an existing project"
   - Connect your Git repository
   - Build settings:
     - Build command: `cd backend && npm install`
     - Publish directory: `frontend`
   - Click "Deploy site"

3. **Or Deploy via CLI:**
   ```bash
   npm install -g netlify-cli
   netlify login
   cd university-landing-assignment
   netlify deploy --prod
   ```

4. **Your site will be live at:** `https://your-site-name.netlify.app`

**Note:** For Netlify, you may need to set up serverless functions for the API endpoints. See Netlify Functions documentation.

---

### ⚡ Option 3: Render

**Pros:** Free SSL, automatic SSL, easy setup

1. **Go to [render.com](https://render.com)** and sign up/login

2. **Create a New Web Service:**
   - Connect your Git repository
   - Settings:
     - Name: `university-landing-pages`
     - Environment: `Node`
     - Build Command: `cd backend && npm install`
     - Start Command: `cd backend && npm start`
     - Root Directory: `backend`

3. **Add Environment Variables (if needed):**
   - `PORT`: `3000` (or leave default)

4. **Click "Create Web Service"**

5. **Your site will be live at:** `https://your-service.onrender.com`

---

### 🚂 Option 4: Railway

**Pros:** Free SSL, simple deployment, good for full-stack apps

1. **Go to [railway.app](https://railway.app)** and sign up/login

2. **Create New Project:**
   - Click "New Project"
   - Select "Deploy from GitHub repo"
   - Choose your repository

3. **Configure:**
   - Root Directory: `backend`
   - Railway will auto-detect Node.js
   - Add environment variable: `PORT=3000` (optional)

4. **Deploy:**
   - Railway will automatically deploy
   - Your site will be live at: `https://your-app.up.railway.app`

---

### 🎯 Option 5: Heroku (Requires Credit Card for SSL)

**Pros:** Well-established platform, good documentation

1. **Install Heroku CLI:**
   ```bash
   npm install -g heroku
   ```

2. **Login:**
   ```bash
   heroku login
   ```

3. **Create App:**
   ```bash
   cd backend
   heroku create your-app-name
   ```

4. **Deploy:**
   ```bash
   git push heroku main
   ```

5. **Your site will be live at:** `https://your-app-name.herokuapp.com`

**Note:** Heroku requires a credit card for SSL on free tier, but other platforms offer free SSL.

---

## Pre-Deployment Checklist

Before deploying, make sure to:

- [ ] Update Pipedream webhook URL in `frontend/script.js`
- [ ] Test all form submissions locally
- [ ] Verify all API endpoints work
- [ ] Test responsive design on mobile devices
- [ ] Check browser console for errors
- [ ] Verify all images/assets load correctly
- [ ] Test modal functionality
- [ ] Test all navigation links

## Post-Deployment Steps

1. **Verify SSL Certificate:**
   - Check that your site loads with `https://`
   - Look for the padlock icon in the browser

2. **Test Form Submission:**
   - Fill out and submit the lead form
   - Check Pipedream workflow for received data

3. **Test API Endpoints:**
   ```bash
   curl https://your-domain.com/api/simple
   curl https://your-domain.com/api/nested
   curl https://your-domain.com/api/courses/fees?university=university1
   ```

4. **Mobile Testing:**
   - Test on actual mobile devices
   - Use browser dev tools mobile emulator
   - Test on different screen sizes

5. **Performance Check:**
   - Use Google PageSpeed Insights
   - Check Lighthouse scores
   - Optimize images if needed

## Environment Variables

If you need to set environment variables:

### Vercel
- Go to Project Settings → Environment Variables
- Add variables as needed

### Netlify
- Go to Site Settings → Build & Deploy → Environment
- Add variables

### Render
- Go to Environment tab
- Add environment variables

### Railway
- Go to Variables tab
- Add environment variables

## Custom Domain (Optional)

All platforms support custom domains:

1. **Purchase a domain** (e.g., from Namecheap, GoDaddy)
2. **Add domain in platform settings:**
   - Vercel: Project Settings → Domains
   - Netlify: Domain Settings → Add custom domain
   - Render: Settings → Custom Domains
3. **Update DNS records** as instructed by the platform
4. **SSL certificate** will be automatically provisioned

## Troubleshooting

### Build Fails
- Check build logs in platform dashboard
- Verify all dependencies are in `package.json`
- Ensure Node.js version is compatible

### API Endpoints Not Working
- Check if backend server is running
- Verify CORS settings
- Check platform-specific routing configuration

### Form Not Submitting
- Verify Pipedream URL is correct
- Check browser console for errors
- Verify CORS is enabled
- Check network tab for failed requests

### SSL Not Working
- Wait a few minutes for SSL provisioning
- Clear browser cache
- Check platform SSL status in dashboard

## Monitoring

Set up monitoring to track:
- Form submissions
- API endpoint usage
- Error rates
- Response times

Most platforms provide basic analytics in their dashboards.

## Backup

Regularly backup:
- Your code (Git repository)
- Pipedream workflow configurations
- Environment variables
- Database (if using one)

---

## Recommended Setup for Production

1. **Hosting:** Vercel or Netlify (easiest setup)
2. **Backend API:** Same platform or separate service
3. **Form Handling:** Pipedream workflow
4. **Monitoring:** Platform analytics + Google Analytics
5. **Domain:** Custom domain for professional appearance

---

**Need Help?** Check the main README.md for more details or the platform's documentation.


