/**
 * Puzzle Hub - Main Server
 * Node.js + Express + MongoDB + WebSockets
 */
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const http = require('http');
const WebSocket = require('ws');
const connectDB = require('./config/db');

const app = express();
const server = http.createServer(app);

// WebSocket server for real-time leaderboard updates
const wss = new WebSocket.Server({ server });

// Broadcast to all connected clients
global.broadcast = (data) => {
  wss.clients.forEach(client => {
    if (client.readyState === WebSocket.OPEN) {
      client.send(JSON.stringify(data));
    }
  });
};

wss.on('connection', (ws) => {
  console.log('WebSocket client connected');
  ws.on('close', () => console.log('WebSocket client disconnected'));
});

// Middleware
app.use(cors({ origin: process.env.CLIENT_URL || '*' }));
app.use(express.json());

// Routes
app.use('/api/auth',   require('./routes/auth'));
app.use('/api/scores', require('./routes/scores'));
app.use('/api/games',  require('./routes/games'));
app.use('/api/users',  require('./routes/users'));

// Health check
app.get('/api/health', (req, res) => res.json({ status: 'OK', timestamp: new Date() }));

// Connect DB and start server
connectDB().then(() => {
  const PORT = process.env.PORT || 5000;
  server.listen(PORT, () => console.log(`Puzzle Hub API running on port ${PORT}`));
});
