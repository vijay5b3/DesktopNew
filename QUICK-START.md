# Quick Start Guide - Screen Share with React Viewer

Get your screen sharing up and running in 5 minutes!

## 🎯 What You'll Achieve

- Share your PC screen remotely
- View on any device (phone, tablet, laptop)
- Access from anywhere via internet

## 📦 What You Have

1. **Desktop Server** (Windows EXE)
   - Location: `d:\Remote Desktop\Remote Desktop\ScreenShareServer\bin\Release\net8.0-windows\publish\`
   - File: `ScreenShareServer.exe`

2. **React Web Viewer** (Web App)
   - Location: `d:\Remote Desktop\Remote Desktop\screen-share-react\`
   - Deploy to Vercel for public access

## ⚡ Quick Setup

### Part 1: Deploy Web Viewer (5 minutes)

1. **Create ZIP file**
   - Go to: `d:\Remote Desktop\Remote Desktop\screen-share-react\`
   - Select all files (src, index.html, package.json, etc.)
   - Right-click → Send to → Compressed folder
   - Name it: `screen-share-react.zip`

2. **Upload to Vercel**
   - Go to: https://vercel.com/new
   - Sign up/login (use GitHub for easy signup)
   - Drag and drop your ZIP file
   - Click "Deploy"
   - Wait 1 minute
   - Get your URL: `https://your-app.vercel.app`

✅ Done! Your web viewer is now live.

### Part 2: Start Desktop Server (2 minutes)

1. **Run the Server**
   - Navigate to: `d:\Remote Desktop\Remote Desktop\ScreenShareServer\bin\Release\net8.0-windows\publish\`
   - Double-click: `ScreenShareServer.exe`
   - Click: "Start Server"

2. **Note the Details**
   - Server URL: `http://localhost:8080`
   - Auth Token: (shown in the app, e.g., `Ab12Cd34...`)
   - Keep this window open!

✅ Server is running and capturing your screen.

### Part 3: Expose to Internet with ngrok (2 minutes)

Since your server runs locally, you need ngrok to make it accessible online.

1. **Download ngrok**
   - Go to: https://ngrok.com/download
   - Download for Windows
   - Extract to a folder (e.g., `C:\ngrok\`)

2. **Run ngrok**
   - Open PowerShell
   - Navigate to ngrok folder:
     ```powershell
     cd C:\ngrok
     ```
   - Run:
     ```powershell
     .\ngrok http 8080
     ```

3. **Get Your URL**
   - Look for line: `Forwarding https://abc123.ngrok.io -> http://localhost:8080`
   - Your ngrok URL: `https://abc123.ngrok.io`
   - Convert to WebSocket: `wss://abc123.ngrok.io/screenshare/` (replace `https` with `wss` and add `/screenshare/`)

✅ Your server is now accessible from internet!

### Part 4: Connect and View (1 minute)

1. **Open Web Viewer**
   - On any device, go to: `https://your-app.vercel.app`

2. **Enter Connection Details**
   - Server URL: `wss://abc123.ngrok.io/screenshare/` (your ngrok URL with `wss://` and `/screenshare/`)
   - Auth Token: (copy from your desktop server)
   - Click: "Connect"

3. **View Your Screen**
   - Your PC screen appears in the browser!
   - Double-click for fullscreen
   - Works on phone, tablet, any device!

✅ You're now viewing your PC screen remotely!

## 📱 Access from Your Phone

1. Make sure:
   - Desktop server is running (ScreenShareServer.exe)
   - ngrok is running (PowerShell window open)

2. On your phone:
   - Open browser
   - Go to your Vercel URL
   - Enter ngrok WebSocket URL and token
   - Tap "Connect"

3. Enjoy:
   - Your PC screen on your phone!
   - Scroll, zoom as needed
   - Tap fullscreen button for full view

## 🎮 Usage Tips

### Keep Everything Running
- Desktop server must stay open
- ngrok must stay open
- If you close either, connection drops

### Better Performance
- Use WiFi (not cellular data)
- Close other apps on phone
- Wired internet on PC is best

### Security
- ngrok URLs are temporary (change when restarted)
- Auth tokens validate every connection
- Only people with token can view

## 🔄 Daily Use

**Every time you want to share:**

1. Start desktop server (ScreenShareServer.exe)
2. Start ngrok (`.\ngrok http 8080`)
3. Copy new ngrok URL (it changes each time)
4. Open Vercel app on any device
5. Enter ngrok URL and token
6. Connect!

**Note:** Vercel app stays deployed - you only need to start the server and ngrok.

## 🐛 Troubleshooting

### "Connection Failed"
- Check desktop server is running (look for "Server running..." message)
- Verify ngrok is running (should show "Session Status: online")
- Ensure ngrok URL starts with `wss://` (not `https://`)
- Copy auth token exactly (no extra spaces)

### Blank Screen
- Server is running but may not be capturing
- Check server console for errors
- Try minimizing the web viewer (avoid feedback loop)
- Restart desktop server

### Slow/Laggy
- Check your internet speed
- Close unnecessary programs
- Restart ngrok for a different server region

### ngrok "Session Expired"
- Free ngrok sessions timeout after 8 hours
- Restart ngrok to get new session
- Consider ngrok Pro for longer sessions

## 📊 What You're Seeing

**Status Bar shows:**
- 🟢 Connected / 🔴 Disconnected
- FPS: Frames per second (should be ~15)
- Frames: Total frames received
- Data: Total data transferred

**Good Performance:**
- FPS: 10-15
- No lag or freezing
- Smooth screen updates

## 🎯 Common Use Cases

### Work from Anywhere
- Access your work PC from home
- View your home PC from office
- No VPN or complex setup needed

### Remote Support
- Help family/friends with tech issues
- Share your screen with them
- They see exactly what you see

### Monitor Systems
- Keep eye on running processes
- Watch long-running tasks
- Check status from anywhere

### Presentations
- Share your screen in meetings
- Demo software to remote audience
- Real-time screen sharing

## 🔐 Security Notes

- **Auth Token**: Required for every connection
- **Temporary URLs**: ngrok URLs change on restart
- **Local Server**: Nothing stored in cloud
- **Direct Connection**: No third-party recording
- **HTTPS/WSS**: Encrypted communication

## 💡 Pro Tips

1. **Bookmark Your Vercel URL** for quick access
2. **Save Auth Token** securely if it doesn't change
3. **Create Desktop Shortcuts** for server and ngrok
4. **Use ngrok Pro** for custom domains and longer sessions
5. **Test Locally First** before using ngrok

## 📞 Need Help?

Check these in order:
1. ✅ Desktop server running?
2. ✅ ngrok running and showing green "online"?
3. ✅ ngrok URL copied correctly with `wss://`?
4. ✅ Auth token copied exactly?
5. ✅ Internet connection working?

If all checked and still issues:
- Restart desktop server
- Restart ngrok
- Try different browser
- Check browser console (F12) for errors

## 🎉 You're All Set!

Your screen sharing system is ready to use anytime. Just remember the three parts:

1. **Desktop Server** - captures your screen
2. **ngrok** - exposes server to internet  
3. **Vercel App** - displays screen in browser

Happy screen sharing! 🚀

---

## 📋 Quick Command Reference

**Start ngrok:**
```powershell
cd C:\ngrok
.\ngrok http 8080
```

**Deploy to Vercel:**
```bash
cd "d:\Remote Desktop\Remote Desktop\screen-share-react"
vercel --prod
```

**Test locally:**
```bash
cd "d:\Remote Desktop\Remote Desktop\screen-share-react"
npm install
npm run dev
```
