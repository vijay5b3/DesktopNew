import { useState, useRef, useEffect } from 'react'
import './App.css'

function App() {
  // State management
  const [serverUrl, setServerUrl] = useState('ws://localhost:8080/screenshare/')
  const [authToken, setAuthToken] = useState('')
  const [isConnected, setIsConnected] = useState(false)
  const [status, setStatus] = useState('Disconnected')
  const [stats, setStats] = useState({ fps: 0, frames: 0, data: 0 })
  const [error, setError] = useState('')

  // Refs
  const wsRef = useRef(null)
  const canvasRef = useRef(null)
  const fpsCounterRef = useRef(0)
  const lastFpsUpdateRef = useRef(Date.now())

  // Connect to WebSocket server
  const connect = () => {
    if (!serverUrl || !authToken) {
      setError('Please enter both Server URL and Auth Token')
      return
    }

    setError('')
    setStatus('Connecting...')

    try {
      // Create WebSocket connection
      const ws = new WebSocket(serverUrl)
      wsRef.current = ws

      ws.onopen = () => {
        console.log('WebSocket connected')
        setStatus('Authenticating...')
        
        // Send authentication token
        ws.send(JSON.stringify({
          type: 'auth',
          token: authToken
        }))
      }

      ws.onmessage = (event) => {
        if (typeof event.data === 'string') {
          // Text message (auth response or error)
          try {
            const message = JSON.parse(event.data)
            if (message.type === 'auth_success') {
              setIsConnected(true)
              setStatus('Connected')
              console.log('Authentication successful')
            } else if (message.type === 'error') {
              setError(message.message || 'Authentication failed')
              setStatus('Error')
              ws.close()
            }
          } catch (e) {
            console.error('Error parsing message:', e)
          }
        } else {
          // Binary data (screen frame)
          handleFrame(event.data)
        }
      }

      ws.onerror = (error) => {
        console.error('WebSocket error:', error)
        setError(`Connection failed. Make sure server is running on ${serverUrl}`)
        setStatus('Error')
      }

      ws.onclose = () => {
        console.log('WebSocket closed')
        setIsConnected(false)
        setStatus('Disconnected')
        wsRef.current = null
      }

    } catch (error) {
      setError('Failed to connect: ' + error.message)
      setStatus('Error')
    }
  }

  // Disconnect from server
  const disconnect = () => {
    if (wsRef.current) {
      wsRef.current.close()
      wsRef.current = null
    }
    setIsConnected(false)
    setStatus('Disconnected')
    setStats({ fps: 0, frames: 0, data: 0 })
  }

  // Handle incoming frame data
  const handleFrame = async (data) => {
    try {
      const canvas = canvasRef.current
      if (!canvas) return

      // Create image from binary data
      const blob = new Blob([data], { type: 'image/jpeg' })
      const url = URL.createObjectURL(blob)
      
      const img = new Image()
      img.onload = () => {
        // Draw image on canvas
        const ctx = canvas.getContext('2d')
        canvas.width = img.width
        canvas.height = img.height
        ctx.drawImage(img, 0, 0)
        URL.revokeObjectURL(url)

        // Update stats
        updateStats(data.size)
      }
      img.src = url

    } catch (error) {
      console.error('Error handling frame:', error)
    }
  }

  // Update statistics
  const updateStats = (dataSize) => {
    fpsCounterRef.current++
    
    const now = Date.now()
    const elapsed = (now - lastFpsUpdateRef.current) / 1000

    if (elapsed >= 1.0) {
      const fps = fpsCounterRef.current / elapsed
      
      setStats(prev => ({
        fps: fps.toFixed(1),
        frames: prev.frames + fpsCounterRef.current,
        data: prev.data + (dataSize / 1024 / 1024)
      }))

      fpsCounterRef.current = 0
      lastFpsUpdateRef.current = now
    }
  }

  // Toggle fullscreen
  const toggleFullscreen = () => {
    const viewer = document.querySelector('.viewer-container')
    if (!document.fullscreenElement) {
      viewer?.requestFullscreen()
    } else {
      document.exitFullscreen()
    }
  }

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (wsRef.current) {
        wsRef.current.close()
      }
    }
  }, [])

  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <h1>🖥️ Screen Share Viewer</h1>
        <p>Connect to a remote screen sharing server</p>
      </header>

      {/* Connection Panel */}
      {!isConnected && (
        <div className="connection-panel">
          <h2>Connection Settings</h2>
          
          {error && (
            <div className="alert alert-error">
              ⚠️ {error}
            </div>
          )}

          <div className="form-group">
            <label>Server URL</label>
            <input
              type="text"
              value={serverUrl}
              onChange={(e) => setServerUrl(e.target.value)}
              placeholder="ws://localhost:8080/screenshare/"
              disabled={isConnected}
            />
            <small>WebSocket URL of the screen share server (include /screenshare/ path)</small>
          </div>

          <div className="form-group">
            <label>Auth Token</label>
            <input
              type="text"
              value={authToken}
              onChange={(e) => setAuthToken(e.target.value)}
              placeholder="Enter authentication token"
              disabled={isConnected}
            />
            <small>Security token from the server</small>
          </div>

          <button 
            className="btn btn-connect"
            onClick={connect}
            disabled={isConnected || !serverUrl || !authToken}
          >
            {status === 'Connecting...' ? '⏳ Connecting...' : '🔗 Connect'}
          </button>
        </div>
      )}

      {/* Status Bar */}
      {isConnected && (
        <div className="status-bar">
          <div className="status-item">
            <span className={`indicator ${isConnected ? 'connected' : ''}`}></span>
            <span className="status-text">{status}</span>
          </div>
          <div className="status-item">
            <span className="stat-label">FPS:</span>
            <span className="stat-value">{stats.fps}</span>
          </div>
          <div className="status-item">
            <span className="stat-label">Frames:</span>
            <span className="stat-value">{stats.frames}</span>
          </div>
          <div className="status-item">
            <span className="stat-label">Data:</span>
            <span className="stat-value">{stats.data.toFixed(2)} MB</span>
          </div>
          <div className="button-group">
            <button className="btn btn-small btn-fullscreen" onClick={toggleFullscreen}>
              ⛶ Fullscreen
            </button>
            <button className="btn btn-small btn-disconnect" onClick={disconnect}>
              ✕ Disconnect
            </button>
          </div>
        </div>
      )}

      {/* Video Viewer */}
      <div className="viewer-container">
        <canvas 
          ref={canvasRef} 
          className="screen-canvas"
          onDoubleClick={toggleFullscreen}
        />
        {!isConnected && (
          <div className="viewer-placeholder">
            <div className="placeholder-content">
              <div className="placeholder-icon">🖥️</div>
              <h3>Not Connected</h3>
              <p>Enter server details above to start viewing</p>
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="footer">
        <p>Secure Screen Share Viewer | {new Date().getFullYear()}</p>
      </footer>
    </div>
  )
}

export default App
