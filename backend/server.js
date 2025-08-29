require('dotenv').config();
const express = require('express'); //express → Web framework for REST APIs.
const http = require('http'); //http → Native Node.js HTTP server (needed to attach Socket.IO).
const { Server } = require('socket.io'); //socket.io → Real-time communication library.
const cors = require('cors'); //cors → Middleware, Allows frontend (http://localhost:5173) to talk to backend (http://localhost:5000).
const connectDB = require('./config/db'); //connectDB → Function to connect to MongoDB.
const Message = require('./models/Message'); //Message → Mongoose model for chat messages.

const app = express(); // Initialize Express app
const server = http.createServer(app); // Create HTTP server
const io = new Server(server, {
  cors: {
    origin: process.env.CLIENT_ORIGIN || '*',
    methods: ['GET', 'POST']
  }
});

// DB
connectDB();

// Middleware
app.use(cors({ origin: process.env.CLIENT_ORIGIN || '*', credentials: true }));
app.use(express.json());

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/messages', require('./routes/messages'));

// Socket.IO
io.on('connection', (socket) => {
  console.log('socket connected', socket.id);

  socket.on('chatMessage', async (payload) => {
    try {
      const { username, content } = payload || {};
      if (!username || !content) return;

      const message = new Message({ sender: username, content });
      await message.save();
      io.emit('chatMessage', message);
    } catch (e) {
      console.error('socket chatMessage error', e);
    }
  });

  socket.on('disconnect', () => {
    console.log('socket disconnected', socket.id);
  });
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => console.log(`Server running on port ${PORT}`));

