# Screen Share Web Viewer - React

A modern React-based web viewer for the Screen Share Desktop application. This viewer connects to your desktop server via WebSocket and displays the shared screen in real-time.

## 🌟 Features

- Real-time screen sharing via WebSocket
- Token-based authentication
- Full-screen support
- Live statistics (FPS, frames, data transferred)
- Responsive design (mobile-friendly)
- Modern UI with animations

## 📋 Prerequisites

- Node.js 18 or higher
- npm or yarn
- Screen Share Desktop Server running on your PC

## 🚀 Quick Start

### Local Development

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm run dev
   ```
   The app will be available at `http://localhost:3000`

3. **Build for Production**
   ```bash
   npm run build
   ```

## 🌐 Deploy to Vercel

### Option 1: Deploy via Vercel CLI

1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Login to Vercel**
   ```bash
   vercel login
   ```

3. **Deploy**
   ```bash
   vercel
   ```
   Follow the prompts. For production deployment:
   ```bash
   vercel --prod
   ```

### Option 2: Deploy via Vercel Dashboard

1. Go to [vercel.com](https://vercel.com)
2. Sign up or log in
3. Click "Add New" → "Project"
4. Import this project:
   - You can upload the folder as a ZIP
   - Or connect your GitHub repository
5. Configure:
   - Framework Preset: **Vite**
   - Build Command: `npm run build`
   - Output Directory: `dist`
6. Click "Deploy"

Your app will be live at: `https://your-project-name.vercel.app`

## 🖥️ How to Use

### Step 1: Start Your Desktop Server

1. Run the **ScreenShareServer.exe** on your Windows PC
2. Click "Start Server"
3. Note the **Server URL** and **Auth Token** displayed

### Step 2: Expose Server to Internet (if connecting remotely)

Since your desktop server runs locally, you need to expose it:

**Using ngrok (Recommended):**

1. Download ngrok from [ngrok.com](https://ngrok.com)
2. Run:
   ```bash
   ngrok http 8080
   ```
3. Copy the HTTPS URL (e.g., `https://abc123.ngrok.io`)
4. Use this as your Server URL in the web viewer

### Step 3: Connect from Web Viewer

1. Open your deployed Vercel app
2. Enter:
   - **Server URL**: `wss://your-ngrok-url/screenshare/` (or `ws://localhost:8080/screenshare/` for local testing)
   - **Auth Token**: The token from your desktop server
3. Click "Connect"
4. Your screen will appear in the browser!

## 🔧 Configuration

### Environment Variables

You can set default values by creating a `.env` file:

```env
VITE_DEFAULT_SERVER_URL=wss://your-server.ngrok.io
```

Then use in code:
```javascript
const [serverUrl, setServerUrl] = useState(
  import.meta.env.VITE_DEFAULT_SERVER_URL || ''
);
```

## 📱 Mobile Access

1. Deploy the React app to Vercel (gets public URL)
2. Run desktop server with ngrok (gets public URL)
3. Open Vercel URL on your phone
4. Enter ngrok WebSocket URL and auth token
5. View your PC screen on your phone!

## 🛠️ Troubleshooting

### Connection Fails

- **Check Server URL format**: Must start with `ws://` or `wss://`
- **Verify ngrok is running**: Should show "Session Status: online"
- **Check auth token**: Copy-paste exactly from desktop server
- **Firewall**: Ensure ngrok tunnel is not blocked

### Blank Screen

- Check if desktop server is capturing frames (check server console)
- Verify WebSocket connection is active (check browser console)
- Try refreshing the page

### Slow Performance

- Check your internet connection
- Desktop server captures at 15 FPS by default
- Large screens may require more bandwidth

## 📂 Project Structure

```
screen-share-react/
├── public/             # Static assets
├── src/
│   ├── App.jsx        # Main React component
│   ├── App.css        # Styling
│   ├── main.jsx       # React entry point
│   └── index.css      # Global styles
├── index.html         # HTML template
├── package.json       # Dependencies
├── vite.config.js     # Vite configuration
└── vercel.json        # Vercel deployment config
```

## 🎨 Customization

### Change Colors

Edit `src/App.css` and `src/index.css` to customize the color scheme.

### Adjust Screen Size

In `App.jsx`, modify the canvas container styling or adjust max-width/height.

### Change Frame Rate

This is controlled by the desktop server, not the web viewer.

## 🔒 Security Notes

- Always use HTTPS/WSS in production
- Keep auth tokens secret
- Tokens are 32-byte Base64 encoded strings
- Server validates tokens before streaming

## 📦 Dependencies

- **React 18**: UI framework
- **Vite**: Build tool and dev server
- Native WebSocket API for real-time communication
- Canvas API for rendering frames

## 🚀 Performance Tips

1. Use WSS (secure WebSocket) in production
2. Deploy viewer to Vercel for fast global CDN
3. Use ngrok Pro for better tunnel performance
4. Close unnecessary tabs when viewing
5. Use wired internet connection for best quality

## 📞 Support

If you encounter issues:
1. Check browser console for errors (F12)
2. Verify desktop server is running and showing "Server running..."
3. Test with local connection first (`ws://localhost:8080`)
4. Ensure ngrok tunnel is active for remote access

## 📄 License

This project is provided as-is for personal use.

---

**Made with ❤️ for seamless screen sharing**
