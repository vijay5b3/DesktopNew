# Vercel Deployment Guide

This guide walks you through deploying the React Screen Share Viewer to Vercel.

## 🎯 What You'll Get

After deployment, you'll have:
- A public URL like `https://your-app.vercel.app`
- Accessible from any device (phone, tablet, laptop)
- Free hosting with Vercel's generous free tier
- Automatic HTTPS
- Fast global CDN

## 📋 Prerequisites

- Vercel account (free) - sign up at [vercel.com](https://vercel.com)
- Your React project folder: `screen-share-react`

## 🚀 Method 1: Deploy via Vercel Dashboard (Easiest)

### Step 1: Prepare Your Project

The project is already configured with `vercel.json`. No changes needed!

### Step 2: Create a ZIP File

1. Navigate to your project folder:
   ```
   d:\Remote Desktop\Remote Desktop\screen-share-react
   ```

2. Select all these files/folders:
   - `src/` folder
   - `public/` folder (if exists)
   - `index.html`
   - `package.json`
   - `vite.config.js`
   - `vercel.json`
   - `README.md`

3. Right-click → Send to → Compressed (zipped) folder
4. Name it `screen-share-react.zip`

### Step 3: Upload to Vercel

1. Go to [vercel.com/new](https://vercel.com/new)
2. If not logged in, sign up with:
   - GitHub account (recommended)
   - GitLab account
   - Bitbucket account
   - Email

3. Click "Deploy" or "Add New Project"

4. Choose "Upload" or drag and drop your ZIP file

5. Vercel will auto-detect settings:
   - **Framework Preset**: Vite ✓
   - **Build Command**: `npm run build` ✓
   - **Output Directory**: `dist` ✓
   - **Install Command**: `npm install` ✓

6. Click "Deploy"

### Step 4: Wait for Build

- Build takes 30-60 seconds
- You'll see a progress screen
- Once done, you'll get a success message

### Step 5: Get Your URL

After deployment succeeds:
- You'll see: "🎉 Congratulations!"
- Your URL: `https://your-project-name.vercel.app`
- Click "Visit" to open your app

## 🚀 Method 2: Deploy via GitHub (Recommended for Updates)

### Step 1: Push to GitHub

1. Create a new repository on GitHub
2. In your project folder, run:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/YOUR_USERNAME/screen-share-viewer.git
   git push -u origin main
   ```

### Step 2: Import to Vercel

1. Go to [vercel.com/new](https://vercel.com/new)
2. Click "Import Git Repository"
3. Select your GitHub repository
4. Click "Import"
5. Keep default settings and click "Deploy"

**Benefits:**
- Future updates: Just `git push` and Vercel auto-deploys
- Version history
- Easy rollbacks

## 🚀 Method 3: Deploy via Vercel CLI

### Step 1: Install Vercel CLI

```bash
npm install -g vercel
```

### Step 2: Login

```bash
vercel login
```
Choose your login method (GitHub/email)

### Step 3: Deploy

Navigate to your project:
```bash
cd "d:\Remote Desktop\Remote Desktop\screen-share-react"
```

Deploy:
```bash
vercel
```

Follow prompts:
- Set up and deploy? **Y**
- Which scope? Choose your account
- Link to existing project? **N**
- Project name? **screen-share-viewer** (or custom name)
- Directory? `.` (current directory)
- Override settings? **N**

For production:
```bash
vercel --prod
```

## ✅ Verify Deployment

1. Open your Vercel URL
2. You should see the connection form
3. Test with:
   - Server URL: `ws://localhost:8080` (if server running locally)
   - Auth Token: (from your desktop server)

## 🔧 Configure Custom Domain (Optional)

1. Go to Vercel Dashboard → Your Project → Settings → Domains
2. Add your custom domain
3. Follow DNS configuration instructions
4. Wait for SSL certificate (automatic)

## 📱 Access from Phone

1. **Start Desktop Server**
   - Run `ScreenShareServer.exe`
   - Click "Start Server"
   - Note the auth token

2. **Expose Server with ngrok**
   ```bash
   ngrok http 8080
   ```
   - Copy the HTTPS URL (e.g., `https://abc123.ngrok.io`)
   - Convert to WebSocket: `wss://abc123.ngrok.io`

3. **Open on Phone**
   - Go to your Vercel URL
   - Enter:
     - Server URL: `wss://abc123.ngrok.io`
     - Auth Token: (from desktop server)
   - Click Connect

## 🎨 Customize Your App

### Update Project Name

1. Go to Vercel Dashboard
2. Click your project
3. Settings → General → Project Name
4. Change and save

### Environment Variables

If you want to set a default server URL:

1. Vercel Dashboard → Your Project → Settings → Environment Variables
2. Add:
   - Name: `VITE_DEFAULT_SERVER_URL`
   - Value: `wss://your-ngrok-url`
3. Redeploy

## 🔄 Update Your Deployed App

### If deployed via ZIP:
1. Make changes to your local files
2. Create new ZIP
3. Vercel Dashboard → Your Project → Deployments → "Redeploy"
4. Upload new ZIP

### If deployed via GitHub:
```bash
git add .
git commit -m "Updated feature"
git push
```
Vercel auto-deploys!

### If deployed via CLI:
```bash
vercel --prod
```

## 🐛 Troubleshooting

### Build Fails

**Error: "Cannot find module"**
- Ensure `package.json` is in the ZIP
- Try deleting `node_modules` and rebuilding

**Error: "Build command failed"**
- Check `vite.config.js` is present
- Verify `src/main.jsx` exists

### App Loads But Connection Fails

- Check Server URL format: `ws://` or `wss://`
- Verify desktop server is running
- Ensure ngrok is active for remote connections
- Check auth token is correct

### 404 on Page Refresh

- This shouldn't happen with `vercel.json` configured
- If it does, check `vercel.json` has the rewrite rule

## 💰 Vercel Pricing

**Free Tier includes:**
- Unlimited deployments
- 100 GB bandwidth per month
- Automatic HTTPS
- Global CDN
- Custom domains (1 domain free)

Perfect for personal use!

## 📊 Monitor Your App

Vercel Dashboard shows:
- Live deployment status
- Build logs
- Analytics (page views, visitors)
- Performance metrics

## 🎉 Success!

Your React Screen Share Viewer is now live on Vercel! 🚀

Access it from anywhere:
- **Desktop**: Open Vercel URL in browser
- **Phone**: Open Vercel URL in mobile browser
- **Tablet**: Open Vercel URL in tablet browser

## 📞 Need Help?

Common issues and solutions:
1. **Can't connect**: Verify ngrok is running and server is started
2. **Slow performance**: Check internet connection and ngrok region
3. **Build errors**: Ensure all files are in the ZIP/repo
4. **Blank screen**: Check browser console for WebSocket errors

---

**Happy Screen Sharing! 🎉**
