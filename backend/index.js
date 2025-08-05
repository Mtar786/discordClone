const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const http = require('http');
const { Server } = require('socket.io');

// Load environment variables or set defaults
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/discordclone';

// Initialize express app and HTTP server
const app = express();
const server = http.createServer(app);

// Initialize Socket.io
const io = new Server(server, {
  cors: {
    origin: '*',
  },
});

// Connect to MongoDB
mongoose
  .connect(MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log('Connected to MongoDB'))
  .catch((err) => console.error('MongoDB connection error:', err));

// Middleware
app.use(cors());
app.use(express.json());

// Routes
const authRoutes = require('./routes/auth');
const channelRoutes = require('./routes/channel');
app.use('/api/auth', authRoutes);
app.use('/api/channels', channelRoutes);

// Socket.io configuration
const { socketSetup } = require('./socket');
socketSetup(io);

// Serve API
server.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});