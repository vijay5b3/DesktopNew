# Deployment Checklist

Use this checklist to deploy your React Screen Share Viewer to Vercel!

## 📋 Pre-Deployment Checklist

### ✅ Files Ready
- [ ] All files in `d:\Remote Desktop\Remote Desktop\screen-share-react\`
- [ ] `package.json` exists
- [ ] `src/App.jsx` exists
- [ ] `index.html` exists
- [ ] `vercel.json` exists

### ✅ Create ZIP
- [ ] Open folder: `d:\Remote Desktop\Remote Desktop\screen-share-react\`
- [ ] Select: `src`, `index.html`, `package.json`, `vite.config.js`, `vercel.json`
- [ ] Right-click → Send to → Compressed folder
- [ ] Named: `screen-share-react.zip`

### ✅ Vercel Account
- [ ] Go to: https://vercel.com
- [ ] Sign up or login
- [ ] Account ready

## 🚀 Deployment Steps

### Step 1: Upload to Vercel
- [ ] Go to: https://vercel.com/new
- [ ] Click "Import" or drag-drop ZIP file
- [ ] ZIP file uploaded successfully

### Step 2: Configure (Auto-detected)
- [ ] Framework: Vite (should be auto-detected)
- [ ] Build Command: `npm run build`
- [ ] Output Directory: `dist`
- [ ] All settings look correct

### Step 3: Deploy
- [ ] Click "Deploy" button
- [ ] Wait for build to complete (~1 minute)
- [ ] See "Congratulations!" message

### Step 4: Get URL
- [ ] Copy your URL: `https://_________.vercel.app`
- [ ] Test URL in browser
- [ ] See connection form

## 🖥️ Desktop Server Setup

### Step 1: Start Server
- [ ] Navigate to server folder
- [ ] Run `ScreenShareServer.exe`
- [ ] Click "Start Server"
- [ ] See "Server running..." message

### Step 2: Note Details
- [ ] Server URL: `http://localhost:8080`
- [ ] Auth Token: `________________` (copy from app)
- [ ] Keep window open

### Step 3: Setup ngrok
- [ ] Download ngrok from: https://ngrok.com/download
- [ ] Extract to folder (e.g., `C:\ngrok\`)
- [ ] Open PowerShell
- [ ] Navigate: `cd C:\ngrok`
- [ ] Run: `.\ngrok http 8080`

### Step 4: Get ngrok URL
- [ ] Copy HTTPS URL: `https://_________.ngrok.io`
- [ ] Convert to WebSocket: `wss://_________.ngrok.io`
- [ ] Keep PowerShell window open

## 🌐 Connect and Test

### Step 1: Open Vercel App
- [ ] Open: `https://_________.vercel.app`
- [ ] See connection form

### Step 2: Enter Details
- [ ] Server URL: `wss://_________.ngrok.io`
- [ ] Auth Token: `________________`
- [ ] Click "Connect"

### Step 3: Verify
- [ ] See "Connected" status (green)
- [ ] See your screen in viewer
- [ ] Stats showing (FPS, frames)
- [ ] Can go fullscreen

## 📱 Test on Mobile

### From Phone
- [ ] Open browser on phone
- [ ] Go to: `https://_________.vercel.app`
- [ ] Enter same details as above
- [ ] Connect successfully
- [ ] See PC screen on phone!

## 🎉 Success Criteria

All of these should be ✅:
- [ ] Vercel app deployed with public URL
- [ ] Desktop server running
- [ ] ngrok running and showing "online"
- [ ] Connection successful from browser
- [ ] Screen visible and updating
- [ ] Stats showing correct FPS (~15)
- [ ] Can access from phone
- [ ] Fullscreen works

## 🐛 Troubleshooting

If something doesn't work:

### Connection Failed
- [ ] Desktop server is running?
- [ ] ngrok is running?
- [ ] Server URL starts with `wss://`?
- [ ] Auth token copied exactly?

### Blank Screen
- [ ] Frames being captured? (check server console)
- [ ] WebSocket connected? (check status)
- [ ] Browser console has errors? (F12)

### Can't Access on Phone
- [ ] Using correct Vercel URL?
- [ ] Phone has internet?
- [ ] ngrok URL is correct?

## 📝 Save These URLs

Write down for future use:

**Vercel URL:**
```
https://______________________________.vercel.app
```

**Current ngrok URL:** (changes each restart)
```
wss://______________________________.ngrok.io
```

**Auth Token:** (from desktop server)
```
________________________________________________________________
```

## 🔄 Daily Use Checklist

Every time you want to screen share:

- [ ] Start ScreenShareServer.exe
- [ ] Start ngrok (`.\ngrok http 8080`)
- [ ] Copy new ngrok URL
- [ ] Open Vercel app on device
- [ ] Enter ngrok URL and token
- [ ] Connect!

Note: Vercel app stays deployed - only server and ngrok need restarting.

## ✅ Completion

- [ ] Everything working perfectly
- [ ] URLs saved
- [ ] Instructions understood
- [ ] Ready to share screen anytime!

---

**Status: Ready to Deploy! 🚀**

Start with the Pre-Deployment Checklist and work through each section!
