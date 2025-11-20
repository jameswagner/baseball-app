# Deployment Guide

This guide covers deploying the Baseball Stats Application to:
- **Backend**: Railway (FastAPI)
- **Frontend**: Vercel (React/Vite)

---

## 🚂 Backend Deployment (Railway)

### Prerequisites
- Railway account (sign up at [railway.app](https://railway.app))
- GitHub repository with your code

### Step 1: Create Railway Project

1. Go to [railway.app](https://railway.app) and sign in
2. Click **"New Project"**
3. Select **"Deploy from GitHub repo"**
4. Choose your repository
5. Select the `baseball-app/backend` directory as the root

### Step 2: Add PostgreSQL Database

1. In your Railway project, click **"+ New"**
2. Select **"Database"** → **"Add PostgreSQL"**
3. Railway will automatically create a PostgreSQL database
4. Note the connection details (you'll need the `DATABASE_URL`)

### Step 3: Configure Environment Variables

In your Railway project, go to **Variables** tab and add:

```env
# Database (Railway will auto-generate this, but verify it's set)
DATABASE_URL=postgresql://user:password@host:port/database

# OpenAI Configuration
OPENAI_API_KEY=your_openai_api_key_here
OPENAI_MODEL=gpt-4o-mini
OPENAI_MAX_TOKENS=150
OPENAI_TEMPERATURE=0.7
OPENAI_SYSTEM_MESSAGE=You are a baseball statistics expert who writes concise, engaging player descriptions.

# External API Configuration
BASEBALL_API_URL=https://api.hirefraction.com/api/test/baseball

# CORS Configuration (add your Vercel frontend URL after deployment)
CORS_ORIGINS=https://your-app.vercel.app

# API Configuration
DEFAULT_SORT_FIELD=hits
DEFAULT_SORT_ORDER=desc
DEFAULT_PAGE_SIZE=25
```

**Important**: After deploying the frontend, update `CORS_ORIGINS` with your Vercel URL.

### Step 4: Create Procfile (if not exists)

Create a `Procfile` in `baseball-app/backend/`:

```procfile
web: uvicorn app.main:app --host 0.0.0.0 --port $PORT
```

Railway will auto-detect Python and install dependencies from `requirements.txt`, but the Procfile ensures correct startup.

### Step 5: Run Database Migrations

Railway doesn't automatically run migrations. You have two options:

**Option A: Add migration to startup (Recommended)**

Create `baseball-app/backend/railway.json`:

```json
{
  "build": {
    "builder": "NIXPACKS"
  },
  "deploy": {
    "startCommand": "alembic upgrade head && uvicorn app.main:app --host 0.0.0.0 --port $PORT"
  }
}
```

**Option B: Run migrations manually via Railway CLI**

```bash
# Install Railway CLI
npm i -g @railway/cli

# Login
railway login

# Link to your project
railway link

# Run migrations
railway run alembic upgrade head
```

### Step 6: Deploy

1. Railway will automatically deploy when you push to your connected branch
2. Or click **"Deploy"** in the Railway dashboard
3. Wait for deployment to complete
4. Note your backend URL (e.g., `https://your-app.up.railway.app`)

### Step 7: Verify Deployment

1. Visit `https://your-backend-url.railway.app/health` - should return `{"status": "ok"}`
2. Visit `https://your-backend-url.railway.app/docs` - should show Swagger UI

---

## ▲ Frontend Deployment (Vercel)

### Prerequisites
- Vercel account (sign up at [vercel.com](https://vercel.com))
- GitHub repository with your code

### Step 1: Create Vercel Project

1. Go to [vercel.com](https://vercel.com) and sign in
2. Click **"Add New..."** → **"Project"**
3. Import your GitHub repository
4. Configure the project:
   - **Framework Preset**: Vite
   - **Root Directory**: `baseball-app/frontend2`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - **Install Command**: `npm install`

### Step 2: Configure Environment Variables

In Vercel project settings → **Environment Variables**, add:

```env
VITE_API_BASE_URL=https://your-backend-url.railway.app
```

**Important**: Replace `your-backend-url.railway.app` with your actual Railway backend URL.

### Step 3: Deploy

1. Click **"Deploy"**
2. Vercel will build and deploy your frontend
3. Wait for deployment to complete
4. Note your frontend URL (e.g., `https://your-app.vercel.app`)

### Step 4: Update Backend CORS

1. Go back to Railway project
2. Update the `CORS_ORIGINS` environment variable:
   ```
   CORS_ORIGINS=https://your-app.vercel.app
   ```
3. Redeploy the backend (or it will auto-redeploy)

### Step 5: Verify Deployment

1. Visit your Vercel URL
2. The app should load and connect to your Railway backend
3. Test functionality (view players, sort, paginate, etc.)

---

## 🔄 Continuous Deployment

Both platforms support automatic deployments:

- **Railway**: Automatically deploys on push to connected branch
- **Vercel**: Automatically deploys on push to main/master branch

### Branch Strategy

- **Production**: Deploy from `main` branch
- **Staging**: Create separate projects for `develop` branch

---

## 🐛 Troubleshooting

### Backend Issues

**Database connection errors**
- Verify `DATABASE_URL` is set correctly in Railway
- Check PostgreSQL service is running in Railway
- Ensure migrations have run: `railway run alembic upgrade head`

**Import errors**
- Verify `requirements.txt` includes all dependencies
- Check Railway is using Python 3.11+
- Review build logs in Railway dashboard

**CORS errors**
- Ensure `CORS_ORIGINS` includes your Vercel URL
- Check for trailing slashes in URLs
- Verify backend is accessible (not blocked by firewall)

### Frontend Issues

**API connection errors**
- Verify `VITE_API_BASE_URL` is set correctly
- Check backend URL is accessible (visit in browser)
- Ensure CORS is configured on backend
- Check browser console for specific error messages

**Build errors**
- Check Node.js version (Vercel uses Node 18+ by default)
- Review build logs in Vercel dashboard
- Ensure all dependencies are in `package.json`

**Environment variables not working**
- Remember: Vite requires `VITE_` prefix
- Redeploy after adding/changing environment variables
- Check Vercel environment variables are set for correct environment (Production/Preview)

---

## 📝 Additional Configuration

### Custom Domain (Optional)

**Railway:**
1. Go to project settings → **Domains**
2. Add custom domain
3. Update DNS records as instructed

**Vercel:**
1. Go to project settings → **Domains**
2. Add custom domain
3. Update DNS records as instructed

### Environment-Specific Variables

**Vercel** supports different variables for:
- Production
- Preview
- Development

Set variables accordingly in Vercel dashboard.

---

## 🔐 Security Notes

1. **Never commit** `.env` files or API keys to Git
2. Use Railway/Vercel environment variables for secrets
3. Keep `OPENAI_API_KEY` secure
4. Regularly rotate API keys
5. Use HTTPS (both platforms provide this automatically)

---

## 📊 Monitoring

**Railway:**
- View logs in Railway dashboard
- Monitor resource usage
- Set up alerts for errors

**Vercel:**
- View deployment logs
- Monitor analytics
- Set up error tracking (integrate Sentry, etc.)

---

## 🚀 Quick Reference

### Backend (Railway)
- **Root**: `baseball-app/backend`
- **Start Command**: `uvicorn app.main:app --host 0.0.0.0 --port $PORT`
- **Migrations**: `alembic upgrade head`
- **Key Env Vars**: `DATABASE_URL`, `OPENAI_API_KEY`, `CORS_ORIGINS`

### Frontend (Vercel)
- **Root**: `baseball-app/frontend2`
- **Build Command**: `npm run build`
- **Output**: `dist`
- **Key Env Vars**: `VITE_API_BASE_URL`

---

## ✅ Post-Deployment Checklist

- [ ] Backend health check works (`/health`)
- [ ] Backend API docs accessible (`/docs`)
- [ ] Frontend loads without errors
- [ ] Frontend can fetch players from backend
- [ ] CORS configured correctly
- [ ] Database migrations applied
- [ ] Environment variables set correctly
- [ ] OpenAI API key working (test description generation)
- [ ] Pagination works
- [ ] Sorting works
- [ ] Player editing works

---

## 📚 Additional Resources

- [Railway Documentation](https://docs.railway.app)
- [Vercel Documentation](https://vercel.com/docs)
- [FastAPI Deployment](https://fastapi.tiangolo.com/deployment/)
- [Vite Deployment](https://vitejs.dev/guide/static-deploy.html)

