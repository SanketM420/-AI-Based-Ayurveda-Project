# Deployment Guide for Ayurveda Project

This document provides instructions for deploying the Ayurveda project for free using cloud platforms.

## Project Architecture

The project consists of three main components:
1. **Frontend**: Next.js application (in the `project` directory)
2. **Django Backend**: Main API server (in the `django_backend` directory)
3. **Express Server**: Secondary API server (in the `server` directory)

## Deployment Options

### Option 1: Deploy to Vercel (Frontend) + Render (Backend) - Recommended

#### Frontend Deployment (Next.js) to Vercel:

1. Create a free account at [vercel.com](https://vercel.com)
2. Install Vercel CLI: `npm install -g vercel`
3. Navigate to the `project` directory
4. Run `vercel` and follow the prompts:
   - Set up and deploy: Yes
   - Which scope: Your personal account
   - Link to existing project: No
   - What's your project's name: ayurveda-frontend
   - In which directory is your code located: ./
5. After deployment, note the URL provided by Vercel (e.g., https://ayurveda-frontend.vercel.app)

#### Django Backend Deployment to Render:

1. Create a free account at [render.com](https://render.com)
2. Fork your project to GitHub if not already done
3. On Render, click "New" → "Web Service"
4. Connect your GitHub repository
5. Configure the service:
   - Name: ayurveda-django-backend
   - Environment: Python 3
   - Build command: `pip install -r django_backend/requirements.txt`
   - Start command: `gunicorn --bind 0.0.0.0:$PORT django_backend.ayurveda.wsgi:application`
   - Add environment variables:
     - DJANGO_SECRET_KEY (generate a new strong one)
     - DJANGO_DEBUG=False
     - DJANGO_ALLOWED_HOSTS=.onrender.com,your-domain.com
     - CLIENT_ORIGIN=https://ayurveda-frontend.vercel.app
6. Click "Create Web Service"

#### Express Server Deployment to Render:

1. On Render, click "New" → "Web Service"
2. Configure the service:
   - Name: ayurveda-express-server
   - Environment: Node
   - Build command: `npm install`
   - Start command: `npm start`
   - Directory: server
   - Add environment variables:
     - PORT=4000
     - CLIENT_ORIGIN=https://ayurveda-frontend.vercel.app
3. Click "Create Web Service"

### Option 2: All Services on Render

If you prefer to host everything on Render:

1. Create a single web service for the frontend:
   - Build the Next.js app locally: `npm run build` in the `project` directory
   - Deploy the `out` directory as a static site

2. Create separate web services for both backend services as described above.

## Environment Variables

Make sure to set the following environment variables in your deployment environments:

### Frontend (.env.production):
```
NEXT_PUBLIC_DJANGO_API_BASE_URL=https://your-django-app.onrender.com
NEXT_PUBLIC_EXPRESS_API_BASE_URL=https://your-express-app.onrender.com
```

### Django Backend (.env):
```
DJANGO_SECRET_KEY=your-strong-secret-key
DJANGO_DEBUG=False
DJANGO_ALLOWED_HOSTS=.onrender.com,your-domain.com
CLIENT_ORIGIN=https://your-frontend-url.vercel.app
```

### Express Server (.env):
```
PORT=4000
CLIENT_ORIGIN=https://your-frontend-url.vercel.app
```

## Post-Deployment Steps

1. After deploying the Django backend, run database migrations:
   - SSH into your Render service or use a build script
   - Run `python manage.py migrate`

2. Populate initial data:
   - Run `python populate_data.py`

3. Update your frontend environment variables with the actual backend URLs.

## Testing the Deployment

After deploying all services, test the following functionalities:

1. **Frontend Access**:
   - Visit your frontend URL (e.g., https://ayurveda-frontend.vercel.app)
   - Ensure the homepage loads correctly

2. **User Authentication**:
   - Try to register a new user
   - Log in with the newly created account
   - Verify that JWT tokens are properly stored in localStorage

3. **API Connectivity**:
   - Test the assessment questionnaire
   - Submit responses and verify results are displayed
   - Check that dosha analysis and cancer risk prediction work

4. **Backend Services**:
   - Verify that both Django and Express servers are responding
   - Test API endpoints directly if needed

5. **Database Operations**:
   - Ensure user data is persisted
   - Verify that assessment results are saved
   - Check that user profiles can be updated

6. **Cross-Origin Requests**:
   - Confirm that CORS is properly configured
   - Ensure cookies and headers are handled correctly

## Troubleshooting Common Issues

1. **401 Unauthorized Errors**:
   - Check that JWT_SECRET_KEY matches between services
   - Verify that tokens are being refreshed properly
   - Ensure CLIENT_ORIGIN is correctly configured

2. **CORS Errors**:
   - Double-check CORS_ALLOWED_ORIGINS in Django settings
   - Verify CLIENT_ORIGIN environment variables

3. **Database Connection Issues**:
   - Ensure database credentials are correct
   - Check that the database service is running

4. **Static Files Not Loading**:
   - Verify NEXT_PUBLIC_* environment variables
   - Check that the build process completed successfully

## CI/CD Pipelines

Both Vercel and Render provide automatic CI/CD pipelines:
- Push to your GitHub repository
- Changes will be automatically built and deployed
- Monitor deployments through the respective dashboards

## Scaling Considerations

- The backend has been containerized with Docker for easy scaling
- For production use with larger datasets, consider upgrading to paid tiers
- Implement proper monitoring and logging for production environments
- Consider using a managed PostgreSQL database for production
- Set up proper backup strategies for your data