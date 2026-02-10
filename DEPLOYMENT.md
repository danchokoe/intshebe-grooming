# Deployment Guide - Intshebe Grooming

## AWS Amplify Deployment

### Prerequisites
- GitHub account
- AWS account with Amplify access
- Gemini API key from Google AI Studio

### Step 1: GitHub Repository Setup
This repository is ready to be pushed to GitHub.

### Step 2: AWS Amplify Configuration

1. **Connect Repository**
   - Go to AWS Amplify Console
   - Click "New app" → "Host web app"
   - Connect your GitHub account
   - Select this repository

2. **Build Settings**
   Amplify should auto-detect the build settings. Verify they match:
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
       baseDirectory: dist
       files:
         - '**/*'
     cache:
       paths:
         - node_modules/**/*
   ```

3. **Environment Variables**
   In Amplify Console → App Settings → Environment Variables, add:
   - Key: `VITE_GEMINI_API_KEY`
   - Value: `[Your Gemini API Key]`
   - ⚠️ Get your key from: https://makersuite.google.com/app/apikey
   - ⚠️ Keep this secure and never commit to repository

4. **Deploy**
   - Click "Save and deploy"
   - Amplify will automatically build and deploy your app
   - You'll get a URL like: `https://main.xxxxx.amplifyapp.com`

### Step 3: Custom Domain (Optional)
1. Go to Domain Management in Amplify
2. Add your custom domain (e.g., intshebe.co.za)
3. Follow DNS configuration instructions
4. SSL certificate is automatically provisioned

### Step 4: Add Product Images
After deployment, you need to add your product images to the `public` folder:
- `public/logo.png` or `public/logo.jpg` - Intshebe logo for preloader
- `public/prod1.jpg` - Team/product image for Brand Story section
- `public/team.jpg` - Team photo (optional)

Then commit and push to trigger a new deployment.

### Continuous Deployment
- Every push to the main branch automatically triggers a new deployment
- Pull requests create preview deployments
- Rollback to previous versions is available in Amplify Console

### Monitoring
- View build logs in Amplify Console
- Monitor performance and errors
- Set up custom alerts

### Important Notes
- ✅ `.env.local` is gitignored (contains sensitive data)
- ✅ `.env.example` is committed (template only)
- ✅ Environment variables are set in Amplify Console
- ✅ API key is never exposed in client-side code (Vite handles this securely)

### Troubleshooting

**Build Fails:**
- Check build logs in Amplify Console
- Verify environment variables are set correctly
- Ensure Node.js version compatibility

**API Key Not Working:**
- Verify `VITE_GEMINI_API_KEY` is set in Amplify environment variables
- Check that the key has proper permissions in Google AI Studio
- Redeploy after adding environment variables

**Images Not Loading:**
- Ensure images are in the `public` folder
- Check image paths in components
- Verify images are committed to repository

### Support
For deployment issues, contact:
- Developer: Dan Chokoe (https://danchokoe.co.za)
- Agency: Woke Owl (https://wokeowl.co.za)
