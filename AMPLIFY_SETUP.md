# AWS Amplify Deployment Guide

## Quick Setup Steps

### 1. Access AWS Amplify Console
Go to: https://console.aws.amazon.com/amplify/

### 2. Create New App
1. Click **"New app"** → **"Host web app"**
2. Select **GitHub** as your repository provider
3. Authorize AWS Amplify to access your GitHub account

### 3. Select Repository
1. Choose: **danchokoe/intshebe-grooming**
2. Branch: **main**
3. Click **Next**

### 4. Configure Build Settings
Amplify will auto-detect settings from `amplify.yml`. Verify:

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

Click **Next**

### 5. Add Environment Variables
**CRITICAL STEP** - Add your Gemini API key:

1. Expand **"Advanced settings"**
2. Click **"Add environment variable"**
3. Add:
   - **Key**: `VITE_GEMINI_API_KEY`
   - **Value**: `[Your Gemini API Key from Google AI Studio]`

⚠️ **Important**: Get your API key from https://makersuite.google.com/app/apikey
⚠️ **Security**: Never commit API keys to the repository.

### 6. Review and Deploy
1. Review all settings
2. Click **"Save and deploy"**
3. Wait for build to complete (3-5 minutes)

### 7. Access Your Site
Once deployed, you'll get a URL like:
```
https://main.d1234abcd5678.amplifyapp.com
```

## Post-Deployment Steps

### Add Custom Domain (Optional)
1. Go to **Domain management** in Amplify Console
2. Click **"Add domain"**
3. Enter your domain (e.g., `intshebe.co.za`)
4. Follow DNS configuration instructions
5. SSL certificate is automatically provisioned

### Monitor Your App
- **Build logs**: Check for any errors
- **Performance**: Monitor load times
- **Errors**: Set up CloudWatch alerts

### Update Environment Variables
If you need to update the API key:
1. Go to **App settings** → **Environment variables**
2. Edit `VITE_GEMINI_API_KEY`
3. Click **Save**
4. Redeploy the app

## Continuous Deployment

✅ **Automatic deployments** on every push to `main` branch
✅ **Preview deployments** for pull requests
✅ **Rollback** to previous versions anytime

## Troubleshooting

### Build Fails
- Check build logs in Amplify Console
- Verify environment variables are set
- Ensure `amplify.yml` is in repository root

### API Key Not Working
- Verify `VITE_GEMINI_API_KEY` is set correctly
- Check key has proper permissions in Google AI Studio
- Redeploy after adding environment variables

### Images Not Loading
- Ensure images are in `public/` folder
- Check image paths in components
- Verify images are committed to repository

## Cost Estimate

AWS Amplify Free Tier includes:
- 1,000 build minutes per month
- 15 GB served per month
- 5 GB stored per month

Typical monthly cost: **$0-5** for small sites

## Support

For deployment issues:
- **Developer**: info@danchokoe.co.za
- **AWS Support**: https://console.aws.amazon.com/support/

## Security Checklist

✅ API key stored in Amplify environment variables
✅ `.env.local` excluded from git
✅ HTTPS enabled by default
✅ Environment variables encrypted at rest

---

**Repository**: https://github.com/danchokoe/intshebe-grooming
**Deployment Platform**: AWS Amplify
